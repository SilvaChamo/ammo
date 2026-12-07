"use client";

import { type ReactNode, useState } from "react";

export type Aba = { titulo: string; conteudo?: ReactNode; subabas?: Aba[] };

// Separadores principais à esquerda; os de dentro (subabas) ficam na mesma linha, à direita, antes de «acao».
export default function Abas({ abas, acao, classe = "", aoMudar }: { abas: Aba[]; acao?: ReactNode; classe?: string; aoMudar?: (titulo: string) => void }) {
  const [ativa, setAtiva] = useState(0);
  const [subAtiva, setSubAtiva] = useState(0);
  const atual = abas[ativa];
  const subabas = atual.subabas;
  const conteudo = subabas ? subabas[subAtiva]?.conteudo : atual.conteudo;

  return (
    <div className={`grid ${classe}`}>
      <div className="flex items-end justify-between gap-3">
        <div role="tablist" aria-label="Separadores" className="flex flex-wrap gap-1">
          {abas.map((aba, i) => {
            const activa = i === ativa;
            return (
              <button
                key={aba.titulo}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => {
                  setAtiva(i);
                  setSubAtiva(0);
                  aoMudar?.(aba.titulo);
                }}
                className={`-mb-px h-9 cursor-pointer px-3 text-[13px] ${activa ? "relative z-10 rounded-t-md border border-b-black border-[#fcd116]/40 bg-black font-bold text-[#fcd116]" : "text-neutral-400 hover:text-white"}`}
              >
                {aba.titulo}
              </button>
            );
          })}
        </div>
        <div className="flex items-end gap-1">
          {subabas && (
            <div role="tablist" aria-label="Tipos de música" className="flex flex-wrap justify-end gap-1">
              {subabas.map((sub, i) => (
                <button
                  key={sub.titulo}
                  type="button"
                  role="tab"
                  aria-selected={i === subAtiva}
                  onClick={() => setSubAtiva(i)}
                  className={`h-9 cursor-pointer px-3 text-[13px] ${i === subAtiva ? "font-bold text-[#fcd116]" : "text-neutral-400 hover:text-white"}`}
                >
                  {sub.titulo}
                </button>
              ))}
            </div>
          )}
          {acao}
        </div>
      </div>
      <div role="tabpanel" className="border-l border-t border-[#fcd116]/40 bg-black">{conteudo}</div>
    </div>
  );
}
