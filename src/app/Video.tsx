"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { usePausarAoSair } from "./pausar";

// O leitor do YouTube só é carregado quando se carrega no vídeo, para poupar dados.
export default function Video({ id, titulo, artista }: { id: string; titulo: string; artista: string }) {
  const [aberto, setAberto] = useState(false);
  const leitor = useRef<HTMLIFrameElement>(null);
  usePausarAoSair(leitor);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg bg-neutral-900">
        {aberto ? (
          <iframe
            ref={leitor}
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&enablejsapi=1`}
            title={`${artista} – ${titulo}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setAberto(true)}
            className="group absolute inset-0 cursor-pointer"
            aria-label={`Ver o vídeo ${titulo}, de ${artista}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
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
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="titulo text-lg">{titulo}</p>
        <p className="text-[13px] text-neutral-400">{artista}</p>
      </figcaption>
    </figure>
  );
}
