"use client";

// Cabeçalho das páginas interiores: logotipo, título e, à escolha, um slide ou um fundo.
import { ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BOTAO_MEDIO } from "./Janelas";
import Icone from "./Icone";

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
      className="relative h-44 w-full overflow-hidden rounded-lg bg-black sm:h-[clamp(5.25rem,3.4rem+4.6vw,7.375rem)] lg:ml-auto lg:w-[19rem]"
    >
      {slides.map((s, i) => {
        // 0 é o que está à vista; o anterior sai pela esquerda e os outros esperam à direita.
        const lugar = i === n ? 0 : i === (n - 1 + slides.length) % slides.length ? -100 : 100;
        return (
          <div key={s.chave} inert={lugar !== 0} style={{ translate: `${lugar}%` }} className={`absolute inset-0 ${lugar === 100 ? "invisible" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}>
            <Image src={s.foto.startsWith("/") ? s.foto : `https://i.ytimg.com/vi/${s.foto}.jpg`} alt="" fill unoptimized className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 bg-linear-to-t from-black via-black/70 to-transparent p-3 pt-10 pr-24">
              {s.bola}
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-xs text-neutral-300">{s.rotulo}</p>
                <p className="titulo truncate text-base">{s.titulo}</p>
              </div>
            </div>
          </div>
        );
      })}
      <div className="absolute right-3 bottom-3 flex gap-2">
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
export default function CabecalhoDePerfil({ titulo, subtitulo, nomeDoSlide = "", slides, fundo, Titulo = "h1", voltar }: { titulo: string; subtitulo: string; nomeDoSlide?: string; slides?: Diapositivo[]; fundo?: ReactNode; Titulo?: "h1" | "p"; voltar?: { href: string; texto: string } }) {
  return (
    <div className={`bg-linear-to-r from-[#8a6a4a] to-[#3a5a52] px-6 ${fundo ? "relative flex items-center" : ""}`}>
      {fundo}
      {/* As medidas acompanham o ecrã: altura, enchimento de cima e de baixo (iguais), logotipo e título. */}
      <div className="relative mx-auto flex min-h-[clamp(6.75rem,4.5rem+6.8vw,9.875rem)] w-full max-w-miolo flex-wrap items-center gap-4 py-[clamp(0.75rem,0.5rem+1vw,1.25rem)] sm:gap-6">
        {/* Logotipo e texto numa grelha: o quadrado acompanha a altura do texto (ou o tamanho mínimo). Em telemóvel, o texto fica por baixo. */}
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          {/* O logotipo original, em quadrado. */}
          <span className="relative aspect-square min-h-[clamp(4.5rem,3rem+4.5vw,7.25rem)] shrink-0 justify-self-start self-stretch overflow-hidden">
            <Image src="/logo-ammo.png" alt="" fill className="object-cover" />
          </span>
          <div className="min-w-0 self-center">
            <Titulo className={`inline-block bg-black/80 px-3 py-1 text-[clamp(1.25rem,0.95rem+0.9vw,1.75rem)] leading-tight ${Titulo === "p" ? "font-black [-webkit-text-stroke:0.045em_currentColor]" : ""}`}>{titulo}</Titulo>
            <p className="mt-0.5 w-fit bg-black/80 px-3 py-0.5 text-nota text-neutral-300">{subtitulo}</p>
            {voltar && (
              <div className="mt-2 flex items-center gap-2 [--b:clamp(2.25rem,2rem+0.8vw,2.5rem)]">
                <Link href={voltar.href} aria-label={voltar.texto} title={voltar.texto} className="grid h-(--b) w-(--b) shrink-0 place-items-center border border-white/20 bg-black/80 hover:border-white/60">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </Link>
                <span className="flex h-(--b) items-center text-nota font-bold text-neutral-300">{voltar.texto}</span>
              </div>
            )}
          </div>
        </div>
        {slides && <Slide nome={nomeDoSlide} slides={slides} />}
      </div>
    </div>
  );
}
