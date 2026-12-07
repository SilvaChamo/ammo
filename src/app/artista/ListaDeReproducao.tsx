"use client";

import { useRef, useState } from "react";

export type FaixaDoPainel = { id: string; titulo: string; artista: string; album: string | null; som: string; segundos: number; youtube?: string };

// Faixas em duas colunas, como na página de músicas: o botão play toca a faixa (ou abre o YouTube, quando não há áudio).
export default function ListaDeReproducao({ faixas }: { faixas: FaixaDoPainel[] }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [atual, setAtual] = useState<string | null>(null);
  const [aTocar, setATocar] = useState(false);

  const tocar = (f: FaixaDoPainel) => {
    const a = audio.current;
    if (!a) return;
    if (atual === f.id) {
      if (aTocar) a.pause();
      else a.play().catch(() => {});
      return;
    }
    a.src = f.som;
    setAtual(f.id);
    a.play().catch(() => {});
  };

  const classeBotao = "grid size-8 shrink-0 cursor-pointer place-items-center rounded bg-linear-to-br from-[#2a3a7a] to-[#1a1a3a] text-white";

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
      <audio ref={audio} preload="none" onPlay={() => setATocar(true)} onPause={() => setATocar(false)} onEnded={() => setATocar(false)} />
      {faixas.map((f, i) => {
        const esta = atual === f.id;
        const icone = esta && aTocar ? (
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        );
        return (
          <div key={f.id} className="flex h-12 min-w-0 items-center gap-3">
            {f.youtube ? (
              <a href={f.youtube} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${f.titulo} no YouTube`} className={classeBotao}>
                {icone}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => tocar(f)}
                aria-label={`${esta && aTocar ? "Pausar" : "Tocar"} ${f.titulo}`}
                className={classeBotao}
              >
                {icone}
              </button>
            )}
            <p className="min-w-0 truncate text-sm font-semibold text-neutral-400">
              {i + 1} · {f.artista} · <span className={esta ? "text-[#f50]" : "text-white"}>{f.titulo}</span>
              {f.youtube && " · YouTube"}
            </p>
          </div>
        );
      })}
    </div>
  );
}
