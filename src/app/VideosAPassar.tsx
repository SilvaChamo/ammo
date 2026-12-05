"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Um cartão de vídeo de cada vez, a passar para o lado, em volta sem fim. Pára com o rato ou o teclado em cima.
export default function VideosAPassar({ videos }: { videos: { id: string; titulo: string; artista: string }[] }) {
  const [n, setN] = useState(0);
  const [parada, setParada] = useState(false);
  const total = videos.length;

  useEffect(() => {
    if (parada || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % total), 3000);
    return () => clearTimeout(t);
  }, [n, parada, total]);

  return (
    <ul
      aria-label="Vídeos recentes"
      className="relative min-h-60 overflow-clip bg-neutral-900"
      onMouseEnter={() => setParada(true)}
      onMouseLeave={() => setParada(false)}
      onFocus={() => setParada(true)}
      onBlur={() => setParada(false)}
    >
      {videos.map((v, i) => {
        // De -1 (a sair pela esquerda) a total - 2; quem dá a volta para o fim salta sem animação.
        const lugar = ((i - n + 1 + total) % total) - 1;
        return (
          <li
            key={v.id}
            aria-hidden={lugar !== 0}
            style={{ translate: `${lugar * 100}%` }}
            className={`absolute inset-0 overflow-hidden ${lugar === total - 2 ? "" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}
          >
            <Link href={`/video/${v.id}`} tabIndex={lugar === 0 ? 0 : -1} aria-label={`Ver o vídeo ${v.titulo}, de ${v.artista}`} className="group/cartao block h-full">
              <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill unoptimized className="scale-[1.34] object-cover" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-black/40">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" className="text-white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 block bg-linear-to-t from-black/90 to-transparent p-4 pt-10">
                <span className="titulo block text-lg group-hover/cartao:text-[#fcd116]">{v.titulo}</span>
                <span className="block text-nota text-neutral-300">{v.artista}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
