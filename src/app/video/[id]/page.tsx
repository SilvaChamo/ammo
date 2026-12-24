import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Musica, VIDEO_POR_ID, VIDEOS_COM_IMAGEM } from "../../catalogo";
import { VIDEOS } from "../../lista-videos";
import { Cabecalho, Rodape } from "../../Moldura";
import Busca from "./Busca";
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

const CARTAO = "group flex gap-2.5 p-0.5";
const MINIATURA = "relative aspect-video w-[clamp(7rem,11.5vw,14rem)] shrink-0 bg-neutral-900";

function Imagem({ id }: { id: string }) {
  return <Image src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" fill unoptimized className="object-cover" />;
}

// O 1.º cartão junta várias músicas: abre a primeira e, no fim de cada uma, o leitor passa à seguinte.
function CartaoDeVarias({ videos, titulo }: { videos: Musica[]; titulo: string }) {
  return (
    <li>
      <Link href={`/video/${videos[0].id}`} className={`${CARTAO} pt-4`}>
        <span className={MINIATURA}>
          <span aria-hidden="true" className="absolute inset-x-4 -top-2 h-0.5 bg-white/25" />
          <span aria-hidden="true" className="absolute inset-x-2 -top-1 h-0.5 bg-white/50" />
          <Imagem id={videos[0].id} />
          <span className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 text-xs font-bold">{videos.length} vídeos</span>
        </span>
        <span className="min-w-0">
          <span className="titulo line-clamp-3 text-base leading-snug! group-hover:text-[#fcd116]">{titulo}</span>
          <span className="mt-1 block text-xs text-neutral-400">Playlist</span>
        </span>
      </Link>
    </li>
  );
}

function ALista({ videos }: { videos: Musica[] }) {
  return videos.map((v) => (
    <li key={v.id} className="odd:bg-white/5">
      <Link href={`/video/${v.id}`} className={CARTAO}>
        <span className={MINIATURA}>
          <Imagem id={v.id} />
        </span>
        <span className="min-w-0">
          <span className="titulo line-clamp-3 text-base leading-snug! group-hover:text-[#fcd116]">{v.titulo}</span>
          <span className="mt-1 block text-xs text-neutral-400">{v.artista}</span>
        </span>
      </Link>
    </li>
  ));
}

export async function generateMetadata({ params }: PageProps<"/video/[id]">): Promise<Metadata> {
  const video = VIDEO_POR_ID.get((await params).id);
  return { title: video ? `${video.titulo} – ${video.artista} | AMMO` : "AMMO" };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoVideo({ params }: PageProps<"/video/[id]">) {
  return (
    <div className="recto contents">
      <Cabecalho base="/" largo busca={<Busca videos={VIDEOS_COM_IMAGEM.map(({ id, titulo, artista }) => ({ id, titulo, artista }))} />} />
      <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </div>
  );
}

// Como no YouTube: o leitor e os comentários à esquerda, a lista à direita, até ao fim, com 16px entre as duas.
// Com «Alargar» (em Conversa) o leitor ocupa as duas e a lista desce para baixo dele; só muda o CSS, o vídeo continua.
async function Conteudo({ params }: Pick<PageProps<"/video/[id]">, "params">) {
  const video = VIDEO_POR_ID.get((await params).id);
  if (!video) notFound();
  const { doArtista, aleatorios } = relacionados(video.id, video.artista);
  const fila = [...doArtista, ...aleatorios];
  const data = VIDEOS.find((v) => v.id === video.id)?.data;
  const publicado = data && new Date(data).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className="bg-[#181818]">
    <main className="group/palco grid w-full items-start gap-x-4 px-6 pt-6 pb-8 lg:grid-cols-[minmax(0,1fr)_clamp(18rem,25%,29rem)] lg:grid-rows-[auto_1fr]">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:group-has-[[name=largo]:checked]/palco:col-span-2">
        <Leitor key={video.id} id={video.id} nome={`${video.artista} – ${video.titulo}`} seguintes={fila.map((v) => v.id)} />
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <Conversa key={`conversa-${video.id}`} id={video.id} titulo={video.titulo} artista={video.artista} doArtista={doArtista.length + 1} publicado={publicado} />
      </div>

      <aside aria-label="A seguir" className="mt-8 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:group-has-[[name=largo]:checked]/palco:row-span-1 lg:group-has-[[name=largo]:checked]/palco:row-start-2 lg:group-has-[[name=largo]:checked]/palco:mt-5">
        {/* Como no YouTube: o que vem a seguir; a abrir, os que se seguem a esse. */}
        <details key={video.id} className="group/fila mb-2 border border-white/15 bg-white/5">
          <summary className="flex cursor-pointer list-none items-center gap-3 p-3 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-base">
                <strong>A seguir:</strong> {fila[0].artista} – {fila[0].titulo}
              </span>
              <span className="mt-1 block truncate text-xs text-neutral-400">Lista – Mais músicas de {video.artista}</span>
            </span>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 group-open/fila:rotate-180">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <ul className="max-h-80 overflow-y-auto border-t border-white/15">
            {fila.slice(0, 20).map((v) => (
              <li key={v.id} className="odd:bg-white/5">
                <Link href={`/video/${v.id}`} className="block truncate px-3 py-2 text-[13px] hover:text-[#fcd116]">
                  <strong>{v.artista}</strong> – {v.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <ul>
          <CartaoDeVarias videos={doArtista.length > 1 ? doArtista : aleatorios} titulo={doArtista.length > 1 ? `Mais músicas de ${video.artista}` : "Mais músicas"} />
          <ALista videos={fila} />
        </ul>
      </aside>
    </main>
    </div>
  );
}
