import { useSyncExternalStore } from "react";

// O que a pessoa marca ou escreve, e a conta para comentar, ficam só neste navegador (ainda não há servidor).
export type Comentario = { n: number; texto: string; gosto?: boolean };
type Guardado = {
  playlists: { nome: string; faixas: string[] }[];
  conta: string; // nome de quem criou conta para comentar; vazio enquanto não criar
  gostos: string[];
  naoGostos: string[];
  republicados: string[];
  seguidos: string[];
  reproducoes: Record<string, number>;
  comentarios: Record<string, Comentario[]>;
};
const CHAVE = "ammo:audio";
const MUDOU = "ammo:audio-mudou";
const VAZIO: Guardado = { playlists: [], conta: "", gostos: [], naoGostos: [], republicados: [], seguidos: [], reproducoes: {}, comentarios: {} };

const ouvirGuardado = (avisar: () => void) => {
  addEventListener(MUDOU, avisar);
  addEventListener("storage", avisar);
  return () => {
    removeEventListener(MUDOU, avisar);
    removeEventListener("storage", avisar);
  };
};
const lerTexto = () => {
  try {
    return localStorage.getItem(CHAVE) ?? "{}";
  } catch {
    return "{}";
  }
};
const interpretar = (texto: string): Guardado => {
  try {
    return { ...VAZIO, ...JSON.parse(texto) };
  } catch {
    return VAZIO;
  }
};

export const useGuardado = () => interpretar(useSyncExternalStore(ouvirGuardado, lerTexto, () => "{}"));

export function guardar(mudar: (g: Guardado) => Partial<Guardado>) {
  const antes = interpretar(lerTexto());
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...antes, ...mudar(antes) }));
  } catch {
    return;
  }
  dispatchEvent(new Event(MUDOU));
}

type Lista = "gostos" | "naoGostos" | "republicados" | "seguidos";
export const alternar = (lista: Lista, chave: string) => guardar((g) => ({ [lista]: g[lista].includes(chave) ? g[lista].filter((c) => c !== chave) : [...g[lista], chave] }));
