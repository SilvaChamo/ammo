import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import PainelDoArtista, { type Vista } from "./PainelDoArtista";
import { lerMusicas, lerPerfil } from "./dados";

export const metadata: Metadata = { title: "Painel do artista | AMMO" };

// A sessão e a pesquisa são lidas dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoPainel(props: PageProps<"/artista">) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
      <Conteudo {...props} />
    </Suspense>
  );
}

async function Conteudo({ searchParams }: PageProps<"/artista">) {
  if (!(await cookies()).get("ammo-sessao")) redirect("/entrar");

  const { q, v, a } = await searchParams;
  const termo = typeof q === "string" ? q.trim().slice(0, 120) : "";
  const vistas = ["conversa", "musicas", "videos", "avisos", "formacoes", "perfil", "album"];
  const vista: Vista = typeof v === "string" && vistas.includes(v) ? (v as Vista) : "inicio";
  const [musicas, perfil] = await Promise.all([lerMusicas(), lerPerfil()]);
  const pesquisa = termo.toLowerCase();
  const filtradas = pesquisa
    ? musicas.filter((m) => `${m.titulo} ${m.genero}`.toLowerCase().includes(pesquisa))
    : musicas;

  return <PainelDoArtista vista={vista} albumId={typeof a === "string" ? a : null} musicas={filtradas} total={musicas.length} termo={termo} perfil={perfil} />;
}
