"use client";

import { ReactNode } from "react";

// Barra por baixo do banner das páginas interiores, como a dos vídeos: fica presa por baixo do menu (81px).
export default function BarraDeSeparadores<T extends string>({ nome, separadores, activo, escolher, children }: { nome: string; separadores: readonly T[]; activo: T; escolher: (s: T) => void; children?: ReactNode }) {
  return (
    <div className="sticky top-[81px] z-[9] bg-linear-to-r from-[#8a6a4a] to-[#3a5a52] pt-px">
      <div className="bg-[#181818] px-6 shadow-[inset_0_-1px_0_rgb(255_255_255/0.15)]">
        <div className="mx-auto flex max-w-miolo flex-wrap items-center gap-x-4">
          <div role="group" aria-label={nome} className="order-last flex max-w-full overflow-x-auto py-1 lg:order-none">
            {separadores.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === activo}
                onClick={() => escolher(s)}
                className="relative h-8 shrink-0 cursor-pointer px-4 text-[13px] font-bold text-neutral-300 after:absolute after:inset-x-4 after:-bottom-1 after:h-0.5 hover:text-white aria-pressed:text-white aria-pressed:after:bg-[#fcd116]"
              >
                {s}
              </button>
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export const CAMPO_DA_BARRA = "h-8 rounded-full border border-white/20 bg-black px-4 text-[13px] placeholder:text-neutral-400";

// Sem acentos nem maiúsculas, para "julia" encontrar "Júlia".
export const simples = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
