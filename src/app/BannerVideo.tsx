"use client";

import Link from "next/link";
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAlvo } from "./CarrosselDeNoticias";
import { VIDEOS_COM_IMAGEM } from "./catalogo";
import { VIDEOS } from "./lista-videos";
import { avisarQueVaiTocar, ORIGEM, useCalarQuandoOutroToca, usePausarAoSair } from "./pausar";

// Todos os vídeos do site, sem limite: primeiro estes, depois a lista e os restantes. Um vídeo novo no catálogo entra sozinho.
const PRIMEIRAS = ["E8ygAuWBQJ4", "4RzRRa93evg", "ZM_mcDMd4Do", "ltuEI5hQweM"];
const MUSICAS = [...new Map([...PRIMEIRAS.map((id) => VIDEOS.find((v) => v.id === id)!), ...VIDEOS, ...VIDEOS_COM_IMAGEM].map((v) => [v.id, v])).values()];

const PREPARAR = 5; // segundos de música depois dos quais o vídeo seguinte é carregado: fica com a música toda para o fazer
const TROCAR = 0.8; // segundos antes do fim em que se passa para ele, antes do ecrã final do YouTube

const PAUSA_PILULA =
  "grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border-[6px] border-white/20 bg-white bg-clip-padding text-[#7b1d1d] hover:animate-[bandeira_1.5s_ease-in-out_infinite] focus-visible:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none";
const REDONDO =
  "grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/50 hover:animate-[bandeira_1.5s_ease-in-out_infinite] focus-visible:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none";
const SETA_VIDEO =
  "grid h-[45px] w-[45px] shrink-0 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/50 hover:animate-[bandeira_1.5s_ease-in-out_infinite] focus-visible:animate-[bandeira_1.5s_ease-in-out_infinite] motion-reduce:animate-none";

