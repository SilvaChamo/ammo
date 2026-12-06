"use client";

// Sistema de músicas à maneira de um perfil do SoundCloud: cabeçalho, separadores, ondas, barra lateral e leitor em baixo.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useAncora } from "../ancora";
import BarraDeSeparadores from "../BarraDeSeparadores";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { slug } from "../catalogo";
import Icone, { NomeDoIcone } from "../Icone";
import { alternar, guardar, useGuardado } from "../guardado";
import { BOTAO_MEDIO, Janela, Pagamento, Partilhar, PRECO_MT } from "../Janelas";
import { avisarQueVaiTocar, useCalarQuandoOutroToca } from "../pausar";
import FAIXAS from "./faixas.json";

type Faixa = {
  id: string;
  titulo: string;
  artista: string;
  album: string | null;
  genero: string | null;
  som: string;
  segundos: number;
  data: number;
  onda: number[];
  capa?: string;
};

// Uma entrada da lista: um álbum (várias faixas) ou uma faixa solta.
type Entrada = { chave: string; titulo: string; artista: string; album: boolean; faixas: Faixa[] };

const TODAS: Faixa[] = FAIXAS as Faixa[];
const POR_ID = new Map(TODAS.map((f) => [f.id, f]));

const solta = (f: Faixa): Entrada => ({ chave: `faixa-${f.id}`, titulo: f.titulo, artista: f.artista, album: false, faixas: [f] });

const ALBUNS: Entrada[] = [...new Set(TODAS.filter((f) => f.album).map((f) => f.album as string))].map((album) => {
  const faixas = TODAS.filter((f) => f.album === album);
  return { chave: `album-${slug(album)}`, titulo: album, artista: faixas[0].artista, album: true, faixas };
});

const maisRecente = (e: Entrada) => Math.max(...e.faixas.map((f) => f.data));
const ENTRADAS = [...ALBUNS, ...TODAS.filter((f) => !f.album).map(solta)].sort((a, b) => maisRecente(b) - maisRecente(a));
const ARTISTAS = [...new Set(TODAS.map((f) => f.artista))].map((nome) => ({ nome, faixas: TODAS.filter((f) => f.artista === nome).length })).sort((a, b) => b.faixas - a.faixas);

const TABS = ["Todas", "Populares", "Faixas", "Álbuns", "Singles", "Playlists", "Republicações"] as const;
type Tab = (typeof TABS)[number];
const POR_VEZ = 10;
const sorteio = (n: number) => Math.floor(Math.random() * n);
const SINGLES = TODAS.filter((f) => !f.album).map((f) => f.id);

// O que fica «A seguir»: as faixas do mesmo álbum; num single, os outros singles, baralhados.
function filaDe(id: string) {
  const album = POR_ID.get(id)?.album;
  if (album) return TODAS.filter((f) => f.album === album).map((f) => f.id);
  const outros = SINGLES.filter((s) => s !== id);
  for (let i = outros.length - 1; i > 0; i--) {
    const j = sorteio(i + 1);
    [outros[i], outros[j]] = [outros[j], outros[i]];
  }
  return [id, ...outros];
}
const limparEndereco = () => {
  location.hash = "";
};

const tempo = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// Sem capa verdadeira: um fundo próprio de cada artista ou álbum, sempre o mesmo.
function Capa({ nome, capa, className }: { nome: string; capa?: string; className: string }) {
  if (capa) return <Image src={capa} alt="" width={400} height={400} unoptimized className={`${className} object-cover`} />;
  const tom = [...nome].reduce((t, c) => (t * 31 + c.charCodeAt(0)) % 360, 7);
  return (
    <span aria-hidden="true" className={`${className} grid place-items-center overflow-hidden font-extrabold text-white/85 [container-type:size]`} style={{ background: `linear-gradient(135deg, hsl(${tom} 55% 38%), hsl(${(tom + 55) % 360} 60% 16%))` }}>
      <span className="text-[length:34cqw]">
        {nome
          .split(/\s+/)
          .slice(0, 2)
          .map((p) => p[0])
          .join("")
          .toUpperCase()}
      </span>
    </span>
  );
}

