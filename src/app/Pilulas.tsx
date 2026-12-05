"use client";

import { ReactNode, useState } from "react";

// Escolha de categoria: só se mostra a escolhida.
export default function Pilulas({ paineis }: { paineis: Record<string, ReactNode> }) {
  const nomes = Object.keys(paineis);
  const [actual, setActual] = useState(nomes[0]);

  return (
    <>
      <div role="group" aria-label="Categorias" className="mt-8 flex flex-wrap justify-center gap-3">
        {nomes.map((nome) => (
          <button
            key={nome}
            type="button"
            aria-pressed={nome === actual}
            onClick={() => setActual(nome)}
            className="h-8 cursor-pointer rounded-full border border-white/20 px-4 text-[13px] font-bold hover:border-white aria-pressed:border-[#fcd116] aria-pressed:bg-[#fcd116] aria-pressed:text-black"
          >
            {nome}
          </button>
        ))}
      </div>
      <div key={actual}>{paineis[actual]}</div>
    </>
  );
}
