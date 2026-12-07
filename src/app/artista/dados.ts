import { readFile } from "node:fs/promises";
import path from "node:path";

export type Musica = { id: string; titulo: string; genero: string; ficheiro: string; tamanho: number; data: string; tipo?: string; descricao?: string; featuring?: string };

export type PerfilArtista = {
  nomeArtistico: string;
  provincia: string;
  atividade: string;
  organizacao: string;
  formacoes: string;
  redes: string;
  telefone?: string;
  email?: string;
  nascimento?: string;
};

const PASTA = path.join(process.cwd(), "dados");

// As músicas mais recentes primeiro; sem ficheiro ainda, lista vazia.
export async function lerMusicas(): Promise<Musica[]> {
  try {
    const texto = await readFile(path.join(PASTA, "musicas.jsonl"), "utf8");
    return texto.split("\n").filter(Boolean).map((linha) => JSON.parse(linha) as Musica).reverse();
  } catch {
    return [];
  }
}

export async function lerPerfil(): Promise<PerfilArtista | null> {
  try {
    return JSON.parse(await readFile(path.join(PASTA, "perfil-artista.json"), "utf8")) as PerfilArtista;
  } catch {
    return null;
  }
}
