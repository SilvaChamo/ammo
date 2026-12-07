"use server";

import { appendFile, mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import path from "node:path";
import { PROVINCIAS } from "../inscricao/opcoes";
import type { Musica, PerfilArtista } from "./dados";

export type Estado = { enviada?: boolean; erro?: string };

// shortcut: as músicas e o perfil ficam em ficheiros no servidor (dados/, fora do Git), sem ligação a uma conta real
// nem a alojamento de áudio público; passar para armazenamento e base de dados quando houver contas.
const PASTA = path.join(process.cwd(), "dados");
const EXTENSOES = ["mp3", "m4a", "wav", "ogg", "flac"];
const TIPOS_DE_MUSICA = ["Álbum", "EP", "Single", "Dueto"];
const TAMANHO_MAXIMO = 30 * 1024 * 1024;

async function comSessao() {
  return (await cookies()).get("ammo-sessao") !== undefined;
}

export async function enviarMusica(_anterior: Estado, dados: FormData): Promise<Estado> {
  if (!(await comSessao())) return { erro: "A sua sessão terminou. Entre outra vez." };

  const titulo = String(dados.get("titulo") ?? "").trim().slice(0, 120);
  const genero = String(dados.get("genero") ?? "").trim().slice(0, 60);
  const tipo = String(dados.get("tipo") ?? "");
  const descricao = String(dados.get("descricao") ?? "").trim().slice(0, 600);
  const featuring = String(dados.get("featuring") ?? "").trim().slice(0, 200);
  const ficheiro = dados.get("ficheiro");

  if (!titulo) return { erro: "Escreva o título da música." };
  if (!TIPOS_DE_MUSICA.includes(tipo)) return { erro: "Escolha o tipo da música." };
  if (!(ficheiro instanceof File) || ficheiro.size === 0) return { erro: "Escolha o ficheiro de áudio." };
  const extensao = ficheiro.name.split(".").pop()?.toLowerCase() ?? "";
  if (!EXTENSOES.includes(extensao)) return { erro: "O ficheiro tem de ser de áudio: MP3, M4A, WAV, OGG ou FLAC." };
  if (ficheiro.size > TAMANHO_MAXIMO) return { erro: "O ficheiro é maior do que 30 MB." };

  const id = String(Date.now());
  try {
    await mkdir(path.join(PASTA, "musicas"), { recursive: true });
    await writeFile(path.join(PASTA, "musicas", `${id}.${extensao}`), Buffer.from(await ficheiro.arrayBuffer()), { mode: 0o600 });
    const registo = { id, titulo, tipo, genero, descricao, featuring, ficheiro: `${id}.${extensao}`, tamanho: ficheiro.size, data: new Date().toISOString() };
    await appendFile(path.join(PASTA, "musicas.jsonl"), JSON.stringify(registo) + "\n", { mode: 0o600 });
  } catch (e) {
    console.error("Música não guardada:", e);
    return { erro: "Não foi possível guardar a música. Tente outra vez." };
  }
  revalidatePath("/artista");
  return { enviada: true };
}

// Edita o título, o género ou troca o ficheiro de uma música já enviada.
export async function editarMusica(_anterior: Estado, dados: FormData): Promise<Estado> {
  if (!(await comSessao())) return { erro: "A sua sessão terminou. Entre outra vez." };

  const id = String(dados.get("id") ?? "");
  const titulo = String(dados.get("titulo") ?? "").trim().slice(0, 120);
  const genero = String(dados.get("genero") ?? "").trim().slice(0, 60);
  const ficheiro = dados.get("ficheiro");

  if (!/^\d+$/.test(id)) return { erro: "Música não encontrada." };
  if (!titulo) return { erro: "Escreva o título da música." };
  const trocar = ficheiro instanceof File && ficheiro.size > 0;
  const extensao = trocar ? ficheiro.name.split(".").pop()?.toLowerCase() ?? "" : "";
  if (trocar && !EXTENSOES.includes(extensao)) return { erro: "O ficheiro tem de ser de áudio: MP3, M4A, WAV, OGG ou FLAC." };
  if (trocar && ficheiro.size > TAMANHO_MAXIMO) return { erro: "O ficheiro é maior do que 30 MB." };

  try {
    const registos = (await readFile(path.join(PASTA, "musicas.jsonl"), "utf8")).split("\n").filter(Boolean).map((l) => JSON.parse(l) as Musica);
    const i = registos.findIndex((r) => r.id === id);
    if (i < 0) return { erro: "Música não encontrada." };
    const novo: Musica = { ...registos[i], titulo, genero };
    if (trocar) {
      const nome = `${id}-${Date.now()}.${extensao}`;
      await writeFile(path.join(PASTA, "musicas", nome), Buffer.from(await ficheiro.arrayBuffer()), { mode: 0o600 });
      await unlink(path.join(PASTA, "musicas", registos[i].ficheiro)).catch(() => {});
      novo.ficheiro = nome;
      novo.tamanho = ficheiro.size;
    }
    registos[i] = novo;
    await writeFile(path.join(PASTA, "musicas.jsonl"), registos.map((r) => JSON.stringify(r) + "\n").join(""), { mode: 0o600 });
  } catch (e) {
    console.error("Música não editada:", e);
    return { erro: "Não foi possível guardar as alterações. Tente outra vez." };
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
    telefone: ler("telefone", 30),
    email: ler("email", 120),
    nascimento: ler("nascimento", 10),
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
