"use client";

import { useEffect, useMemo, useRef } from "react";
import { criarBarras } from "./som";

export const tempo = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const desenhar = (alturas: number[]) => alturas.map((v, i) => `M${i * 3} ${70 - v * 0.7}h2V70h-2zM${i * 3} 71h2v${v * 0.29}h-2z`).join("");

// A onda vem do próprio áudio; por cima fica um cursor invisível, para saltar com o rato ou o teclado.
// viva: é a que está a tocar. As barras ficam no seu lugar e sobem e descem com o som: o primeiro terço segue o baixo,
// o do meio a voz e os instrumentos e o último a percussão.
export default function Onda({ faixa, pos, viva, saltar }: { faixa: { titulo: string; segundos: number; onda: number[] }; pos: number | null; viva: boolean; saltar: (s: number) => void }) {
  const desenho = useMemo(() => desenhar(faixa.onda), [faixa]);
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!viva || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tracos = caixa.current!.querySelectorAll("path");
    const barras = criarBarras();
    let quadro = 0;
    const animar = () => {
      quadro = requestAnimationFrame(animar);
      const som = barras(faixa.onda.length);
      if (!som) return;
      const d = desenhar(faixa.onda.map((v, i) => Math.min(120, v * som[i])));
      tracos.forEach((t) => t.setAttribute("d", d));
    };
    animar();
    return () => {
      cancelAnimationFrame(quadro);
      tracos.forEach((t) => t.setAttribute("d", desenho));
    };
  }, [viva, faixa, desenho]);
  const parte = pos === null ? 0 : Math.min(1, pos / faixa.segundos);
  const svg = (cor: string) => (
    <svg viewBox={`0 0 ${faixa.onda.length * 3} 100`} preserveAspectRatio="none" aria-hidden="true" className={`absolute inset-0 h-full w-full overflow-visible ${cor}`}>
      <path d={desenho} fill="currentColor" />
    </svg>
  );
  return (
    <div ref={caixa} className="relative h-[60px]">
      {svg("text-neutral-400")}
      <div className="absolute inset-0" style={{ clipPath: `inset(-20% ${(1 - parte) * 100}% 0 0)` }}>
        {svg("text-[#f50]")}
      </div>
      <input
        type="range"
        min={0}
        max={faixa.segundos}
        value={pos ?? 0}
        onChange={(e) => saltar(Number(e.target.value))}
        aria-label={`Posição em ${faixa.titulo}`}
        aria-valuetext={tempo(pos ?? 0)}
        className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
      <span className="pointer-events-none absolute inset-0 peer-focus-visible:outline" />
      {pos !== null && <span className="pointer-events-none absolute bottom-5 left-0 bg-black/80 px-1 text-[11px] text-[#f50]">{tempo(pos)}</span>}
      <span className="pointer-events-none absolute bottom-5 right-0 bg-black/80 px-1 text-[11px]">{tempo(faixa.segundos)}</span>
    </div>
  );
}
