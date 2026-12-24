"use client";

import { useEffect, useRef } from "react";

// Como a onda da página de música, mas só a parte de cima: barras de 2px a cada 3px, a partir da faixa do título.
// Ficam fixas no seu lugar, sobem e descem enquanto o vídeo toca e descem todas até à faixa quando pára.
// shortcut: o movimento é simulado, porque o som do YouTube não se deixa ler; a onda da página de música
// segue o ficheiro a sério.
export default function Frequencia({ tocar, batida }: { tocar: boolean; batida: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const niveis = useRef<number[]>([]);

  useEffect(() => {
    const tela = ref.current!;
    const pincel = tela.getContext("2d")!;
    const anima = tocar && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let quadro = 0;
    function desenhar(agora: number) {
      const escala = devicePixelRatio;
      const largura = tela.clientWidth;
      const altura = tela.clientHeight;
      tela.width = largura * escala;
      tela.height = altura * escala;
      pincel.scale(escala, escala);
      pincel.fillStyle = "#a1a1a1";
      const t = agora / 1000;
      const pancada = Math.exp((-5 * (t % batida)) / batida);
      const n = Math.ceil(largura / 3);
      let mexe = anima;
      for (let i = 0; i < n; i++) {
        // O desenho de base de cada barra, sempre o mesmo, até pouco mais de metade da altura.
        const sorte = Math.abs(Math.sin(i * 12.9898));
        const base = 0.55 * (0.55 + 0.25 * Math.sin(i * 0.09) * Math.sin(i * 0.023) + 0.2 * sorte);
        // Todas mexem com a batida; além disso, cada barra sobe no seu tempo, sozinha, até ao topo.
        const sua = Math.max(0, Math.sin(t * (1.6 + 2.1 * sorte) + i * 2.4) * Math.sin(t + i * 0.7)) ** 2;
        const alvo = anima ? base * (0.6 + 0.6 * Math.random()) * (0.75 + 0.5 * pancada) + 0.55 * sua : 0;
        const antes = niveis.current[i] ?? 0;
        const h = (niveis.current[i] = antes + (Math.min(1, alvo) - antes) * 0.16);
        if (h > 0.02) mexe = true;
        const px = Math.max(2, h * altura);
        pincel.fillRect(i * 3, altura - px, 2, px);
      }
      if (mexe) quadro = requestAnimationFrame(desenhar);
    }
    quadro = requestAnimationFrame(desenhar);
    return () => cancelAnimationFrame(quadro);
  }, [tocar, batida]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(64px,14svh,110px)] w-full" />;
}
