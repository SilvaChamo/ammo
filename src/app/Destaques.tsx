"use client";

import { ReactNode, useEffect, useState } from "react";

// Só o contorno, sem fundo. O contorno não aceita degradé: cada letra leva o seu tom, do verde ao amarelo e ao vermelho.
const colorida = (palavra: string) =>
  [...palavra].map((letra, i) => {
    const t = i / (palavra.length - 1);
    const cor = t < 0.55 ? `color-mix(in srgb, #fcd116 ${(t / 0.55) * 100}%, #00e08a)` : `color-mix(in srgb, #ff3b57 ${((t - 0.55) / 0.45) * 100}%, #fcd116)`;
    return (
      <span key={i} className="text-transparent" style={{ WebkitTextStroke: `0.022em ${cor}` }}>
        {letra}
      </span>
    );
  });

// Slides de texto do banner. Os ganhos descritos são os do plano da AMMO.
export const SLIDES = [
  {
    linhas: ["Onde o que mais", "importa é a sua", colorida("música")],
    texto: "Construa sua base de fãs, desenvolva seu negócio e crie um mundo ao redor da sua música.",
  },
  {
    linhas: ["Monetize as suas", <>{colorida("músicas")} e ganhe</>, "sobre o que produz"],
    texto: "Cada download e cada reprodução contam, tal como as assinaturas e a publicidade. A receita fica registada e chega ao seu telemóvel.",
  },
  {
    linhas: ["Localmente, a", <>música {colorida("moçambicana")}</>, "vale mais"],
    texto: "Obras registadas em seu nome, contas transparentes sobre as reproduções e o benefício de um seguro de vida.",
  },
];

export const ESPERA = 7000;

export default function Destaques({ children, actual: controlado, aoMudar, semPontos = false, descricaoTresLinhas = false }: { children: ReactNode; actual?: number; aoMudar?: (i: number) => void; semPontos?: boolean; descricaoTresLinhas?: boolean }) {
  const [interno, setInterno] = useState(0);
  const actual = controlado ?? interno;
  const setActual = aoMudar ?? setInterno;
  const [parado, setParado] = useState(false); // com o rato ou o foco em cima, não muda sozinho

  useEffect(() => {
    if (parado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActual((actual + 1) % SLIDES.length), ESPERA);
    return () => clearTimeout(t);
  }, [actual, parado]);

  return (
    <div
      className="w-fit max-w-full"
      role="group"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onPointerEnter={(e) => e.pointerType === "mouse" && setParado(true)}
      onPointerLeave={() => setParado(false)}
      onFocus={() => setParado(true)}
      onBlur={() => setParado(false)}
    >
      {/* Todos na mesma célula: a altura é a do maior e nada salta ao mudar. */}
      <div className="grid">
        {SLIDES.map((slide, i) => {
          const activo = i === actual;
          // Cada linha sobe e ganha nitidez a seguir à anterior; o que sai apaga-se depressa.
          const entrada = (ordem: number) => ({
            className: `block transition-[opacity,translate,filter] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${activo ? "translate-y-0 opacity-100 blur-none duration-700" : "translate-y-8 opacity-0 blur-md duration-300"}`,
            style: { transitionDelay: activo ? `${150 + ordem * 130}ms` : "0ms" },
          });
          return (
            <div key={i} className={`transition-[visibility] duration-300 [grid-area:1/1] ${activo ? "visible" : "invisible"}`}>
              <h1 className="text-[clamp(1.5rem,min(6svh,calc((100vw-3rem)/8.6)),3rem)] leading-[1.05] tracking-tight lg:text-[clamp(2.25rem,min(8svh,5.2vw),4rem)]">
                {slide.linhas.map((linha, n) => (
                  <span key={n} {...entrada(n)}>
                    {linha}{" "}
                  </span>
                ))}
              </h1>
              <p {...entrada(slide.linhas.length)}>
                <span className={`mt-[clamp(0.75rem,2.5svh,1.5rem)] block max-w-lg text-[clamp(0.875rem,2.2svh,1.125rem)] leading-normal text-neutral-300${descricaoTresLinhas ? " min-h-[3lh]" : ""}`}>
                  {slide.texto}
                </span>
              </p>
            </div>
          );
        })}
      </div>
      {children}
      <div className={`mt-[clamp(0rem,calc(3svh-1rem),1rem)] flex${semPontos ? " hidden" : ""}`}>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActual(i)}
            aria-label={`Ver o destaque ${i + 1}`}
            aria-current={i === actual}
            className="group/ponto grid h-6 cursor-pointer place-items-center px-[3px] first:-ml-[3px]"
          >
            <span
              className={`block h-2.5 rounded-full transition-all duration-300 group-hover/ponto:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none ${i === actual ? "w-10 bg-[#ff3b57]" : "w-2.5 bg-white/60"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// Os pontos sozinhos, para os pôr noutra linha (ex.: junto aos controlos do vídeo).
export function Pontos({ actual, aoMudar }: { actual: number; aoMudar: (i: number) => void }) {
  return (
    <>
      {SLIDES.map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => aoMudar(i)}
          aria-label={`Ver o destaque ${i + 1}`}
          aria-current={i === actual}
          className="group/ponto grid h-6 cursor-pointer place-items-center px-[3px] first:-ml-[3px]"
        >
          <span
            className={`relative block h-2.5 overflow-hidden rounded-full transition-all duration-300 group-hover/ponto:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none ${i === actual ? "w-10 bg-[#fcd116]/40" : "w-2.5 bg-white/60"}`}
          >
            {i === actual && <span key={actual} className="absolute inset-y-0 left-0 bg-[#fcd116]" style={{ animation: `progresso ${ESPERA}ms linear forwards` }} />}
          </span>
        </button>
      ))}
    </>
  );
}
