"use client";

import { useEffect, useState } from "react";
import { NOTICIAS } from "./dados-noticias";
import { CartaoDaNoticia } from "./Noticias";

const VISIVEIS = 3;

// Uma notícia de cada vez para cima, em volta sem fim, com 3 à vista. Pára com o rato ou o teclado em cima.
export default function CarrosselDeNoticias() {
  const [n, setN] = useState(0);
  const [parado, setParado] = useState(false);
  const total = NOTICIAS.length;

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % total), 3000);
    return () => clearTimeout(t);
  }, [n, parado, total]);

  return (
    // 3 linhas iguais, da altura da notícia mais alta; todas as notícias partem da primeira e deslocam-se daí.
    <ul
      aria-label="Notícias em destaque"
      className="mt-10 grid grid-rows-3 overflow-clip border-b border-white/15"
      onMouseEnter={() => setParado(true)}
      onMouseLeave={() => setParado(false)}
      onFocus={() => setParado(true)}
      onBlur={() => setParado(false)}
    >
      {NOTICIAS.map((noticia, i) => {
        // De -1 (a sair por cima) a total - 2; quem dá a volta para o fim salta sem animação.
        const lugar = ((i - n + 1 + total) % total) - 1;
        return (
          <li
            key={noticia.id}
            data-slide
            inert={lugar < 0 || lugar >= VISIVEIS}
            style={{ translate: `0 ${lugar * 100}%` }}
            // A cor é de cada notícia: como são em número par, continuam a alternar em volta.
            className={`border-t border-white/15 [grid-area:1/1] ${i % 2 === 0 ? "bg-white/5" : ""} ${lugar === total - 2 ? "" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}
          >
            <CartaoDaNoticia n={noticia} />
          </li>
        );
      })}
    </ul>
  );
}
