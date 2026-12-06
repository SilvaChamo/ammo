import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CabecalhoDePerfil from "../../CabecalhoDePerfil";
import { dia, imagemDaNoticia, mesEAno, NOTICIAS } from "../../dados-noticias";
import { BOTAO, Cabecalho, Rodape, Seta } from "../../Moldura";

export function generateStaticParams() {
  return NOTICIAS.map(({ id }) => ({ id }));
}

const procurar = (id: string) => NOTICIAS.find((n) => n.id === id);

export async function generateMetadata({ params }: PageProps<"/noticias/[id]">): Promise<Metadata> {
  const n = procurar((await params).id);
  return { title: n ? `${n.titulo} | AMMO` : "AMMO", description: n?.resumo };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDaNoticia({ params }: PageProps<"/noticias/[id]">) {
  return (
    <>
      <Cabecalho base="/" />
      <CabecalhoDePerfil titulo="Notícias moçambicanas" subtitulo="Ler notícias de música" Titulo="p" voltar={{ href: "/noticias", texto: "Voltar às notícias" }} />
      <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/noticias/[id]">, "params">) {
  const n = procurar((await params).id);
  if (!n) notFound();

  return (
    <>
    <main className="min-h-[60vh] bg-[#181818] px-6 pb-16 pt-[22px]">
      <article className="mx-auto max-w-miolo">
        <time dateTime={n.data} className="text-nota font-bold text-[#fcd116]">
          {dia(n)} {mesEAno(n)}
        </time>
        <h1 className="mt-2 text-3xl font-extrabold lg:text-5xl">{n.titulo}</h1>
        <div className="mt-10 grid items-start gap-[22px] lg:grid-cols-2">
          <figure>
            <Image src={imagemDaNoticia(n)} alt="" width={1280} height={720} unoptimized className="aspect-video w-full rounded-lg border border-white/20 object-cover" />
            <figcaption className="mt-2 text-xs text-neutral-400">{n.legenda}{n.imagem.startsWith("/") ? "" : ", no YouTube"}</figcaption>
          </figure>
          <div>
            <div className="space-y-4 text-base leading-normal text-neutral-300">
              {n.texto.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
            <p className="mt-6 text-neutral-400">
              {n.fonte ? (
                <>
                  Fonte:{" "}
                  <a href={n.fonte.endereco} target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-[#fcd116]">
                    {n.fonte.nome}
                  </a>
                </>
              ) : (
                "Publicado pela AMMO"
              )}
            </p>
            <Link href="/noticias" className={`${BOTAO} mt-6 bg-[#fcd116] text-black`}>
              Todas as notícias
              <Seta />
            </Link>
          </div>
        </div>
      </article>
    </main>
    </>
  );
}
