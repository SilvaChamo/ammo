"use server";

import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import path from "node:path";
import { PROVINCIAS } from "../inscricao/opcoes";
import type { PerfilArtista } from "./dados";

export type Estado = { enviada?: boolean; erro?: string };

// shortcut: as músicas e o perfil ficam em ficheiros no servidor (dados/, fora do Git), sem ligação a uma conta real
// nem a alojamento de áudio público; passar para armazenamento e base de dados quando houver contas.
const PASTA = path.join(process.cwd(), "dados");
const EXTENSOES = ["mp3", "m4a", "wav", "ogg", "flac"];
const TAMANHO_MAXIMO = 30 * 1024 * 1024;

async function comSessao() {
  // Fechado em produção: um cookie escrito à mão não abre o envio de ficheiros.
  if (process.env.NODE_ENV === "production") return false;
  return (await cookies()).get("ammo-sessao") !== undefined;
}

export async function enviarMusica(_anterior: Estado, dados: FormData): Promise<Estado> {
  if (!(await comSessao())) return { erro: "A sua sessão terminou. Entre outra vez." };

  const titulo = String(dados.get("titulo") ?? "").trim().slice(0, 120);
  const genero = String(dados.get("genero") ?? "").trim().slice(0, 60);
  const ficheiro = dados.get("ficheiro");

  if (!titulo) return { erro: "Escreva o título da música." };
  if (!(ficheiro instanceof File) || ficheiro.size === 0) return { erro: "Escolha o ficheiro de áudio." };
  const extensao = ficheiro.name.split(".").pop()?.toLowerCase() ?? "";
  if (!EXTENSOES.includes(extensao)) return { erro: "O ficheiro tem de ser de áudio: MP3, M4A, WAV, OGG ou FLAC." };
  if (ficheiro.size > TAMANHO_MAXIMO) return { erro: "O ficheiro é maior do que 30 MB." };

  const id = String(Date.now());
  try {
    await mkdir(path.join(PASTA, "musicas"), { recursive: true });
    await writeFile(path.join(PASTA, "musicas", `${id}.${extensao}`), Buffer.from(await ficheiro.arrayBuffer()), { mode: 0o600 });
    const registo = { id, titulo, genero, ficheiro: `${id}.${extensao}`, tamanho: ficheiro.size, data: new Date().toISOString() };
    await appendFile(path.join(PASTA, "musicas.jsonl"), JSON.stringify(registo) + "\n", { mode: 0o600 });
  } catch (e) {
    console.error("Música não guardada:", e);
    return { erro: "Não foi possível guardar a música. Tente outra vez." };
  }
  revalidatePath("/artista");
  return { enviada: true };
}

export async function guardarPerfil(_anterior: Estado, dados: FormData): Promise<Estado> {
  if (!(await comSessao())) return { erro: "A sua sessão terminou. Entre outra vez." };

  const ler = (nome: string, maximo: number) => String(dados.get(nome) ?? "").trim().slice(0, maximo);
  const perfil: PerfilArtista = {
    nomeArtistico: ler("nomeArtistico", 120),
    provincia: ler("provincia", 60),
    atividade: ler("atividade", 600),
    organizacao: ler("organizacao", 120),
    formacoes: ler("formacoes", 1000),
    redes: ler("redes", 500),
  };

  if (!perfil.nomeArtistico) return { erro: "Escreva o nome artístico." };
  if (!PROVINCIAS.includes(perfil.provincia)) return { erro: "Escolha a província." };

  try {
    await mkdir(PASTA, { recursive: true });
    await writeFile(path.join(PASTA, "perfil-artista.json"), JSON.stringify(perfil, null, 2), { mode: 0o600 });
  } catch (e) {
    console.error("Perfil não guardado:", e);
    return { erro: "Não foi possível guardar o perfil. Tente outra vez." };
  }
  revalidatePath("/artista");
  return { enviada: true };
}

export async function sairDoPainel() {
  (await cookies()).delete("ammo-sessao");
  redirect("/entrar");
}
