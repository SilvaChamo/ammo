// Os bilhetes da demonstração ficam só neste navegador (localStorage); nada vai para o servidor.
import { useSyncExternalStore } from "react";

export type BilheteGuardado = { codigo: string; evento: string; titulo: string; quando: string; hora: string; local: string; tipo: string; nome: string; comprado: string };

const CHAVE = "ammo-bilhetes-demo";
const AVISO = "ammo-bilhetes";
const VAZIO: BilheteGuardado[] = [];
let memoria = { cru: "", lista: VAZIO };

// Devolve sempre a mesma lista enquanto o texto guardado não mudar (o React compara por referência).
function ler() {
  try {
    const cru = localStorage.getItem(CHAVE) ?? "";
    if (cru !== memoria.cru) memoria = { cru, lista: cru ? JSON.parse(cru) : VAZIO };
  } catch {
    return VAZIO;
  }
  return memoria.lista;
}

const ouvir = (avisar: () => void) => {
  addEventListener("storage", avisar);
  addEventListener(AVISO, avisar);
  return () => {
    removeEventListener("storage", avisar);
    removeEventListener(AVISO, avisar);
  };
};

export const useMeusBilhetes = () => useSyncExternalStore(ouvir, ler, () => VAZIO);

export function guardarBilhetes(novos: BilheteGuardado[]) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...novos, ...ler()]));
    dispatchEvent(new Event(AVISO));
  } catch {
    // Sem armazenamento (modo privado cheio): os bilhetes aparecem na mesma no fim da compra.
  }
}
