"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type Estado = { enviada?: boolean; erro?: string; valores?: Record<string, string> };

// shortcut: as mensagens vão para um ficheiro no servidor (dados/, fora do Git), sem aviso por e-mail nem limite de
// envios; ligar o envio de e-mail quando a associação tiver a conta.
const PASTA = path.join(process.cwd(), "dados");

export async function enviarMensagem(_anterior: Estado, dados: FormData): Promise<Estado> {
  const ler = (nome: string, maximo: number) => String(dados.get(nome) ?? "").trim().slice(0, maximo);
  const valores = { nome: ler("nome", 120), email: ler("email", 120), mensagem: ler("mensagem", 2000) };
  const falha = (erro: string) => ({ erro, valores });

  if (!valores.nome) return falha("Escreva o seu nome.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valores.email)) return falha("Escreva um e-mail completo.");
  if (!valores.mensagem) return falha("Escreva a mensagem.");

  try {
    await mkdir(PASTA, { recursive: true });
    await appendFile(path.join(PASTA, "mensagens.jsonl"), JSON.stringify({ data: new Date().toISOString(), ...valores }) + "\n", { mode: 0o600 });
  } catch (e) {
    console.error("Mensagem não guardada:", e);
    return falha("Não foi possível guardar a mensagem. Tente outra vez.");
  }
  return { enviada: true, valores };
}
