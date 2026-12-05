"use client";

import Link from "next/link";
import { ReactNode, useEffect, useRef, useState } from "react";
import { VIDEOS } from "./lista-videos";
import { ORIGEM, usePausarAoSair } from "./pausar";

// Sem limite de músicas, mas uma só por artista (contando as participações): primeiro estas, depois o resto da lista.
const PRIMEIRAS = ["E8ygAuWBQJ4", "4RzRRa93evg", "ZM_mcDMd4Do", "ltuEI5hQweM"];
const artistas = new Set<string>();
const MUSICAS = [...PRIMEIRAS.map((id) => VIDEOS.find((v) => v.id === id)!), ...VIDEOS].filter((v) => {
  const nomes = v.artista.split(" com ");
  if (nomes.some((n) => artistas.has(n))) return false;
  nomes.forEach((n) => artistas.add(n));
  return true;
});

const PREPARAR = 12; // segundos antes do fim em que o vídeo seguinte começa a ser carregado
const TROCAR = 0.8; // segundos antes do fim em que se passa para ele, antes do ecrã final do YouTube

const REDONDO =
  "grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/50 hover:animate-[bandeira_1.5s_ease-in-out_infinite] focus-visible:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none";

// Há dois leitores sobrepostos: um à vista e outro escondido, que carrega o vídeo seguinte.
// Assim a troca é feita sem o círculo de espera e sem parar.
export default function BannerVideo({ children, abaixo }: { children: ReactNode; abaixo: ReactNode }) {
  const leitorA = useRef<HTMLIFrameElement>(null);
  const leitorB = useRef<HTMLIFrameElement>(null);
  const [carregar, setCarregar] = useState(false);
  const [parado, setParado] = useState(false);
  const [som, setSom] = useState(false);
  const [vista, setVista] = useState({ leitor: 0, musica: 0 });
  const troca = useRef({ leitor: 0, musica: 0, alvo: 0, fase: "tocar" as "tocar" | "preparar" | "pronto" | "entrar", som: false, parado: false });
  usePausarAoSair(leitorA);
  usePausarAoSair(leitorB);
  const dados = useRef([0, 1].map(() => ({ ouvido: false, estado: -1, tempo: 0, duracao: 0 })));

  function comando(n: number, func: string, ...args: (string | number | boolean)[]) {
    const janela = (n ? leitorB : leitorA).current?.contentWindow;
    janela?.postMessage(JSON.stringify({ event: "command", func, args }), ORIGEM);
  }

  // Carrega uma música no leitor escondido, sem som.
  function preparar(musica: number) {
    const outro = 1 - troca.current.leitor;
    troca.current.alvo = musica;
    // A duração fica: se o vídeo for o mesmo, o YouTube não a volta a enviar.
    dados.current[outro] = { ...dados.current[outro], ouvido: true, estado: -1, tempo: 0 };
    comando(outro, "mute");
    comando(outro, "loadVideoById", MUSICAS[musica].id);
  }

  useEffect(() => {
    if (!carregar) return;

    function ouvir(e: MessageEvent) {
      if (e.origin !== ORIGEM || typeof e.data !== "string") return;
      const n = [leitorA, leitorB].findIndex((r) => r.current?.contentWindow === e.source);
      if (n < 0) return;
      const { event, info } = JSON.parse(e.data);
      const d = dados.current[n];
      if (!d.ouvido) comando(n, "addEventListener", "onError");
      d.ouvido = true;
      if (event === "onStateChange") d.estado = info;
      if (typeof info?.playerState === "number") d.estado = info.playerState;
      if (typeof info?.currentTime === "number") d.tempo = info.currentTime;
      if (typeof info?.duration === "number") d.duracao = info.duration;

      const t = troca.current;
      const outro = 1 - t.leitor;
      const activo = dados.current[t.leitor];
      const falta = activo.duracao ? activo.duracao - activo.tempo : Infinity;

      // Um vídeo que o YouTube recusa mostrar aqui é saltado.
      if (event === "onError" && n === outro && t.fase !== "tocar") {
        preparar((t.alvo + 1) % MUSICAS.length);
        return;
      }

      if (t.fase === "tocar" && falta < PREPARAR) {
        t.fase = "preparar";
        preparar((t.musica + 1) % MUSICAS.length);
      } else if (t.fase === "preparar" && n === outro && d.estado === 1) {
        t.fase = "pronto";
        comando(outro, "pauseVideo");
        comando(outro, "seekTo", 0, true);
      }
      if ((t.fase === "preparar" || t.fase === "pronto") && (activo.estado === 0 || falta < TROCAR)) {
        t.fase = "entrar";
        comando(outro, "playVideo");
      } else if (t.fase === "entrar" && n === outro && d.estado === 1) {
        if (t.som) comando(outro, "unMute");
        if (t.parado) comando(outro, "pauseVideo");
        comando(t.leitor, "mute");
        comando(t.leitor, "pauseVideo");
        t.leitor = outro;
        t.musica = t.alvo;
        t.fase = "tocar";
        setVista({ leitor: outro, musica: t.alvo });
      }
    }

    // O leitor só envia o seu estado depois de lhe dizermos que estamos a ouvir.
    const chamar = setInterval(() => {
      [leitorA, leitorB].forEach((r, n) => {
        if (!dados.current[n].ouvido)
          r.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: n, channel: "widget" }), ORIGEM);
      });
    }, 500);
    window.addEventListener("message", ouvir);
    // De volta à página: retoma o vídeo que estava à vista.
    if (!troca.current.parado) {
      comando(troca.current.leitor, "playVideo");
      if (troca.current.fase === "entrar") comando(1 - troca.current.leitor, "playVideo");
    }
    return () => {
      clearInterval(chamar);
      window.removeEventListener("message", ouvir);
    };
    // comando e preparar só usam refs: o efeito não precisa de ser refeito por causa deles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregar]);

  // Quem pede menos movimento ou está a poupar dados só vê o vídeo se carregar no botão.
  useEffect(() => {
    const ligacao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const poupar = ligacao?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => (poupar ? setParado(true) : setCarregar(true)));
    return () => clearTimeout(t);
  }, []);

  function alternar() {
    if (!carregar) setCarregar(true);
    else comando(troca.current.leitor, parado ? "playVideo" : "pauseVideo");
    troca.current.parado = !parado;
    setParado(!parado);
  }

  // Clip anterior (-1) ou seguinte (1): o que está à vista só sai quando o novo já está a tocar.
  function saltar(passo: number) {
    const t = troca.current;
    if (!dados.current[1 - t.leitor].ouvido) return; // o leitor escondido ainda não respondeu
    const base = t.fase === "entrar" ? t.alvo : t.musica;
    t.fase = "entrar";
    t.parado = false;
    setParado(false);
    preparar((base + passo + MUSICAS.length) % MUSICAS.length);
  }

  function alternarSom() {
    troca.current.som = !som;
    comando(troca.current.leitor, som ? "mute" : "unMute");
    setSom(!som);
  }

  return (
    <section className="relative flex min-h-[calc(100svh-117px)] flex-col sm:min-h-[calc(100svh-93px)] md:min-h-[calc(100svh-65px)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
        {carregar &&
          [0, 1].map((n) => (
            <iframe
              key={n}
              ref={n ? leitorB : leitorA}
              tabIndex={-1}
              title="Vídeos de artistas moçambicanos"
              className={`absolute left-1/2 top-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${vista.leitor === n ? "opacity-100" : "opacity-0"}`}
              src={`${ORIGEM}/embed/${MUSICAS[n].id}?autoplay=${n ? 0 : 1}&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&enablejsapi=1`}
              allow="autoplay; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ))}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgb(0_81_63/0.85)_0%,rgb(0_0_0/0.65)_60%)]" />
      </div>
      <div className="relative flex flex-1 flex-col justify-center">
        {children}
        <div className="absolute inset-x-0 bottom-3 z-[1] mx-auto flex max-w-7xl items-center justify-end gap-2 px-6">
          {carregar && (
            <p className="min-w-0 truncate text-[13px] text-neutral-200">
              <Link href={`/video/${MUSICAS[vista.musica].id}`} className="hover:underline" title="Ver na página do vídeo">
                <strong className="font-bold text-white">{MUSICAS[vista.musica].artista}</strong> –{" "}
                {MUSICAS[vista.musica].titulo}
              </Link>
            </p>
          )}
          {carregar && (
            <button
              type="button"
              onClick={alternarSom}
              aria-label={som ? "Desactivar o som do fundo" : "Activar o som do fundo"}
              aria-pressed={som}
              className={REDONDO}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d={som ? "M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" : "M17 9l5 6M22 9l-5 6"} />
              </svg>
            </button>
          )}
          {carregar && (
            <button type="button" onClick={() => saltar(-1)} aria-label="Vídeo anterior" title="Vídeo anterior" className={REDONDO}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={alternar}
            aria-label={parado ? "Tocar o vídeo do fundo" : "Parar o vídeo do fundo"}
            className={REDONDO}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d={parado ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
            </svg>
          </button>
          {carregar && (
            <button type="button" onClick={() => saltar(1)} aria-label="Vídeo seguinte" title="Vídeo seguinte" className={REDONDO}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          )}
        </div>
      </div>
      {abaixo}
    </section>
  );
}
