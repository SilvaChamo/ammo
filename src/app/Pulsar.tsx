"use client";

import { useEffect, useRef } from "react";

const APROXIMAR = 200; // px antes de parar em que o bloco começa a esticar
const LARGO = 40; // px antes de parar em que já está à largura toda

// Estica o bloco (--largo, ver globals.css) à medida que se aproxima do sítio onde se fixa; ao fixar-se, um traço da cor
// da secção abre do meio para os lados e apaga-se.
export default function Pulsar({ cor }: { cor: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const traco = ref.current!;
    const bloco = traco.parentElement!;
    let parado = false;
    const ver = () => {
      const { position, top } = getComputedStyle(bloco);
      const falta = bloco.getBoundingClientRect().top - parseFloat(top);
      const agora = position === "sticky" && falta <= 1;
      const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const largo = position !== "sticky" ? 0 : calmo ? Number(agora) : Math.min(1, Math.max(0, (APROXIMAR - falta) / (APROXIMAR - LARGO)));
      bloco.style.setProperty("--largo", String(largo));
      if (agora && !parado && !calmo)
        traco.animate(
          [
            { transform: "scaleX(0)", opacity: 1 },
            { transform: "scaleX(1)", opacity: 1, offset: 0.7 },
            { transform: "scaleX(1)", opacity: 0 },
          ],
          { duration: 1000, easing: "ease-out" },
        );
      parado = agora;
    };
    ver();
    addEventListener("scroll", ver, { passive: true });
    addEventListener("resize", ver); // rodar o aparelho ou mudar a janela não pode deixar o bloco esticado
    return () => {
      removeEventListener("scroll", ver);
      removeEventListener("resize", ver);
    };
  }, []);
  return <span ref={ref} aria-hidden="true" className={`${cor} absolute inset-x-0 top-0 h-1.5 opacity-0 brightness-150`} />;
}
