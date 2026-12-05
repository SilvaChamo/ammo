import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VIDEOS } from "../../lista-videos";
import { Cabecalho, Rodape } from "../../Moldura";
import Leitor from "./Leitor";

export function generateStaticParams() {
  return VIDEOS.map(({ id }) => ({ id }));
}

const procurar = (id: string) => VIDEOS.find((v) => v.id === id);

// Primeiro os do mesmo artista, depois os restantes.
function relacionados(id: string, artista: string) {
  const principal = artista.split(" com ")[0];
  const outros = VIDEOS.filter((v) => v.id !== id);
  const mesmo = outros.filter((v) => v.artista.startsWith(principal));
  return [...mesmo, ...outros.filter((v) => !mesmo.includes(v))].slice(0, 6);
}

export async function generateMetadata({ params }: PageProps<"/video/[id]">): Promise<Metadata> {
  const video = procurar((await params).id);
  return { title: video ? `${video.titulo} – ${video.artista} | AMMO` : "AMMO" };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoVideo({ params }: PageProps<"/video/[id]">) {
  return (
    <>
      <Cabecalho base="/" />
      <Suspense fallback={<main className="min-h-screen" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape base="/" />
    </>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/video/[id]">, "params">) {
  const video = procurar((await params).id);
  if (!video) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <Leitor id={video.id} nome={`${video.artista} – ${video.titulo}`} />
      <h1 className="mt-6 text-3xl">{video.titulo}</h1>
      <p className="mt-1 font-bold text-neutral-300">{video.artista}</p>

      <h2 className="mt-12 text-2xl">Outros vídeos relacionados</h2>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {relacionados(video.id, video.artista).map((v) => (
          <Link key={v.id} href={`/video/${v.id}`} className="group">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-neutral-900">
              <Image
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-black/25 group-hover:bg-black/10">
                <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor" aria-hidden="true" className="text-white drop-shadow-lg">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <p className="titulo mt-3 text-lg">{v.titulo}</p>
            <p className="text-[13px] text-neutral-400">{v.artista}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
