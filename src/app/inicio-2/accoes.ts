"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { AREAS, PROVINCIAS } from "../inscricao/opcoes";

export type Estado = { recebido?: boolean; erro?: string; valores?: Record<string, string> };

// shortcut: as reclamações vão para um ficheiro no servidor (dados/, fora do Git), como as inscrições; passar para uma base de dados quando houver uma.
const PASTA = path.join(process.cwd(), "dados");

export async function enviarReclamacao(_anterior: Estado, dados: FormData): Promise<Estado> {
  const ler = (nome: string, maximo = 120) => String(dados.get(nome) ?? "").trim().slice(0, maximo);
  const valores = {
    nome: ler("nome"),
    nomeArtistico: ler("nomeArtistico"),
    telefone: ler("telefone"),
    email: ler("email"),
    provincia: ler("provincia"),
    area: ler("area"),
    reclamacao: ler("reclamacao", 2000),
  };
  const falha = (erro: string) => ({ erro, valores });

  if (!valores.nome) return falha("Escreva o nome completo.");
  if (!/^(258)?8[2-7]\d{7}$/.test(valores.telefone.replace(/[\s+-]/g, ""))) return falha("Escreva um número de telemóvel válido, por exemplo 84 000 0000.");
  if (valores.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valores.email)) return falha("O e-mail não está completo.");
  if (!PROVINCIAS.includes(valores.provincia)) return falha("Escolha a província.");
  if (!AREAS.includes(valores.area)) return falha("Escolha a área.");
  if (!valores.reclamacao) return falha("Escreva a reclamação.");

  try {
    await mkdir(PASTA, { recursive: true });
    await appendFile(path.join(PASTA, "reclamacoes-inicio-2.jsonl"), JSON.stringify({ data: new Date().toISOString(), ...valores }) + "\n", { mode: 0o600 });
  } catch (e) {
    console.error("Reclamação não guardada:", e);
    return falha("Não foi possível guardar a reclamação. Tente outra vez.");
  }
  return { recebido: true, valores };
}
