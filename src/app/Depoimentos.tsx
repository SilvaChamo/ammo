"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { VIDEOS } from "./lista-videos";

// Um por artista. Falta recolher o que cada um diz: não se escrevem palavras em nome deles.
const ARTISTAS = VIDEOS.filter((v, i) => VIDEOS.findIndex((o) => o.artista === v.artista) === i && !v.artista.includes(" com "));

const ESPERA = 3000;
const TOTAL = ARTISTAS.length;
// A tira leva a lista duas vezes, para nunca faltar cartões em ecrãs largos.
const TIRA = [...ARTISTAS, ...ARTISTAS];
const ANTES = 4; // lugares guardados à esquerda do destaque

// Um cartão de cada vez para a esquerda, em volta sem fim; pára com o rato ou o foco em cima.
// O destaque (maior) começa na margem esquerda do conteúdo; ao lado dele, a linha do andamento e os números.
export default function Depoimentos() {
  const [n, setN] = useState(0);
  const actual = n % TOTAL;
  // Vai até esse artista sempre para a frente.
  const irPara = (i: number) => setN((v) => (v + ((i - (v % TOTAL) + TOTAL) % TOTAL)) % TIRA.length);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setN((n + 1) % TIRA.length), ESPERA);
    return () => clearTimeout(t);
  }, [n, parado]);

  return (
    <div onMouseEnter={() => setParado(true)} onMouseLeave={() => setParado(false)} onFocus={() => setParado(true)} onBlur={() => setParado(false)}>
      <h2 id="depoimentos" className="mx-auto max-w-miolo text-3xl font-extrabold lg:text-5xl">
        O que os artistas têm a dizer
      </h2>
      {/* --g e --h: largura e altura do destaque; --p: lado dos outros; --c: onde começa o destaque (ao meio no telemóvel, depois com o conteúdo). Entre cartões, 10px. */}
      <div className="relative -mx-6 mt-10 [--c:calc((100%-var(--g))/2)] sm:[--c:max(1.5rem,(100%-var(--container-miolo))/2)] [--g:16rem] [--h:18rem] [--p:8.75rem] sm:[--g:20rem] sm:[--h:22.5rem] sm:[--p:11.25rem]">
        <ul className="relative h-[var(--h)] overflow-hidden">
          {TIRA.map((a, i) => {
            // 0: o destaque; negativos: os que já passaram; positivos: os que vêm a seguir.
            const lugar = ((i - n + ANTES + TIRA.length) % TIRA.length) - ANTES;
            const destaque = lugar === 0;
            const esquerda = destaque ? "var(--c)" : lugar < 0 ? `calc(var(--c) + (var(--p) + 10px) * ${lugar})` : `calc(var(--c) + var(--g) + 10px + (var(--p) + 10px) * ${lugar - 1})`;
                        return (
              <li
                key={`${a.artista}-${i}`}
                data-slide
                style={{ left: esquerda, width: destaque ? "var(--g)" : "var(--p)", height: destaque ? "var(--h)" : "var(--p)", top: destaque ? 0 : "calc((var(--h) - var(--p)) / 2)" }}
                // O que dá a volta passa do princípio para o fim sem atravessar os outros.
                className={`absolute overflow-hidden bg-neutral-900 motion-reduce:transition-none ${destaque ? "z-[1] shadow-2xl shadow-black after:pointer-events-none after:absolute after:inset-0 after:border after:border-white/30" : ""} ${lugar === TIRA.length - ANTES - 1 ? "" : "transition-all duration-500"}`}
              >
                <button type="button" onClick={() => setN(i)} tabIndex={i < TOTAL ? 0 : -1} aria-hidden={i < TOTAL ? undefined : true} aria-label={`Ver ${a.artista}`} aria-current={destaque || undefined} className="relative block h-full w-full cursor-pointer text-left">
                  <Image src={`https://i.ytimg.com/vi/${a.id}/hqdefault.jpg`} alt="" fill unoptimized className={`scale-[1.34] object-cover transition duration-500 ${destaque ? "" : "brightness-60"}`} />
                  <span className={`absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black via-black/80 to-transparent p-4 pt-16 transition-opacity duration-500 ${destaque ? "opacity-100" : "opacity-0"}`}>
                    <span className="titulo block text-2xl">{a.artista}</span>
                    <span className="mt-1 block text-nota text-neutral-300">Depoimento ainda por recolher.</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {/* No computador fica à direita do destaque, por baixo dos pequenos; em ecrã estreito, por baixo do slide. */}
        <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-end gap-x-3.5 gap-y-3 px-6 lg:absolute lg:bottom-0 lg:left-[calc(var(--c)+var(--g)+31px)] lg:z-[2] lg:mt-0 lg:h-[calc((var(--h)-var(--p))/2)] lg:flex-nowrap lg:px-0">
          <span aria-hidden="true" className="h-0.5 w-36 bg-white/20">
            <span className="block h-full bg-[#d21034] transition-[width] duration-500" style={{ width: `${((actual + 1) / TOTAL) * 100}%` }} />
          </span>
          <div role="group" aria-label="Artistas" className="flex flex-wrap items-center">
            {ARTISTAS.map((a, i) => (
              <button
                key={a.artista}
                type="button"
                onClick={() => irPara(i)}
                aria-label={`Ver ${a.artista}`}
                aria-pressed={i === actual}
                className="h-10 w-[1.125rem] cursor-pointer text-lg font-bold text-white aria-pressed:h-14 aria-pressed:w-auto aria-pressed:text-6xl aria-pressed:text-[#d21034]"
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