// Há dois leitores sobrepostos: um à vista e outro escondido, que carrega o vídeo seguinte.
// Assim a troca é feita sem o círculo de espera e sem parar.
export default function BannerVideo({ children, abaixo, pontos = null, secaoDepois, pausaEmPilula = false }: { children: ReactNode | ((som: ReactNode, musica: ReactNode, nome: ReactNode, pausa: ReactNode) => ReactNode); abaixo: ReactNode; controlesAcima?: boolean; pontos?: ReactNode; secaoDepois?: (nome: ReactNode) => ReactNode; pausaEmPilula?: boolean }) {
  // Na Início 2 as setas do vídeo vão para a secção de notícias (#setas-do-video), com o tamanho que já têm.
  const alvoVideo = useAlvo("setas-do-video");
  const leitorA = useRef<HTMLIFrameElement>(null);
  const leitorB = useRef<HTMLIFrameElement>(null);
  const [carregar, setCarregar] = useState(false);
  const [parado, setParado] = useState(false);
  const [som, setSom] = useState(false);
  const [vista, setVista] = useState({ leitor: 0, musica: 0 });
  const troca = useRef({ leitor: 0, musica: 0, alvo: 0, fase: "tocar" as "tocar" | "preparar" | "pronto" | "entrar", som: false, parado: false, passo: 1 });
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
      if (!d.ouvido && troca.current.som && n === troca.current.leitor) comando(n, "unMute");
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
        // Salta no sentido em que se ia: a andar para trás, voltar para a frente prendia o botão aqui.
        preparar((t.alvo + t.passo + MUSICAS.length) % MUSICAS.length);
        return;
      }

      if (t.fase === "tocar" && (activo.tempo > PREPARAR || activo.estado === 0)) {
        t.fase = "preparar";
        t.passo = 1;
        preparar((t.musica + 1) % MUSICAS.length);
      } else if (t.fase === "preparar" && n === outro && d.estado === 1) {
        t.fase = "pronto";
        comando(outro, "pauseVideo");
        comando(outro, "seekTo", 0, true);
      }
      if (!t.parado && (t.fase === "preparar" || t.fase === "pronto") && (activo.estado === 0 || falta < TROCAR)) {
        t.fase = "entrar";
        comando(outro, "playVideo");
      } else if (t.fase === "entrar" && n === outro && d.estado === 1) {
        if (t.parado) comando(outro, "pauseVideo");
        if (t.som) comando(outro, "unMute");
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

  // Com o som ligado, quem sai da página não o ouve voltar sozinho: fica parado até carregar em «Tocar».
  useLayoutEffect(() => {
    const t = troca.current;
    return () => {
      if (!t.som) return;
      t.parado = true;
      setParado(true);
    };
  }, []);

  // Outro vídeo foi clicado: o fundo pára e o botão passa a «Tocar».
  useCalarQuandoOutroToca("fundo", () => {
    comando(troca.current.leitor, "pauseVideo");
    troca.current.parado = true;
    setParado(true);
  });

  function alternar() {
    if (parado) avisarQueVaiTocar("fundo");
    if (!carregar) setCarregar(true);
    else comando(troca.current.leitor, parado ? "playVideo" : "pauseVideo");
    troca.current.parado = !parado;
    setParado(!parado);
  }

  // Clip anterior (-1) ou seguinte (1): o que está à vista só sai quando o novo já está a tocar.
  function saltar(passo: number) {
    const t = troca.current;
    if (!carregar) setCarregar(true);
    if (!dados.current[1 - t.leitor].ouvido) return; // o leitor escondido ainda não respondeu
    const base = t.fase === "entrar" ? t.alvo : t.musica;
    avisarQueVaiTocar("fundo");
    t.fase = "entrar";
    t.passo = passo;
    t.parado = false;
    setParado(false);
    preparar((base + passo + MUSICAS.length) % MUSICAS.length);
  }

  function alternarSom() {
    if (!carregar) setCarregar(true);
    if (!som && !parado) avisarQueVaiTocar("fundo");
    troca.current.som = !som;
    comando(troca.current.leitor, som ? "mute" : "unMute");
    setSom(!som);
  }

  // Os controlos do vídeo. Na Início 2 os botões vão para a linha do «Quero aderir» e o nome fica na faixa dos cartões.
  const nome = (
    <p className="min-w-0 truncate text-nota text-neutral-200">
      <Link href={`/video/${MUSICAS[vista.musica].id}`} className="hover:underline" title="Ver na página do vídeo">
        <strong className="font-bold text-white">{MUSICAS[vista.musica].artista}</strong> –{" "}
        {MUSICAS[vista.musica].titulo}
      </Link>
    </p>
  );
  // O botão de som fica à parte, para a Início 2 o pôr antes dos pontos; os de controlo da música vêm a seguir.
  const botaoSom = (
    <>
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
    </>
  );
  const botaoAnterior = (
    <button type="button" onClick={() => saltar(-1)} aria-label="Vídeo anterior" title="Vídeo anterior" className={SETA_VIDEO}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 6l-6 6 6 6" />
      </svg>
    </button>
  );
  const botaoPausa = (
    <button type="button" onClick={alternar} aria-label={parado ? "Tocar o vídeo do fundo" : "Parar o vídeo do fundo"} className={pausaEmPilula ? `${PAUSA_PILULA}${parado ? "" : " animate-[pulsar_1.5s_ease-in-out_infinite]"}` : REDONDO}>
      <svg viewBox="0 0 24 24" width={pausaEmPilula ? 18 : 14} height={pausaEmPilula ? 18 : 14} fill="currentColor" aria-hidden="true">
        <path d={parado ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
      </svg>
    </button>
  );
  const botaoSeguinte = (
    <button type="button" onClick={() => saltar(1)} aria-label="Vídeo seguinte" title="Vídeo seguinte" className={SETA_VIDEO}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
  );
  const botoesMusica = (
    <>
      {botaoAnterior}
      {botaoPausa}
      {botaoSeguinte}
    </>
  );
  const botoes = (
    <>
      {botaoSom}
      {botoesMusica}
    </>
  );

  const controles = (
    <div className="absolute inset-x-0 bottom-3 z-[1] mx-auto flex max-w-7xl items-center justify-end gap-2 px-6">
      {pontos}
      {nome}
      {botoes}
    </div>
  );

  // A secção sobe por baixo da barra do topo (81px de altura), que é transparente.
  return (
    <>
    <section className={secaoDepois ? "relative -mt-[81px] flex min-h-[calc(100svh-220px)] flex-col pt-[81px]" : "relative -mt-[81px] flex min-h-svh flex-col pt-[81px]"}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
        {/* Os 200px a mais empurram o título do YouTube para fora da vista, sem ampliar o vídeo. */}
        {carregar &&
          [0, 1].map((n) => (
            <iframe
              key={n}
              ref={n ? leitorB : leitorA}
              tabIndex={-1}
              title="Vídeos de artistas moçambicanos"
              className={`absolute left-1/2 top-1/2 h-[calc(max(100cqh,56.25cqw)+200px)] w-[max(100cqw,177.78cqh)] max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${vista.leitor === n ? "opacity-100" : "opacity-0"}`}
              src={`${ORIGEM}/embed/${MUSICAS[n].id}?autoplay=${n ? 0 : 1}&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&enablejsapi=1`}
              allow="autoplay; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ))}
        <div className={secaoDepois ? "absolute inset-0 bg-[linear-gradient(to_right,rgb(0_0_0/0.85)_20%,rgb(0_45_35/0.5)_75%)]" : "absolute inset-0 bg-[linear-gradient(to_right,rgb(0_0_0/0.85)_20%,rgb(0_45_35/0.75)_75%)]"} />
      </div>
      <div className="relative flex flex-1 flex-col justify-center">
        {typeof children === "function" ? children(botaoSom, botoesMusica, nome, botaoPausa) : children}
        {!secaoDepois && controles}
      </div>
      {abaixo}
    </section>
    {secaoDepois?.(nome)}
    {secaoDepois && alvoVideo && createPortal(<>{botaoAnterior}{botaoSeguinte}</>, alvoVideo)}
    </>
  );
}
