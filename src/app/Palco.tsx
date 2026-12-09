"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { FUNCIONALIDADES, Funcionalidade } from "./funcionalidades";

const TOPO = 113; // px: onde a secção se fixa, logo abaixo da barra
const N = FUNCIONALIDADES.length;

// Os serviços numa só secção fixa. Depois de fixar, ao fazer scroll entra a informação seguinte (cartões e texto)
// no lugar da anterior, com a cor a espalhar-se do meio para os lados. A secção estica à largura toda logo que
// espreita por baixo do ecrã. Depois da última informação, tudo sobe como as outras secções.
export default function Palco() {
  const caixa = useRef<HTMLDivElement>(null);
  const bloco = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);

  useEffect(() => {
    const el = bloco.current!;
    const cx = caixa.current!;
    const ver = () => {
      const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cs = getComputedStyle(el);
      const fixo = cs.position === "sticky";
      const topo = parseFloat(cs.top) || TOPO;
      const vh = innerHeight;
      const r = el.getBoundingClientRect();
      // Estica de quando a secção aparece por baixo do ecrã (0) até se fixar (1).
      const largo = !fixo ? 0 : calmo ? Number(r.top <= topo + 1) : Math.min(1, Math.max(0, (vh - r.top) / (vh - topo)));
      el.style.setProperty("--largo", String(largo));
      // Depois de fixar, cada informação ocupa 100svh de scroll.
      const folga = cx.offsetHeight - el.offsetHeight;
      const percorrido = Math.min(folga, Math.max(0, topo - cx.getBoundingClientRect().top));
      const p = folga > 0 ? percorrido / folga : 0;
      setAtivo(Math.min(N - 1, Math.floor(p * N)));
    };
    ver();
    addEventListener("scroll", ver, { passive: true });
    addEventListener("resize", ver); // rodar o aparelho ou mudar a janela não pode deixar a secção esticada
    return () => {
      removeEventListener("scroll", ver);
      removeEventListener("resize", ver);
    };
  }, []);

  return (
    <div
      id="funcionalidades"
      ref={caixa}
      style={{ "--altura": `calc(48px + 72svh + ${N * 100}svh)` } as CSSProperties}
      className="scroll-mt-28 lg:pt-12 lg:[@media(min-height:700px)]:h-(--altura)"
    >
      <div
        ref={bloco}
        style={{ "--topo": `${TOPO}px` } as CSSProperties}
        className="bloco relative grid overflow-hidden border-t border-white/20 bg-[#181818] shadow-[0_-12px_30px_rgba(0,0,0,0.7)] lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-(--topo) lg:[@media(min-height:700px)]:h-[72svh] lg:[@media(min-height:700px)]:content-center"
      >
        {/* A cor da informação que está à vista espalha-se do meio para os lados, a cada mudança. */}
        <span
          key={ativo}
          aria-hidden="true"
          className={`${FUNCIONALIDADES[ativo].cor} traco-espalha absolute inset-x-0 top-0 hidden h-1.5 opacity-0 motion-reduce:hidden lg:[@media(min-height:700px)]:block`}
        />
        {FUNCIONALIDADES.map((f, i) => (
          <div
            key={f.id}
            id={f.id}
            aria-hidden={i === ativo ? undefined : true}
            className={`w-full py-12 transition duration-700 ease-out motion-reduce:transition-none lg:[@media(min-height:700px)]:py-0 lg:[@media(min-height:700px)]:[grid-area:1/1] ${
              i === ativo
                ? ""
                : `lg:[@media(min-height:700px)]:opacity-0 ${i < ativo ? "lg:[@media(min-height:700px)]:-translate-y-10" : "lg:[@media(min-height:700px)]:translate-y-10"}`
            }`}
          >
            <Funcionalidade f={f} inverter={i % 2 === 1} colorido />
          </div>
        ))}
      </div>
    </div>
  );
}
