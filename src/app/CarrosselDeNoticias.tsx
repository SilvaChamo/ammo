"use client";

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NOTICIAS } from "./dados-noticias";
import Icone from "./Icone";
import { CartaoDaNoticia } from "./Noticias";

const VISIVEIS = 3;

const SETA = "grid h-[45px] w-[45px] shrink-0 cursor-pointer place-items-center rounded-full border border-white/40 hover:border-white";

// Elemento de uma página com este id, depois de montar (para as setas poderem ir para outra secção).
export function useAlvo(id: string) {
  const [alvo, setAlvo] = useState<HTMLElement | null>(null);
  useEffect(() => setAlvo(document.getElementById(id)), [id]);
  return alvo;
}

// Uma notícia de cada vez para cima, em volta sem fim, com 3 à vista. Pára com o rato ou o teclado em cima.
// O título e o botão vêm da página; as setas e os pontos, por baixo do botão, mexem no carrossel.
// sentido: 1 para a frente, -1 para trás, 0 num salto pelos pontos (sem deslizar).
// setasNaFaixa: as setas vão para a faixa do topo da Início 2 (#setas-da-faixa); no lugar delas fica o espaço das setas do vídeo (#setas-do-video).
export default function CarrosselDeNoticias({ titulo, botao, setasNaFaixa = false }: { titulo: ReactNode; botao: ReactNode; setasNaFaixa?: boolean }) {
  const [n, setN] = useState(0);
  const [sentido, setSentido] = useState(1);
  const [parado, setParado] = useState(false);
  const total = NOTICIAS.length;
  const alvoFaixa = useAlvo("setas-da-faixa");

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setSentido(1);
      setN((n + 1) % total);
    }, 3000);
    return () => clearTimeout(t);
  }, [n, parado, total]);

  const andar = (passo: number) => {
    setSentido(passo);
    setN((n + passo + total) % total);
  };

  const setas = ([["anterior", "Notícia anterior", -1], ["seguinte", "Notícia seguinte", 1]] as const).map(([icone, texto, passo]) => (
    <button key={icone} type="button" aria-label={texto} onClick={() => andar(passo)} className={SETA}>
      <Icone nome={icone} className="h-4 w-4" />
    </button>
  ));

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        {titulo}
        <div className="flex flex-col items-end gap-4">
          <div className="flex items-center gap-3">
            {botao}
            {setasNaFaixa ? <span id="setas-do-video" className="flex items-center gap-3" /> : setas}
          </div>
          <div role="group" aria-label="Escolher a notícia" className="flex items-center">
            {NOTICIAS.map((noticia, i) => (
              <button
                key={noticia.id}
                type="button"
                aria-label={`Notícia ${i + 1}`}
                aria-pressed={i === n}
                onClick={() => {
                  setSentido(0);
                  setN(i);
                }}
                className="group/ponto grid h-6 w-5 cursor-pointer place-items-center"
              >
                <span className="h-2 w-2 rounded-full bg-white/40 transition duration-500 group-hover/ponto:bg-white group-aria-pressed/ponto:scale-[1.9] group-aria-pressed/ponto:bg-[#fcd116] motion-reduce:transition-none" />
              </button>
            ))}
          </div>
        </div>
      </div>
      {setasNaFaixa && alvoFaixa && createPortal(setas, alvoFaixa)}
      {/* 3 linhas iguais, da altura da notícia mais alta; todas as notícias partem da primeira e deslocam-se daí. */}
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
            className={`border-t border-white/15 [grid-area:1/1] ${i % 2 === 0 ? "bg-white/5" : ""} ${sentido === 0 || (sentido > 0 && lugar === total - 2) || (sentido < 0 && lugar === -1) ? "" : "transition-[translate] duration-500 motion-reduce:transition-none"}`}
          >
            <CartaoDaNoticia n={noticia} />
          </li>
        );
      })}
    </ul>
    </>
  );
}