// ---- O que passa no slide do cabeçalho. ----
// Fotografias tiradas dos vídeos oficiais, até haver as capas verdadeiras.
const SLIDES = [
  ["album-cubaliwa", "KQHDLEXHuHA"],
  ["album-story-of-my-life", "ivQ2Swerj8U"],
  ["album-mr-romantic", "ONfbzBR8G6E"],
  ["faixa-mr-bow-va-navela", "W276kT7uMao"],
  ["faixa-humberto-luis-estou-com-ele", "Yks-WZ_eJko"],
  ["faixa-marllen-khanimambo-dezember", "a8SsKrOdBGc"],
].flatMap(([chave, foto]) => {
  const e = ENTRADAS.find((x) => x.chave === chave);
  return e ? [{ ...e, foto }] : [];
});

// ---- Peças ----
const BOTAO_CHEIO = "inline-flex h-8 min-w-10 cursor-pointer items-center justify-center gap-2 rounded bg-[#303030] px-3 text-xs font-bold text-white hover:text-neutral-300 aria-pressed:text-[#f50]";

function Botao({ icone, activo, cheio, children, className = "", ...resto }: { icone: NomeDoIcone; activo?: boolean; cheio?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-pressed={activo} {...resto} className={`${cheio ? BOTAO_CHEIO : `${BOTAO_MEDIO} aria-pressed:border-[#f50] aria-pressed:text-[#f50] ${children ? "" : "w-8 px-0!"}`} ${className}`}>
      <Icone nome={icone} className="h-3.5 w-3.5 shrink-0" />
      {children}
    </button>
  );
}

function BolaDeTocar({ aTocar, onClick, nome, className = "h-10 w-10" }: { aTocar: boolean; onClick: () => void; nome: string; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={`${aTocar ? "Pausar" : "Tocar"} ${nome}`} className={`${className} grid shrink-0 cursor-pointer place-items-center rounded-full bg-white text-black hover:bg-[#f50] hover:text-white`}>
      <Icone nome={aTocar ? "pausa" : "tocar"} className="h-1/2 w-1/2 fill-current" />
    </button>
  );
}

// A onda vem do próprio áudio; por cima fica um cursor invisível, para saltar com o rato ou o teclado.
function Onda({ faixa, pos, saltar }: { faixa: Faixa; pos: number | null; saltar: (s: number) => void }) {
  const desenho = useMemo(() => faixa.onda.map((v, i) => `M${i * 3} ${70 - v * 0.7}h2V70h-2zM${i * 3} 71h2v${v * 0.29}h-2z`).join(""), [faixa]);
  const parte = pos === null ? 0 : Math.min(1, pos / faixa.segundos);
  const svg = (cor: string) => (
    <svg viewBox={`0 0 ${faixa.onda.length * 3} 100`} preserveAspectRatio="none" aria-hidden="true" className={`absolute inset-0 h-full w-full ${cor}`}>
      <path d={desenho} fill="currentColor" />
    </svg>
  );
  return (
    <div className="relative h-[60px]">
      {svg("text-neutral-400")}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${(1 - parte) * 100}% 0 0)` }}>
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

// Junta sem repetir; se a playlist ainda não existir, cria-a.
const juntarAPlaylist = (nome: string, ids: string[]) =>
  guardar((g) => {
    const antiga = g.playlists.find((p) => p.nome === nome);
    const nova = { nome, faixas: [...new Set([...(antiga?.faixas ?? []), ...ids])] };
    return { playlists: antiga ? g.playlists.map((p) => (p === antiga ? nova : p)) : [...g.playlists, nova] };
  });

function EscolherPlaylist({ titulo, ids, fechar }: { titulo: string; ids: string[]; fechar: () => void }) {
  const { playlists } = useGuardado();
  const [nome, setNome] = useState("");
  return (
    <Janela titulo="Juntar a uma playlist" fechar={fechar}>
      <p className="mt-3 text-nota text-neutral-300">{titulo}</p>
      <ul className="mt-3 max-h-60 overflow-y-auto">
        {playlists.map((p) => {
          const ja = ids.every((id) => p.faixas.includes(id));
          return (
            <li key={p.nome} className="flex items-center justify-between gap-3 p-2 text-[13px] odd:bg-white/5">
              <span className="min-w-0 truncate">{p.nome}</span>
              <button type="button" disabled={ja} onClick={() => juntarAPlaylist(p.nome, ids)} className={`${BOTAO_MEDIO} shrink-0`}>
                {ja ? "Juntada" : "Juntar"}
              </button>
            </li>
          );
        })}
      </ul>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!nome.trim()) return;
          juntarAPlaylist(nome.trim(), ids);
          setNome("");
        }}
        className="mt-3 flex gap-2"
      >
        <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={60} placeholder="Nome da nova playlist" aria-label="Nome da nova playlist" className="h-8 min-w-0 flex-1 rounded border border-white/20 bg-black px-3 text-[13px] placeholder:text-neutral-400" />
        <button type="submit" disabled={!nome.trim()} className={BOTAO_MEDIO}>
          Criar
        </button>
      </form>
      <p className="mt-3 text-xs text-neutral-400">As playlists ficam, por agora, só neste navegador.</p>
    </Janela>
  );
}

export default function SistemaDeAudio() {
  const guardado = useGuardado();
  const pedido = useAncora();

  const [tab, setTab] = useState<Tab>("Todas");
  const [artista, setArtista] = useState<string | null>(null);
  const [mostrar, setMostrar] = useState(POR_VEZ);
  const [abertos, setAbertos] = useState<string[]>([]);
  const [sugestoes, setSugestoes] = useState(0);
  const [partilha, setPartilha] = useState<{ titulo: string; caminho: string } | null>(null);
  const [compra, setCompra] = useState<Faixa | null>(null);
  const [paraPlaylist, setParaPlaylist] = useState<{ titulo: string; ids: string[] } | null>(null);
  const [copiada, setCopiada] = useState("");

  // «#albuns», «#singles»…: o menu do site escolhe o separador.
  const [vista, setVista] = useState("");
  if (pedido !== vista) {
    setVista(pedido);
    const t = TABS.find((x) => slug(x) === pedido);
    if (t) {
      setTab(t);
      setArtista(null);
      setMostrar(POR_VEZ);
    }
  }

  // ---- Leitor: um só elemento de áudio para a página toda. ----
  const audio = useRef<HTMLAudioElement>(null);
  const nome = useId();
  const [fila, setFila] = useState<string[]>([]);
  const [actual, setActual] = useState<string | null>(null);
  const [aTocar, setATocar] = useState(false);
  const [pos, setPos] = useState(0);
  const [volume, setVolume] = useState(1);
  const [aleatorio, setAleatorio] = useState(false);
  const [repetir, setRepetir] = useState<"não" | "todas" | "uma">("não");
  const [verFila, setVerFila] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const faixa = actual ? POR_ID.get(actual) : undefined;

  useCalarQuandoOutroToca(nome, () => audio.current?.pause());
  // Com Cache Components a página fica escondida ao sair: o som tem de parar.
  useLayoutEffect(() => {
    const a = audio.current;
    return () => a?.pause();
  }, []);

  const carregar = (id: string, de = 0, tocarJa = true) => {
    const a = audio.current;
    const f = POR_ID.get(id);
    if (!a || !f) return;
    a.src = f.som;
    a.currentTime = de;
    setActual(id);
    setPos(de);
    setFalhou(false);
    if (!tocarJa) return;
    a.play().catch(() => {});
    guardar((g) => ({ reproducoes: { ...g.reproducoes, [id]: (g.reproducoes[id] ?? 0) + 1 } }));
  };

  // novaFila: falso quando se escolhe dentro de «A seguir», que fica como está.
  const tocar = (id: string, novaFila = true) => {
    const a = audio.current;
    if (!a) return;
    if (id === actual) {
      if (a.paused) a.play().catch(() => {});
      else a.pause();
      return;
    }
    if (novaFila) setFila(filaDe(id));
    carregar(id);
  };

  const saltar = (id: string, segundos: number) => {
    if (id !== actual) {
      setFila(filaDe(id));
      carregar(id, segundos);
    } else if (audio.current) {
      audio.current.currentTime = segundos;
      setPos(segundos);
    }
  };

  const mudarFaixa = (passo: 1 | -1) => {
    const a = audio.current;
    if (!a || !actual) return;
    if (passo === -1 && a.currentTime > 3) {
      a.currentTime = 0;
      return;
    }
    const i = fila.indexOf(actual);
    let j = i + passo;
    if (aleatorio && fila.length > 1) j = (i + 1 + sorteio(fila.length - 1)) % fila.length;
    if (j >= fila.length) {
      if (repetir !== "todas") return;
      j = 0;
    }
    if (fila[j]) carregar(fila[j]);
  };

  const juntar = (ids: string[]) => {
    const base = actual ? fila : filaDe(ids[0]);
    setFila([...base, ...ids.filter((id) => !base.includes(id))]);
    if (!actual) carregar(ids[0], 0, false);
    setVerFila(true);
  };

  const radio = () => tocar(SINGLES[sorteio(SINGLES.length)]);

  // Dentro de uma playlist, a lista a seguir é a própria playlist.
  const tocarDaPlaylist = (ids: string[], id: string) => {
    setFila(ids);
    tocar(id, false);
  };

  const copiar = (chave: string) =>
    navigator.clipboard?.writeText(new URL(`/sons-de-mocambique#${chave}`, location.origin).href).then(() => setCopiada(chave), () => {});

  // ---- O que se vê em cada separador. ----
  // «#menu-…» é uma música escolhida no menu; sem o «menu-» é uma ligação partilhada.
  const partilhada = useMemo(() => {
    const chave = pedido.replace(/^menu-/, "");
    return ENTRADAS.find((e) => e.chave === chave) ?? TODAS.map(solta).find((e) => e.chave === chave);
  }, [pedido]);
  const ouvidas = TODAS.filter((f) => guardado.reproducoes[f.id]).sort((a, b) => guardado.reproducoes[b.id] - guardado.reproducoes[a.id]);
  // «Álbuns»: por baixo do álbum em play vêm as músicas do mesmo estilo, de outros artistas.
  const [base, setBase] = useState(ALBUNS[0].chave);
  const albumBase = ALBUNS.find((a) => a.chave === base) ?? ALBUNS[0];
  const estilo = albumBase.faixas[0].genero;
  const relacionadas = estilo ? TODAS.filter((f) => f.genero === estilo && f.artista !== albumBase.artista) : [];
  // Muda quando toca outro álbum; tocar uma das relacionadas não mexe na lista.
  if (faixa?.album && faixa.album !== albumBase.titulo && !relacionadas.some((f) => f.id === actual)) setBase(`album-${slug(faixa.album)}`);
  const porTab: Record<Tab, Entrada[]> = {
    Todas: ENTRADAS,
    Populares: ouvidas.map(solta),
    Faixas: [...TODAS].sort((a, b) => b.data - a.data).map(solta),
    Álbuns: ALBUNS.flatMap((a) => (a.chave === albumBase.chave ? [a, ...relacionadas.map(solta)] : [a])),
    Singles: ENTRADAS.filter((e) => !e.album),
    Playlists: [],
    Republicações: [...ALBUNS, ...TODAS.map(solta)].filter((e) => guardado.republicados.includes(e.chave)),
  };
  const filtradas = artista ? porTab[tab].filter((e) => e.artista === artista) : porTab[tab];
  const entradas = filtradas.slice(0, mostrar);
  const titulos: Record<Tab, string> = { Todas: "Recentes", Populares: "Mais ouvidas neste navegador", Faixas: "Faixas", Álbuns: "Álbuns", Singles: "Singles", Playlists: "Playlists", Republicações: "Republicações" };
  const vazio: Partial<Record<Tab, string>> = { Populares: "Ainda não ouviu nenhuma faixa neste navegador.", Playlists: "Ainda sem playlists. Carregue em «Playlist» numa música para criar uma.", Republicações: "Ainda não republicou nada." };

  const escolherArtista = (n: string | null) => {
    setArtista(n);
    setTab("Todas");
    setMostrar(POR_VEZ);
    if (pedido) limparEndereco();
  };

  // Ao abrir uma ligação partilhada, a entrada fica logo à vista.
  const destaque = useRef<HTMLDivElement>(null);
  useEffect(() => {
    destaque.current?.scrollIntoView({ block: "center" });
  }, [partilhada]);

  // Quem abre uma ligação partilhada (sem «menu-») ouve logo a música: entra a tocar, se o navegador deixar.
  const jaTocou = useRef("");
  useEffect(() => {
    if (!partilhada || pedido.startsWith("menu-") || jaTocou.current === pedido) return;
    jaTocou.current = pedido;
    tocar(partilhada.faixas[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só quando muda a ligação
  }, [partilhada, pedido]);

  const entrada = (e: Entrada) => {
    // Num álbum, a onda e a capa são as da faixa que está a tocar; se nenhuma, as da primeira.
    const f = e.faixas.find((x) => x.id === actual) ?? e.faixas[0];
    const esta = e.faixas.some((x) => x.id === actual);
    const chave = e.chave;
    const visiveis = abertos.includes(chave) ? e.faixas : e.faixas.slice(0, 5);
    const reproducoes = e.faixas.reduce((t, x) => t + (guardado.reproducoes[x.id] ?? 0), 0);
    return (
      <article key={chave} id={chave} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-x-3 gap-y-2 sm:flex sm:gap-4">
        <Capa nome={e.album ? e.titulo : e.artista} capa={e.faixas[0].capa} className="row-span-2 aspect-square w-28 shrink-0 self-start rounded sm:w-40" />
        <div className="contents sm:block sm:min-w-0 sm:flex-1">
          <div className="flex min-w-0 items-start gap-3">
            <BolaDeTocar aTocar={esta && aTocar} nome={e.titulo} onClick={() => tocar(f.id)} />
            <div className="min-w-0 flex-1">
              <button type="button" onClick={() => escolherArtista(e.artista)} className="block cursor-pointer text-left text-sm font-semibold text-[#999] hover:text-white">
                {e.artista}
              </button>
              <h3 className="text-sm">{e.titulo}</h3>
            </div>
            {(f.genero || e.album) && <span className="shrink-0 rounded-full bg-[#303030] px-3 py-0.5 text-sm max-sm:hidden">{f.genero ? `# ${f.genero}` : "Álbum"}</span>}
          </div>

          <div className="min-w-0 sm:mt-2">
            <Onda faixa={f} pos={f.id === actual ? pos : null} saltar={(s) => saltar(f.id, s)} />
          </div>

          {e.album && (
            <>
              <ol className="col-span-2 text-sm font-semibold sm:mt-3">
                {visiveis.map((x, n) => (
                  <li key={x.id} className="flex h-12 items-center gap-3">
                    <button type="button" onClick={() => tocar(x.id)} className="flex h-12 min-w-0 flex-1 cursor-pointer items-center gap-4 text-left hover:text-[#f50]">
                      <Capa nome={e.titulo} capa={x.capa} className="h-8 w-8 shrink-0" />
                      <span className="truncate">
                        <span className="text-[#999]">
                          {n + 1} · {x.artista} ·{" "}
                        </span>
                        <span className={x.id === actual ? "text-[#f50]" : ""}>{x.titulo}</span>
                      </span>
                    </button>
                    {guardado.reproducoes[x.id] > 0 && <span className="shrink-0 text-xs font-normal text-[#999]">▶ {guardado.reproducoes[x.id]}</span>}
                    <button type="button" onClick={() => setParaPlaylist({ titulo: `${x.artista} – ${x.titulo}`, ids: [x.id] })} aria-label={`Juntar ${x.titulo} a uma playlist`} title="Juntar a uma playlist" className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center text-[#999] hover:text-white">
                      <Icone nome="mais" className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => setCompra(x)} aria-label={`Descarregar ${x.titulo}, ${PRECO_MT} MT`} title={`Descarregar · ${PRECO_MT} MT`} className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center text-[#999] hover:text-white">
                      <Icone nome="descarregar" className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ol>
              {e.faixas.length > 5 && (
                <button type="button" onClick={() => setAbertos((a) => (a.includes(chave) ? a.filter((c) => c !== chave) : [...a, chave]))} className="col-span-2 block h-8 text-left cursor-pointer text-sm font-semibold hover:text-neutral-300">
                  {abertos.includes(chave) ? "Ver menos" : `Ver ${e.faixas.length} faixas`}
                </button>
              )}
            </>
          )}

          <div className="col-span-2 flex items-center gap-1 sm:mt-3 sm:flex-wrap sm:gap-2 max-sm:[&>button]:min-w-0 max-sm:[&>button]:flex-auto max-sm:[&>button]:px-1.5">
            <Botao cheio icone="gostar" aria-label="Gostar" title="Gostar" activo={guardado.gostos.includes(chave)} onClick={() => alternar("gostos", chave)} />
            <Botao cheio icone="repetir" aria-label="Republicar" title="Republicar" activo={guardado.republicados.includes(chave)} onClick={() => alternar("republicados", chave)} />
            <Botao cheio icone="partilhar" aria-label="Partilhar" title="Partilhar" onClick={() => setPartilha({ titulo: `${e.artista} – ${e.titulo}`, caminho: `/sons-de-mocambique#${chave}` })} />
            <Botao cheio icone="ligacao" aria-label="Copiar ligação" title="Copiar ligação" onClick={() => copiar(chave)}>
              {copiada === chave ? "Copiada" : undefined}
            </Botao>
            <Botao cheio icone="fila" aria-label="Juntar a seguir" title="Juntar a seguir" onClick={() => juntar(e.faixas.map((x) => x.id))} />
            <Botao cheio icone="mais" title="Juntar a uma playlist" onClick={() => setParaPlaylist({ titulo: `${e.artista} – ${e.titulo}`, ids: e.faixas.map((x) => x.id) })}>
              Playlist
            </Botao>
            {!e.album && (
              <Botao cheio icone="descarregar" aria-label={`Descarregar, ${PRECO_MT} MT`} title={`Descarregar · ${PRECO_MT} MT`} onClick={() => setCompra(f)}>
                {PRECO_MT} MT
              </Botao>
            )}
            {reproducoes > 0 && (
              <span title="Reproduções neste navegador" className="shrink-0 pl-1 text-xs text-neutral-400 sm:ml-auto">
                ▶ {reproducoes}
              </span>
            )}
          </div>
        </div>
      </article>
    );
  };

  const playlist = (p: { nome: string; faixas: string[] }) => {
    const ids = p.faixas.filter((id) => POR_ID.has(id));
    const nela = actual !== null && ids.includes(actual);
    return (
      <article key={p.nome}>
        <div className="flex items-center gap-3">
          <BolaDeTocar aTocar={nela && aTocar} nome={p.nome} onClick={() => ids.length && tocarDaPlaylist(ids, nela ? actual : ids[0])} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base">{p.nome}</h3>
            <p className="text-xs text-neutral-400">
              {ids.length} {ids.length === 1 ? "faixa" : "faixas"}
            </p>
          </div>
          <button type="button" onClick={() => confirm(`Apagar a playlist «${p.nome}»?`) && guardar((g) => ({ playlists: g.playlists.filter((x) => x.nome !== p.nome) }))} className={BOTAO_MEDIO}>
            Apagar
          </button>
        </div>
        <ol className="mt-3 text-sm font-semibold">
          {ids.map((id, n) => {
            const x = POR_ID.get(id)!;
            return (
              <li key={id} className="flex h-12 items-center gap-3 px-2 odd:bg-white/5">
                <button type="button" onClick={() => tocarDaPlaylist(ids, id)} className="h-12 min-w-0 flex-1 cursor-pointer truncate text-left hover:text-[#f50]">
                  <span className="text-[#999]">
                    {n + 1} · {x.artista} ·{" "}
                  </span>
                  <span className={id === actual ? "text-[#f50]" : ""}>{x.titulo}</span>
                </button>
                <Botao icone="mais" aria-label={`Tirar ${x.titulo} da playlist`} title="Tirar da playlist" className="[&>svg]:rotate-45" onClick={() => guardar((g) => ({ playlists: g.playlists.map((y) => (y.nome === p.nome ? { ...y, faixas: y.faixas.filter((f) => f !== id) } : y)) }))} />
              </li>
            );
          })}
        </ol>
      </article>
    );
  };

  const sugeridos = ARTISTAS.slice(sugestoes, sugestoes + 3);

  return (
    <>
      <CabecalhoDePerfil
        titulo="Música moçambicana"
        subtitulo="Escutar música online"
        nomeDoSlide="Álbuns e músicas recentes"
        slides={SLIDES.map((x) => {
          const toca = x.faixas.find((f) => f.id === actual);
          return {
            chave: x.chave,
            foto: `${x.foto}/maxresdefault`,
            rotulo: `${x.album ? "Álbum" : "Recente"} · ${x.artista}`,
            titulo: x.titulo,
            bola: <BolaDeTocar aTocar={!!toca && aTocar} nome={x.titulo} onClick={() => tocar(toca?.id ?? x.faixas[0].id)} />,
          };
        })}
      />

      <BarraDeSeparadores
        nome="Ver"
        separadores={TABS}
        activo={tab}
        escolher={(t) => {
          setTab(t);
          setMostrar(POR_VEZ);
          // Sem isto, a mesma ligação do menu já não voltava a escolher o separador.
          if (TABS.some((x) => slug(x) === pedido)) history.replaceState(null, "", location.pathname);
        }}
      >
        <div className="mb-1 flex flex-wrap gap-2 lg:mb-0 lg:ml-auto">
          <Botao icone="aleatorio" onClick={radio}>
            Rádio
          </Botao>
          <button type="button" aria-pressed={guardado.seguidos.includes("perfil")} onClick={() => alternar("seguidos", "perfil")} className={`${BOTAO_MEDIO} border-white bg-white text-black aria-pressed:bg-transparent aria-pressed:text-[#f50]`}>
            {guardado.seguidos.includes("perfil") ? "A seguir" : "Seguir"}
          </button>
          <Botao icone="partilhar" onClick={() => setPartilha({ titulo: "Sons de Moçambique", caminho: "/sons-de-mocambique" })}>
            Partilhar
          </Botao>
          <Link href="/contactos" aria-label="Contactar a associação" title="Contactar a associação" className={`${BOTAO_MEDIO} w-8 px-0!`}>
            <Icone nome="telemovel" className="size-4" />
          </Link>
        </div>
      </BarraDeSeparadores>

      <div className="bg-[#181818] px-6">
        <div className="mx-auto max-w-miolo">
          <div className="grid gap-[22px] pb-8 pt-[22px] lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="min-w-0">
              {partilhada && (
                <div ref={destaque} className="mb-10 border-b border-white/15 pb-8">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="text-lg">{pedido.startsWith("menu-") ? "Escolhida no menu" : "Partilhada consigo"}</h2>
                    <button type="button" onClick={limparEndereco} className={BOTAO_MEDIO}>
                      Fechar
                    </button>
                  </div>
                  {entrada(partilhada)}
                </div>
              )}

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg">{titulos[tab]}</h2>
                {artista && (
                  <button type="button" onClick={() => escolherArtista(null)} aria-label={`Deixar de ver só ${artista}`} className={`${BOTAO_MEDIO} border-[#f50] text-[#f50]`}>
                    {artista} ×
                  </button>
                )}
              </div>
              <div className="space-y-10">{tab === "Playlists" ? guardado.playlists.map(playlist) : entradas.filter((e) => e.chave !== partilhada?.chave).map(entrada)}</div>
              {(tab === "Playlists" ? guardado.playlists : filtradas).length === 0 && <p className="py-10 text-center text-neutral-400">{vazio[tab] ?? "Sem músicas aqui."}</p>}
              {filtradas.length > mostrar && (
                <button type="button" onClick={() => setMostrar((m) => m + POR_VEZ)} className={`${BOTAO_MEDIO} mx-auto mt-10 flex`}>
                  Ver mais
                </button>
              )}
            </div>

            <aside className="text-neutral-300">
              <dl className="grid grid-cols-3 divide-x divide-white/15 border-b border-white/15 pb-4">
                {[
                  ["Artistas", ARTISTAS.length],
                  ["Álbuns", ALBUNS.length],
                  ["Faixas", TODAS.length],
                ].map(([rotulo, n]) => (
                  <div key={rotulo} className="px-3 first:pl-0">
                    <dt className="text-xs">{rotulo}</dt>
                    <dd className="text-2xl text-white">{n}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between gap-3">
                <h2 className="text-base">Artistas a seguir</h2>
                <button type="button" onClick={() => setSugestoes((s) => (s + 3 >= ARTISTAS.length ? 0 : s + 3))} className={BOTAO_MEDIO}>
                  Actualizar
                </button>
              </div>
              <ul className="mt-3">
                {sugeridos.map((a) => (
                  <li key={a.nome} className="flex items-center gap-3 p-2 odd:bg-white/5">
                    <Capa nome={a.nome} className="h-12 w-12 shrink-0 rounded-full" />
                    <button type="button" onClick={() => escolherArtista(a.nome)} className="min-w-0 flex-1 cursor-pointer text-left">
                      <span className="block truncate text-nota font-bold text-white">{a.nome}</span>
                      <span className="block text-xs text-neutral-400">
                        {a.faixas} {a.faixas === 1 ? "faixa" : "faixas"}
                      </span>
                    </button>
                    <button type="button" aria-pressed={guardado.seguidos.includes(a.nome)} onClick={() => alternar("seguidos", a.nome)} className={`${BOTAO_MEDIO} aria-pressed:border-[#f50] aria-pressed:text-[#f50]`}>
                      {guardado.seguidos.includes(a.nome) ? "A seguir" : "Seguir"}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>

        <audio
          ref={audio}
          preload="metadata"
          loop={repetir === "uma"}
          onPlay={() => {
            avisarQueVaiTocar(nome);
            setATocar(true);
            setFalhou(false);
          }}
          onPause={() => setATocar(false)}
          onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)}
          // Nada toca sozinho: no fim pára, a não ser que se tenha ligado «Repetir».
          onEnded={() => repetir === "todas" && mudarFaixa(1)}
          onError={() => setFalhou(true)}
        />

        {faixa && (
          <>
            {/* Espaço para o leitor não tapar o fim da página. */}
            <div aria-hidden="true" className="h-24" />
            <section aria-label="Leitor" className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#181818] px-4 py-2">
              {verFila && (
                <div className="absolute bottom-full right-2 max-h-[50svh] w-[min(24rem,calc(100%-1rem))] overflow-y-auto rounded-t-lg border border-white/15 bg-[#181818] p-3">
                  {faixa.album ? (
                    <div className="flex items-center gap-3">
                      <Capa nome={faixa.album} className="h-12 w-12 shrink-0" />
                      <div>
                        <h2 className="text-base">Álbum {faixa.album}</h2>
                        <p className="text-xs text-neutral-400">{faixa.artista}</p>
                      </div>
                    </div>
                  ) : (
                    <h2 className="text-base">A seguir</h2>
                  )}
                  <ul className="mt-2 text-[13px]">
                    {fila.map((id) => {
                      const x = POR_ID.get(id)!;
                      return (
                        <li key={id} className={`flex items-center gap-2 px-2 odd:bg-white/5 ${id === actual ? "text-[#f50]" : ""}`}>
                          <button type="button" onClick={() => tocar(id, false)} className="h-10 min-w-0 flex-1 cursor-pointer truncate text-left">
                            <span className="text-neutral-400">{x.artista} · </span>
                            {x.titulo}
                          </button>
                          {id !== actual && <Botao icone="mais" aria-label={`Tirar ${x.titulo} da lista`} className="[&>svg]:rotate-45" onClick={() => setFila((f) => f.filter((y) => y !== id))} />}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {falhou && (
                <p role="alert" className="text-center text-[13px] text-[#f50]">
                  Não foi possível tocar esta faixa.
                </p>
              )}
              <div className="mx-auto flex max-w-miolo flex-wrap items-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1">
                  <Botao icone="anterior" aria-label="Faixa anterior" onClick={() => mudarFaixa(-1)} />
                  <BolaDeTocar aTocar={aTocar} nome={faixa.titulo} className="h-8 w-8" onClick={() => tocar(faixa.id, false)} />
                  <Botao icone="seguinte" aria-label="Faixa seguinte" onClick={() => mudarFaixa(1)} />
                  <span className="hidden gap-1 sm:flex">
                    <Botao icone="aleatorio" aria-label="Ordem aleatória" activo={aleatorio} onClick={() => setAleatorio((v) => !v)} />
                    <Botao icone="repetir" aria-label={`Repetir: ${repetir}`} title={`Repetir: ${repetir}`} activo={repetir !== "não"} onClick={() => setRepetir((r) => (r === "não" ? "todas" : r === "todas" ? "uma" : "não"))}>
                      {repetir === "uma" ? "1" : undefined}
                    </Botao>
                  </span>
                </div>

                <div className="order-last flex w-full items-center gap-2 text-xs md:order-none md:w-auto md:flex-1">
                  <span className="w-9 text-right text-[#f50]">{tempo(pos)}</span>
                  <input type="range" min={0} max={faixa.segundos} value={pos} onChange={(e) => saltar(faixa.id, Number(e.target.value))} aria-label="Posição" aria-valuetext={tempo(pos)} className="h-1 min-w-0 flex-1 cursor-pointer accent-[#f50]" />
                  <span className="w-9">{tempo(faixa.segundos)}</span>
                  <span className="hidden items-center gap-1 lg:flex">
                    <Icone nome="volume" className="h-4 w-4" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={volume}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVolume(v);
                        if (audio.current) audio.current.volume = v;
                      }}
                      aria-label="Volume"
                      className="h-1 w-20 cursor-pointer accent-[#f50]"
                    />
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-end gap-2 md:w-80 md:flex-none">
                  <Capa nome={faixa.album ?? faixa.artista} capa={faixa.capa} className="h-8 w-8 shrink-0" />
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="truncate text-xs text-neutral-400">{faixa.artista}</p>
                    <p className="truncate text-[13px] font-bold">{faixa.titulo}</p>
                  </div>
                  <Botao icone="gostar" aria-label="Gostar" activo={guardado.gostos.includes(`faixa-${faixa.id}`)} onClick={() => alternar("gostos", `faixa-${faixa.id}`)} />
                  <Botao icone="descarregar" aria-label={`Descarregar, ${PRECO_MT} MT`} title={`Descarregar · ${PRECO_MT} MT`} onClick={() => setCompra(faixa)} />
                  <Botao icone="fila" aria-label="Ver a lista a seguir" activo={verFila} onClick={() => setVerFila((v) => !v)} />
                </div>
              </div>
            </section>
          </>
        )}

        {partilha && <Partilhar {...partilha} fechar={() => setPartilha(null)} />}
        {compra && <Pagamento titulo={compra.titulo} artista={compra.artista} fechar={() => setCompra(null)} />}
        {paraPlaylist && <EscolherPlaylist {...paraPlaylist} fechar={() => setParaPlaylist(null)} />}
      </div>
    </>
  );
}
