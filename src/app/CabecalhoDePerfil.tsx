"use client";

// Cabeçalho das páginas interiores: logotipo, título e, à escolha, um slide ou um fundo.
import { ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import Icone from "./Icone";
import { BOTAO_MEDIO } from "./Janelas";

// foto: «id de um vídeo do YouTube/tamanho da miniatura». bola: o botão de tocar de cada página.
export type Diapositivo = { chave: string; foto: string; rotulo: string; titulo: string; bola: ReactNode };

// Um de cada vez, em volta sem fim.
function Slide({ nome, slides }: { nome: string; slides: Diapositivo[] }) {
  const [n, setN] = useState(0);
  const [parado, setParado] = useState(false);
  const andar = (passo: number) => setN((v) => (v + passo + slides.length) % slides.length);

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const relogio = setTimeout(() => setN((v) => (v + 1) % slides.length), 5000);
    return () => clearTimeout(relogio);
  }, [n, parado, slides.length]);

  return (
    <div
      role="region"
      aria-label={nome}
      onMouseEnter={() => setParado(true)}
      onMouseLeave={() => setParado(false)}
      onFocus={() => setParado(true)}
      onBlur={() => setParado(false)}
      className="relative h-44 w-full overflow-hidden rounded-lg bg-black lg:ml-auto lg:w-[25rem]"
    >
      {slides.map((s, i) => {
        // 0 é o que está à vista; o anterior sai pela esquerda e os outros esperam à direita.
        const lugar = i === n ? 0 : i === (n - 1 + slides.length) % slides.length ? -100 : 100;
        return (
          <div key={s.chave} inert={lugar !== 0} style={{ translate: `${lugar}%` }} className={`absolute inset-0 ${lugar === 100 ? "invisible" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}>
            <Image src={s.foto.startsWith("/") ? s.foto : `https://i.ytimg.com/vi/${s.foto}.jpg`} alt="" fill unoptimized className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 bg-linear-to-t from-black via-black/70 to-transparent p-3 pt-10">
              {s.bola}
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-xs text-neutral-300">{s.rotulo}</p>
                <p className="titulo truncate text-base">{s.titulo}</p>
              </div>
            </div>
          </div>
        );
      })}
      <div className="absolute right-2 top-2 flex gap-2">
        {([["anterior", "Anterior", -1], ["seguinte", "Seguinte", 1]] as const).map(([icone, texto, passo]) => (
          <button key={icone} type="button" aria-label={texto} onClick={() => andar(passo)} className={`${BOTAO_MEDIO} w-8 bg-black/60 px-0!`}>
            <Icone nome={icone} className="h-3.5 w-3.5 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

// O fundo vai de borda a borda; o conteúdo fica na largura do site.
// Titulo: "p" nas páginas que já têm o seu próprio título principal.
export default function CabecalhoDePerfil({ titulo, subtitulo, nomeDoSlide = "", slides, fundo, Titulo = "h1" }: { titulo: string; subtitulo: string; nomeDoSlide?: string; slides?: Diapositivo[]; fundo?: ReactNode; Titulo?: "h1" | "p" }) {
  return (
    <div className={`bg-linear-to-r from-[#8a6a4a] to-[#3a5a52] px-6 ${fundo ? "relative flex min-h-56 items-center" : ""}`}>
      {fundo}
      <div className="relative mx-auto flex w-full max-w-miolo flex-wrap items-center gap-4 py-6 sm:gap-6">
        {/* O logotipo original, em quadrado. */}
        <span className="h-24 w-24 shrink-0 overflow-hidden sm:h-40 sm:w-40">
          <Image src="/logo-ammo.png" alt="" width={150} height={150} className="h-full w-full object-cover" />
        </span>
        <div className="min-w-0">
          <Titulo className={`inline-block bg-black/80 px-3 py-1 text-2xl sm:text-3xl ${Titulo === "p" ? "font-black [-webkit-text-stroke:0.045em_currentColor]" : ""}`}>{titulo}</Titulo>
          <p className="mt-1 w-fit bg-black/80 px-3 py-1 text-nota text-neutral-300">{subtitulo}</p>
        </div>
        {slides && <Slide nome={nomeDoSlide} slides={slides} />}
      </div>
    </div>
  );
}
