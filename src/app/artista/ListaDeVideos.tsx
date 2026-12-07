"use client";

import { useEffect, useRef, useState } from "react";

// Seis linhas em qualquer ecrã; o número de colunas segue os mesmos pontos de corte da grelha.
const LINHAS = 6;

function colunasDo(largura: number) {
  return largura >= 1536 ? 5 : largura >= 1024 ? 4 : largura >= 768 ? 3 : largura >= 640 ? 2 : 1;
}

function useColunas() {
  const [colunas, setColunas] = useState(4);
  useEffect(() => {
    const atualizar = () => setColunas(colunasDo(window.innerWidth));
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);
  return colunas;
}

export type VideoDoPainel = { id: string; titulo: string; artista: string; data: string; plataforma: string; dueto: boolean };

// A caixa do visualizador tem tamanho fixo; é o vídeo que se ajusta a ela.
export default function ListaDeVideos({ videos }: { videos: VideoDoPainel[] }) {
  const caixa = useRef<HTMLDialogElement>(null);
  const [atual, setAtual] = useState<VideoDoPainel | null>(null);
  const [pagina, setPagina] = useState(0);
  const colunas = useColunas();
  const porPagina = LINHAS * colunas;
  const paginas = Math.max(1, Math.ceil(videos.length / porPagina));
  const paginaAtual = Math.min(pagina, paginas - 1);
  const visiveis = videos.slice(paginaAtual * porPagina, paginaAtual * porPagina + porPagina);

  function abrir(video: VideoDoPainel) {
    setAtual(video);
    caixa.current?.showModal();
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
        {visiveis.map((v) => (
          <li key={v.id} className="group relative aspect-video overflow-hidden rounded-lg border border-white/15 bg-black">
            <button type="button" onClick={() => abrir(v)} aria-label={`Ver ${v.titulo}`} className="absolute inset-0 block w-full cursor-pointer text-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none" />
              <span className="absolute left-1/2 top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white">
                <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {paginas > 1 && (
        <nav aria-label="Paginação dos vídeos" className="flex items-center justify-center gap-4 border-t border-white/15 px-4 py-3 text-[13px]">
          <button type="button" aria-label="Página anterior" title="Página anterior" disabled={paginaAtual === 0} onClick={() => setPagina(paginaAtual - 1)} className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 disabled:cursor-default disabled:opacity-40">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <span className="text-neutral-300">Página {paginaAtual + 1} de {paginas}</span>
          <button type="button" aria-label="Página seguinte" title="Página seguinte" disabled={paginaAtual >= paginas - 1} onClick={() => setPagina(paginaAtual + 1)} className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 disabled:cursor-default disabled:opacity-40">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </nav>
      )}
      <dialog
        ref={caixa}
        onClose={() => setAtual(null)}
        aria-labelledby="titulo-video"
        className="m-auto w-[min(92vw,960px)] max-w-none rounded-lg border border-white/15 bg-black p-0 text-white backdrop:bg-black/80"
      >
        {atual && (
          <div className="grid gap-3 p-3 lg:p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 id="titulo-video" className="min-w-0 truncate text-sm font-semibold">{atual.titulo}</h2>
              <button type="button" onClick={() => caixa.current?.close()} aria-label="Fechar" title="Fechar" className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="relative h-[min(60vh,540px)] overflow-hidden rounded-md bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${atual.id}?autoplay=1&rel=0`}
                title={atual.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
