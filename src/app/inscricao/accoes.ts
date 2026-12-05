"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { AREAS, PROVINCIAS } from "./opcoes";

export type Estado = { recebida?: boolean; erro?: string; valores?: Record<string, string> };

// shortcut: as inscrições vão para um ficheiro no servidor (dados/, fora do Git), sem limite de envios;
// passar para uma base de dados quando houver uma, e antes de alojar num serviço sem disco.
const PASTA = path.join(process.cwd(), "dados");

export async function enviarInscricao(_anterior: Estado, dados: FormData): Promise<Estado> {
  const ler = (nome: string) => String(dados.get(nome) ?? "").trim().slice(0, 120);
  const valores = {
    nome: ler("nome"),
    nomeArtistico: ler("nomeArtistico"),
    telefone: ler("telefone"),
    email: ler("email"),
    provincia: ler("provincia"),
    area: ler("area"),
  };
  const falha = (erro: string) => ({ erro, valores });

  if (!valores.nome) return falha("Escreva o nome completo.");
  if (!/^(258)?8[2-7]\d{7}$/.test(valores.telefone.replace(/[\s+-]/g, "")))
    return falha("Escreva um número de telemóvel válido, por exemplo 84 000 0000.");
  if (valores.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valores.email)) return falha("O e-mail não está completo.");
  if (!PROVINCIAS.includes(valores.provincia)) return falha("Escolha a província.");
  if (!AREAS.includes(valores.area)) return falha("Escolha a área.");

  try {
    await mkdir(PASTA, { recursive: true });
    const linha = JSON.stringify({ data: new Date().toISOString(), estado: "Por aprovar", ...valores });
    await appendFile(path.join(PASTA, "inscricoes.jsonl"), linha + "\n", { mode: 0o600 });
  } catch (e) {
    console.error("Inscrição não guardada:", e);
    return falha("Não foi possível guardar a inscrição. Tente outra vez.");
  }
  return { recebida: true, valores };
}
