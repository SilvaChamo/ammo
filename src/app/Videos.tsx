"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useAncora } from "./ancora";
import CabecalhoDePerfil from "./CabecalhoDePerfil";
import { CATEGORIAS, MUSICAS, slug, TODOS_OS_VIDEOS } from "./catalogo";
import { SO_AUDIO } from "./so-audio";
import { BOTAO_MEDIO } from "./Janelas";
import { ORIGEM } from "./pausar";
import Video from "./Video";

// Sem acentos nem maiúsculas, para "julia" encontrar "Júlia".
const simples = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

// «Todos»: a lista de vídeos do site e os EP. Aqui só entram vídeos; categoria sem nenhum não aparece.
const soVideos = <T extends { id: string }>(lista: T[]) => lista.filter((v) => !SO_AUDIO.has(v.id));
const TODOS = soVideos([...new Map([...TODOS_OS_VIDEOS, ...MUSICAS.EP].map((v) => [v.id, v])).values()]);
const TABS = ["Todos" as const, ...CATEGORIAS.filter((c) => soVideos(MUSICAS[c]).length > 0)];
const POR_VEZ = 12;

// Fundo do cabeçalho: vídeos recentes sem som, uns a seguir aos outros e em volta, escurecidos; à esquerda a cor do cabeçalho por cima.
const DO_FUNDO = ["_crVajIlmYk", "Toax6Vtnpjk", "BoHIhFGFJZE", "E8ygAuWBQJ4", "4RzRRa93evg"];

function FundoDeVideo() {
  const caixa = useRef<HTMLDivElement>(null);

  // O leitor só existe enquanto a página se vê. Quem pede menos movimento ou poupa dados fica só com a cor.
  useLayoutEffect(() => {
    const ligacao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (ligacao?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const quadro = document.createElement("iframe");
    quadro.title = "Vídeos de artistas moçambicanos";
    quadro.tabIndex = -1;
    quadro.allow = "autoplay; encrypted-media";
    quadro.referrerPolicy = "strict-origin-when-cross-origin";
    // Os 200px a mais empurram o título do YouTube para fora da vista, sem ampliar o vídeo.
    quadro.className = "absolute left-1/2 top-1/2 h-[calc(max(100cqh,56.25cqw)+200px)] w-[max(100cqw,177.78cqh)] max-w-none -translate-x-1/2 -translate-y-1/2";
    // A lista leva todos: o YouTube troca o vídeo do endereço pelo primeiro dela.
    quadro.src = `${ORIGEM}/embed/${DO_FUNDO[0]}?playlist=${DO_FUNDO.join()}&loop=1&autoplay=1&mute=1&controls=0&playsinline=1&rel=0&disablekb=1`;
    caixa.current?.append(quadro);
    return () => quadro.remove();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
      <div ref={caixa} className="contents" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-linear-to-r from-[#8a6a4a]/90 via-[#3a5a52]/70 to-black/50" />
    </div>
  );
}

export default function Videos() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Todos");
  const [busca, setBusca] = useState("");
  const [mostrar, setMostrar] = useState(POR_VEZ);

  // «#singles», «#duetos»…: o menu do site escolhe a categoria.
  const ancora = useAncora();
  const [vista, setVista] = useState("");
  if (ancora !== vista) {
    setVista(ancora);
    const pedida = TABS.find((x) => slug(x) === ancora);
    if (pedida) {
      setTab(pedida);
      setBusca("");
      setMostrar(POR_VEZ);
    }
  }

  const procura = simples(busca.trim());
  const lista = (tab === "Todos" ? TODOS : soVideos(MUSICAS[tab])).filter((v) => simples(`${v.titulo} ${v.artista}`).includes(procura));

  return (
    <>
      <CabecalhoDePerfil titulo="Vídeos moçambicanos" subtitulo="Assistir vídeos online" fundo={<FundoDeVideo />} />
      {/* Barra fina por baixo do cabeçalho. Fica presa por baixo do menu (81px), com um traço de 1px da cor do cabeçalho entre os dois.
          A linha cinzenta é uma sombra por dentro, para o amarelo da opção ficar por cima dela. */}
      <div className="sticky top-[81px] z-[9] bg-linear-to-r from-[#8a6a4a] to-[#3a5a52] pt-px">
        <div className="bg-[#181818] px-6 shadow-[inset_0_-1px_0_rgb(255_255_255/0.15)]">
          <div className="mx-auto flex max-w-miolo flex-wrap items-center gap-x-4">
            <div role="group" aria-label="Categorias" className="order-last flex max-w-full overflow-x-auto py-1 lg:order-none">
              {TABS.map((nome) => (
                <button
                  key={nome}
                  type="button"
                  aria-pressed={nome === tab}
                  onClick={() => {
                    setTab(nome);
                    if (ancora) history.replaceState(null, "", location.pathname);
                    setMostrar(POR_VEZ);
                  }}
                  className="relative h-8 shrink-0 cursor-pointer px-4 text-[13px] font-bold text-neutral-300 after:absolute after:inset-x-4 after:-bottom-1 after:h-0.5 hover:text-white aria-pressed:text-white aria-pressed:after:bg-[#fcd116]"
                >
                  {nome}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                setMostrar(POR_VEZ);
              }}
              placeholder="Procurar por artista ou música"
              aria-label="Procurar por artista ou música"
              className="mt-1 h-8 w-full rounded-full border border-white/20 bg-black px-4 text-[13px] placeholder:text-neutral-400 lg:mt-0 lg:ml-auto lg:w-md xl:w-lg"
            />
          </div>
        </div>
      </div>

      <div className="px-6 pb-20">
        <div className="mx-auto max-w-miolo">
          <div role="region" aria-label="Lista de vídeos" className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {lista.slice(0, mostrar).map((v) => (
              <Video key={v.id} {...v} />
            ))}
          </div>
          {lista.length === 0 && <p className="py-10 text-center text-neutral-400">Nenhum vídeo encontrado.</p>}
          {lista.length > mostrar && (
            <button type="button" onClick={() => setMostrar((m) => m + POR_VEZ)} className={`${BOTAO_MEDIO} mx-auto mt-10 flex`}>
              Ver mais vídeos
            </button>
          )}
        </div>
      </div>
    </>
  );
}
