import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import PainelDoArtista, { type Vista } from "./PainelDoArtista";
import { lerMusicas, lerPerfil } from "./dados";

export const metadata: Metadata = { title: "Painel do artista | AMMO" };

// A sessão e a pesquisa são lidas dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoPainel(props: PageProps<"/artista">) {
  // Fechado em produção até haver contas reais: o acesso de demonstração não pode ficar público.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
      <Conteudo {...props} />
    </Suspense>
  );
}

async function Conteudo({ searchParams }: PageProps<"/artista">) {
  if (!(await cookies()).get("ammo-sessao")) redirect("/entrar");

  const { q, v } = await searchParams;
  const termo = typeof q === "string" ? q.trim().slice(0, 120) : "";
  const vista: Vista = v === "musicas" || v === "formacoes" || v === "perfil" ? v : "inicio";
  const [musicas, perfil] = await Promise.all([lerMusicas(), lerPerfil()]);
  const pesquisa = termo.toLowerCase();
  const filtradas = pesquisa
    ? musicas.filter((m) => `${m.titulo} ${m.genero}`.toLowerCase().includes(pesquisa))
    : musicas;

  return <PainelDoArtista vista={vista} musicas={filtradas} total={musicas.length} termo={termo} perfil={perfil} />;
}
