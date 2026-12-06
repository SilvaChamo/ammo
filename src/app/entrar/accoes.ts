"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type Estado = { erro?: string; valores?: Record<string, string> };

// shortcut: ainda não há contas de artistas (a inscrição aguarda aprovação); este acesso é de demonstração e aceita
// qualquer contacto com uma senha de 6 caracteres. Ligar a contas reais antes de publicar.
export async function entrar(_anterior: Estado, dados: FormData): Promise<Estado> {
  if (process.env.NODE_ENV === "production") return { erro: "Esta área ainda não está aberta." };
  const contacto = String(dados.get("contacto") ?? "").trim().slice(0, 120);
  const senha = String(dados.get("senha") ?? "");
  const valores = { contacto };

  if (!contacto) return { erro: "Escreva o seu e-mail ou telemóvel.", valores };
  if (senha.length < 6) return { erro: "A senha tem de ter pelo menos 6 caracteres.", valores };

  const lembrar = dados.get("lembrar") === "on";
  (await cookies()).set("ammo-sessao", "1", { httpOnly: true, sameSite: "lax", path: "/", maxAge: lembrar ? 60 * 60 * 24 * 30 : 60 * 60 * 8 });
  redirect("/artista");
}
