"use client";

import type { CSSProperties } from "react";
import Pulsar from "./Pulsar";
import { FUNCIONALIDADES, Funcionalidade } from "./funcionalidades";

// Cada serviço é uma secção que se fixa, e a seguinte sobe por cima dela, como antes.
// Os fundos coincidem por causa das margens, para no fim subirem todos juntos.
export default function Palco() {
  return (
    <div id="funcionalidades" className="flex scroll-mt-28 flex-col lg:pt-12">
      {FUNCIONALIDADES.map((f, i) => (
        <section
          key={f.id}
          id={f.id}
          style={{ "--topo": `${113 + i * 16}px`, zIndex: i + 1, marginTop: i * 16, marginBottom: (FUNCIONALIDADES.length - 1 - i) * 16 } as CSSProperties}
          className="bloco relative flex scroll-mt-28 flex-col justify-center overflow-hidden border-t border-white/20 bg-[#181818] py-12 shadow-[0_-12px_30px_rgba(0,0,0,0.7)] lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-(--topo) lg:[@media(min-height:700px)]:h-[72svh]"
        >
          <Pulsar cor={f.cor} />
          <div className="w-full">
            <Funcionalidade f={f} inverter={i % 2 === 1} colorido />
          </div>
        </section>
      ))}
      {/* 40px de folga, da cor do cartão: o último também pára antes de subirem todos, sem se ver margem. */}
      <div aria-hidden="true" className="hidden bg-[#181818] lg:[@media(min-height:700px)]:block lg:[@media(min-height:700px)]:h-10" />
    </div>
  );
}
