"use client";

import { useEffect, useState } from "react";
import type { Musica } from "./catalogo";
import Video from "./Video";

// Um vídeo de cada vez para a esquerda, em volta sem fim: 3 à vista no computador, 2 no tablet, 1 no telemóvel.
// Pára com o rato ou o teclado em cima.
export default function Carrossel({ nome, musicas }: { nome: string; musicas: Musica[] }) {
  const [n, setN] = useState(0);
  const [parado, setParado] = useState(false);
  // Duas voltas: o que sai pela esquerda salta para o fim sem se ver.
  const tira = [...musicas, ...musicas];
  const total = tira.length;

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % total), 3000);
    return () => clearTimeout(t);
  }, [n, parado, total]);

  return (
    <ul
      aria-label={nome}
      className="mt-8 grid overflow-clip text-left [--v:1] [overflow-clip-margin:4px] sm:[--v:2] lg:[--v:3]"
      onMouseEnter={() => setParado(true)}
      onMouseLeave={() => setParado(false)}
      onFocus={() => setParado(true)}
      onBlur={() => setParado(false)}
    >
      {tira.map((m, i) => {
        // De -1 (a sair pela esquerda) a total - 2.
        const lugar = ((i - n + 1 + total) % total) - 1;
        return (
          <li
            key={`${m.id}-${i}`}
            data-slide
            inert={lugar < 0 || lugar > 2}
            style={{ translate: `calc(${lugar} * (100% + 2rem))` }}
            className={`w-[calc((100%-(var(--v)-1)*2rem)/var(--v))] [grid-area:1/1] ${lugar === total - 2 ? "" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}
          >
            <Video {...m} dentro />
          </li>
        );
      })}
    </ul>
  );
}
