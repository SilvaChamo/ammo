"use client";

import { useEffect, useState } from "react";

const VISIVEIS = 5;

// Lista que sobe uma linha de cada vez, em volta sem fim. Pára com o rato ou o teclado em cima.
export default function ListaASubir({ ligacoes }: { ligacoes: { texto: string; nota?: string; href: string }[] }) {
  const [n, setN] = useState(0);
  const [parada, setParada] = useState(false);
  const total = ligacoes.length;

  useEffect(() => {
    if (parada || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % total), 2500);
    return () => clearTimeout(t);
  }, [n, parada, total]);

  return (
    <ul
      className="relative mt-2 h-45 overflow-clip text-nota"
      onMouseEnter={() => setParada(true)}
      onMouseLeave={() => setParada(false)}
      onFocus={() => setParada(true)}
      onBlur={() => setParada(false)}
    >
      {ligacoes.map((l, i) => {
        // De -1 (a sair por cima) a total - 2; quem dá a volta para o fim salta sem animação.
        const lugar = ((i - n + 1 + total) % total) - 1;
        const aVista = lugar >= 0 && lugar < VISIVEIS;
        return (
          <li
            key={l.href}
            aria-hidden={!aVista}
            style={{ top: `${lugar * 2.25}rem` }}
            className={`absolute inset-x-0 h-9 ${lugar === total - 2 ? "" : "transition-[top] duration-500 motion-reduce:transition-none"}`}
          >
            <a href={l.href} tabIndex={aVista ? 0 : -1} className="block truncate px-2 leading-9 hover:text-[#fcd116]">
              {l.texto}
              {l.nota && <span className="text-neutral-400"> · {l.nota}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
