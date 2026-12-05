"use client";

import { ReactNode, useState } from "react";

// Separadores presos ao conteúdo: uma linha suave corre por baixo e contorna só o activo, que tem o preto do fundo de baixo.
export default function Separadores({ paineis }: { paineis: Record<string, ReactNode> }) {
  const nomes = Object.keys(paineis);
  const [actual, setActual] = useState(nomes[0]);

  return (
    <section className="bg-black">
      <div className="border-b border-white/20 bg-[#181818] px-6 pt-4">
        <div role="group" aria-label="Ver" className="mx-auto flex max-w-miolo">
          {nomes.map((nome) => (
            <button
              key={nome}
              type="button"
              aria-pressed={nome === actual}
              onClick={() => setActual(nome)}
              className="-mb-px h-11 cursor-pointer border border-transparent px-4 text-nota font-bold text-neutral-300 hover:text-white aria-pressed:border-white/20 aria-pressed:border-b-black aria-pressed:bg-black aria-pressed:text-white sm:px-6"
            >
              {nome}
            </button>
          ))}
        </div>
      </div>
      <div key={actual} className="px-6 py-20">{paineis[actual]}</div>
    </section>
  );
}
