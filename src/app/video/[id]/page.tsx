import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Musica, VIDEO_POR_ID, VIDEOS_COM_IMAGEM } from "../../catalogo";
import { Cabecalho, Rodape } from "../../Moldura";
import Conversa from "./Conversa";
import Leitor from "./Leitor";

export function generateStaticParams() {
  return [...VIDEO_POR_ID.keys()].map((id) => ({ id }));
}

// Ao lado: os vídeos do mesmo artista e, onde acabam, os de todos os outros por ordem baralhada, até ao fim.
// A ordem baralhada sai do próprio id, porque a página é preparada de antemão (sem sorteio a cada visita).
const baralho = (semente: string) => [...semente].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 100003, 7);

function relacionados(id: string, artista: string) {
  // «Wazimbo e Med Level» e «Otis Sax com Wazimbo» também são do Wazimbo.
  const nomes = (a: string) => a.split(/ com | e /);
  const outros = VIDEOS_COM_IMAGEM.filter((v) => v.id !== id);
  const doArtista = outros.filter((v) => nomes(v.artista).some((n) => nomes(artista).includes(n)));
  const aleatorios = outros.filter((v) => !doArtista.includes(v)).sort((a, b) => baralho(a.id + id) - baralho(b.id + id));
  return { doArtista, aleatorios };
}

function ALista({ videos, className }: { videos: Musica[]; className: string }) {
  return (
    <ul className={className}>
      {videos.map((v) => (
        <li key={v.id} className="odd:bg-white/5">
          <Link href={`/video/${v.id}`} className="group flex gap-3 p-2">
            <span className="relative aspect-video w-[clamp(7rem,10vw,14rem)] shrink-0 overflow-hidden bg-neutral-900">
              <Image src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" fill unoptimized className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="titulo block text-sm group-hover:text-[#fcd116]">{v.titulo}</span>
              <span className="mt-1 block text-xs text-neutral-400">{v.artista}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function generateMetadata({ params }: PageProps<"/video/[id]">): Promise<Metadata> {
  const video = VIDEO_POR_ID.get((await params).id);
  return { title: video ? `${video.titulo} – ${video.artista} | AMMO` : "AMMO" };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoVideo({ params }: PageProps<"/video/[id]">) {
  return (
    <>
      <Cabecalho base="/" largo />
      <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </>
  );
}

// Como no YouTube: o leitor e os comentários à esquerda, a lista numa coluna de um quarto, até ao fim, com 8px entre as duas.
// Com «Alargar» (em Conversa) o leitor ocupa as duas e a lista desce para baixo dele; só muda o CSS, o vídeo continua.
async function Conteudo({ params }: Pick<PageProps<"/video/[id]">, "params">) {
  const video = VIDEO_POR_ID.get((await params).id);
  if (!video) notFound();
  const { doArtista, aleatorios } = relacionados(video.id, video.artista);

  return (
    <div className="bg-[#181818]">
    <main className="group/palco grid w-full items-start gap-x-2 px-6 pt-6 pb-8 lg:grid-cols-[minmax(0,1fr)_calc((100%-6rem)/4)] lg:grid-rows-[auto_1fr]">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:group-has-[[name=largo]:checked]/palco:col-span-2">
        <Leitor key={video.id} id={video.id} nome={`${video.artista} – ${video.titulo}`} seguintes={[...doArtista, ...aleatorios].map((v) => v.id)} />
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <Conversa key={`conversa-${video.id}`} id={video.id} titulo={video.titulo} artista={video.artista} />
      </div>

      {/* Os do artista ficam à altura da janela do leitor, com scroll; ela tira-se da largura desta coluna:
          o leitor tem 3 vezes essa largura mais 5,5rem, em 16:9. */}
      <aside aria-label="A seguir" className="mt-8 min-w-0 [container-type:inline-size] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:group-has-[[name=largo]:checked]/palco:row-span-1 lg:group-has-[[name=largo]:checked]/palco:row-start-2 lg:group-has-[[name=largo]:checked]/palco:mt-5">
        {doArtista.length > 0 && <ALista videos={doArtista} className="max-h-96 overflow-y-auto lg:max-h-[calc((300cqw+5.5rem)*9/16)]" />}
        <ALista videos={aleatorios} className={doArtista.length > 0 ? "mt-3" : ""} />
      </aside>
    </main>
    </div>
  );
}
