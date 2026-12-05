import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CabecalhoDePerfil from "../../CabecalhoDePerfil";
import { FUNCIONALIDADES, Funcionalidade } from "../../funcionalidades";
import { Antetitulo, BOTAO, Cabecalho, Rodape, Seta } from "../../Moldura";

export function generateStaticParams() {
  return FUNCIONALIDADES.map(({ id }) => ({ id }));
}

const procurar = (id: string) => FUNCIONALIDADES.find((f) => f.id === id);

export async function generateMetadata({ params }: PageProps<"/servicos/[id]">): Promise<Metadata> {
  const f = procurar((await params).id);
  return { title: f ? `${f.atalho} | AMMO` : "AMMO" };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoServico({ params }: PageProps<"/servicos/[id]">) {
  return (
    <>
      <Cabecalho base="/" />
      <Suspense fallback={<main className="min-h-screen" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/servicos/[id]">, "params">) {
  const f = procurar((await params).id);
  if (!f) notFound();

  return (
    <main>
      <CabecalhoDePerfil titulo={f.atalho} subtitulo="Serviço da AMMO" />
      <div className="px-6 py-16">
        <Funcionalidade f={f}>
        <Antetitulo className="mt-8">Em preparação</Antetitulo>
        <p className="mt-2 text-neutral-300">Adira a este serviço: preencha o formulário de inscrição.</p>
        <Link href="/inscricao" className={`${BOTAO} mt-4 bg-[#fcd116] text-black`}>
          Quero aderir
          <Seta />
        </Link>
        </Funcionalidade>
      </div>
    </main>
  );
}
