import Image from "next/image";
import Link from "next/link";
import { BOTAO, Seta } from "../Moldura";
import { sairDoPainel } from "./accoes";
import { FormularioDeMusica, FormularioDePerfil } from "./Formularios";
import { Traco, type NomeDoIconeDoPainel } from "./Icones";
import type { Musica, PerfilArtista } from "./dados";
import { ALBUNS, ARTISTA_EXEMPLO, AVISOS, DUETOS, ESTATISTICAS, VIDEOS } from "./mock";
import { VIDEOS_DO_MR_BOW } from "./videosDoMrBow";
import type { Aba } from "./Abas";
import ListaDeReproducao, { type FaixaDoPainel } from "./ListaDeReproducao";
import VoltarPagina from "./VoltarPagina";
import SecaoDeMusicas from "./SecaoDeMusicas";
import ListaDeVideos, { type VideoDoPainel } from "./ListaDeVideos";
import FAIXAS from "../sons-de-mocambique/faixas.json";

const FAIXAS_DO_MR_BOW = (FAIXAS as FaixaDoPainel[]).filter((f) => f.artista === "Mr. Bow" || f.titulo.includes("Mr. Bow"));
const FAIXAS_DE_ALBUM = FAIXAS_DO_MR_BOW.filter((f) => f.artista === "Mr. Bow" && f.album);
const FAIXAS_DE_SINGLE = FAIXAS_DO_MR_BOW.filter((f) => f.artista === "Mr. Bow");
const FAIXAS_DE_DUETO = FAIXAS_DO_MR_BOW.filter((f) => f.artista !== "Mr. Bow");
// Duetos com áudio tocam; os que só existem no YouTube abrem o vídeo, na mesma lista.
const FAIXAS_DE_DUETO_COM_LINK: FaixaDoPainel[] = [
  ...FAIXAS_DE_DUETO,
  ...DUETOS.filter((d) => d.video).map((d) => ({ id: d.video, titulo: d.titulo, artista: d.com, album: null, som: "", segundos: 0, youtube: `https://www.youtube.com/watch?v=${d.video}` })),
];

function CartaoDeVideo({ id, titulo, artista, data, plataforma }: { id: string; titulo: string; artista: string; data: string; plataforma: string }) {
  return (
    <li className="flex gap-3 rounded-lg border border-white/15 bg-[#181818] p-2 even:bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="aspect-video w-32 shrink-0 rounded-md object-cover" />
      <span className="grid min-w-0 flex-1 content-center gap-1">
        <span className="truncate text-base font-bold">{titulo}</span>
        <span className="truncate text-xs text-neutral-300">{artista} · {plataforma} · {data}</span>
      </span>
    </li>
  );
}

export type Vista = "inicio" | "conversa" | "musicas" | "videos" | "avisos" | "formacoes" | "perfil" | "album";

const CARTAO = "rounded-lg border-l border-t border-[#fcd116]/40 bg-black";
const BOLHA_ENTRADA = "rounded-lg bg-[#262626] px-3 py-2 text-[13px] leading-normal";
const BOLHA_SAIDA = "rounded-lg bg-[#fcd116] px-3 py-2 text-[13px] leading-normal text-black";
const GRADIENTE = "bg-linear-to-br from-[#8a6a4a] to-[#3a5a52]";
const GRADIENTE_DO_PAINEL = "bg-linear-to-b from-[#8a6a4a] to-[#3a5a52]";
const DESCRICAO = "mt-1 text-[clamp(0.8125rem,0.69rem+0.3vw,1rem)] leading-normal text-neutral-300";
const ITEM_DA_NAVEGACAO = "grid size-10 shrink-0 place-items-center rounded-full text-white hover:bg-black/30 lg:self-center";
const ITEM_ATIVO = "grid size-10 shrink-0 place-items-center rounded-full bg-[#fcd116] text-black lg:relative lg:z-10 lg:flex lg:h-10 lg:ml-2 lg:w-[84px] lg:items-center lg:justify-start lg:self-start lg:rounded-l-full lg:rounded-r-none lg:bg-[#181818] lg:pl-[21px] lg:text-[#fcd116] lg:before:absolute lg:before:-top-8 lg:before:right-0 lg:before:h-8 lg:before:w-8 lg:before:content-[''] lg:before:bg-[radial-gradient(circle_at_0%_0%,transparent_31px,#181818_32px)] lg:after:absolute lg:after:top-full lg:after:right-0 lg:after:h-8 lg:after:w-8 lg:after:content-[''] lg:after:bg-[radial-gradient(circle_at_0%_100%,transparent_31px,#181818_32px)]";

const inicial = (texto: string) => texto.trim().charAt(0).toUpperCase() || "?";

function subabasDeMusicas(musicas: Musica[], termo: string): Aba[] {
  // As músicas enviadas com o tipo «EP» aparecem na aba EP.
  const eps = musicas.filter((m) => m.tipo === "EP");
  const comFeaturing = musicas.filter((m) => m.featuring);
  return [
                                {
                                  titulo: "Álbuns",
                                  conteudo: (
                                    <div>
                                    <ul className="grid grid-cols-2 gap-5 p-4 md:grid-cols-4">
                                      {ALBUNS.map((alb) => (
                                        <li key={alb.id}>
                                          <Link href={`/artista?v=album&a=${alb.id}`} aria-label={alb.titulo} className="group relative block aspect-square overflow-hidden rounded-lg border border-white/15 bg-[#181818]">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={alb.capa} alt={alb.titulo} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none" />
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                    </div>
                                  ),
                                },
                                { titulo: "EP", conteudo: eps.length ? <ListaDeMusicas musicas={eps} termo={termo} classe="p-4" /> : <p className="p-4 text-[13px] text-neutral-300">Ainda não há EP.</p> },
                                { titulo: "Singles", conteudo: <ListaDeReproducao faixas={FAIXAS_DE_SINGLE} /> },
                                {
                                  titulo: "Duetos",
                                  conteudo: <ListaDeReproducao faixas={FAIXAS_DE_DUETO_COM_LINK} />,
                                },
                                {
                                  titulo: "Featuring",
                                  conteudo: comFeaturing.length ? <ListaDeMusicas musicas={comFeaturing} termo={termo} classe="p-4" /> : <p className="p-4 text-[13px] text-neutral-300">Ainda não há featuring.</p>,
                                },
  ];
}

// Cada ícone da barra leva à sua página do painel.
// Todos os vídeos do canal de Mr. Bow; data e artista vêm de VIDEOS quando o vídeo já está lá.
const VIDEOS_DE_MR_BOW: VideoDoPainel[] = VIDEOS_DO_MR_BOW.map(([id, dueto, titulo]) => {
  const conhecido = VIDEOS.find((v) => v.id === id);
  return { id, titulo, artista: conhecido?.artista ?? "Mr. Bow", plataforma: "YouTube", data: conhecido?.data ?? "", dueto };
});

// Mesma configuração dos separadores de músicas: vídeos a solo em Singles, duetos em Duetos.
const ABAS_DE_VIDEOS: Aba[] = [
  { titulo: "Singles", conteudo: <ListaDeVideos key="singles" videos={VIDEOS_DE_MR_BOW.filter((v) => !v.dueto)} /> },
  { titulo: "EP", conteudo: <p className="p-4 text-[13px] text-neutral-300">Ainda não há vídeos de EP.</p> },
  { titulo: "Duetos", conteudo: <ListaDeVideos key="duetos" videos={VIDEOS_DE_MR_BOW.filter((v) => v.dueto)} /> },
];

// Título grande de cada página do painel.
const TITULO_DA_PAGINA: Record<Vista, string> = {
  inicio: "Painel do artista",
  formacoes: "Formações",
  conversa: "Conversa",
  musicas: "Músicas",
  videos: "Vídeos",
  avisos: "Avisos",
  perfil: "Perfil",
  album: "Músicas",
};

const NAVEGACAO: { vista: Vista; nome: string; href: string; icone: NomeDoIconeDoPainel }[] = [
  { vista: "inicio", nome: "Início", href: "/artista", icone: "inicio" },
  { vista: "formacoes", nome: "Formações", href: "/artista?v=formacoes", icone: "formacoes" },
  { vista: "conversa", nome: "Conversa", href: "/artista?v=conversa", icone: "conversa" },
  { vista: "musicas", nome: "Músicas", href: "/artista?v=musicas", icone: "musicas" },
  { vista: "videos", nome: "Vídeos", href: "/artista?v=videos", icone: "video" },
  { vista: "avisos", nome: "Avisos", href: "/artista?v=avisos", icone: "sino" },
  { vista: "perfil", nome: "Perfil", href: "/artista?v=perfil", icone: "engrenagem" },
];

function MarcaDeRede({ url }: { url: string }) {
  const u = url.toLowerCase();
  const sigla = u.includes("youtube") ? "YT" : u.includes("instagram") ? "IG" : u.includes("facebook") ? "f" : u.includes("tiktok") ? "TT" : null;
  return sigla ? <span className="text-[11px] font-black">{sigla}</span> : <Traco nome="ligacao" tamanho={16} />;
}

function Tamanho({ bytes }: { bytes: number }) {
  return <>{(bytes / 1048576).toFixed(1)} MB</>;
}

function Hora({ iso }: { iso: string }) {
  return <>{new Date(iso).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Maputo" })}</>;
}

function Data({ iso }: { iso: string }) {
  return <>{new Date(iso).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", timeZone: "Africa/Maputo" })}</>;
}

function Busca({ termo, className = "" }: { termo: string; className?: string }) {
  return (
    <form role="search" action="/artista" className={className}>
      <input type="hidden" name="v" value="musicas" />
      <label className="relative block">
        <span className="sr-only">Procurar música</span>
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"><Traco nome="lupa" tamanho={16} /></span>
        <input
          type="search"
          name="q"
          defaultValue={termo}
          placeholder="Procurar música ou género."
          className="block h-10 w-full rounded-full border border-white/20 bg-[#181818] pl-10 pr-4 text-[13px] placeholder:text-neutral-400"
        />
      </label>
    </form>
  );
}

function ListaDeMusicas({ musicas, termo, classe = "" }: { musicas: Musica[]; termo: string; classe?: string }) {
  if (musicas.length === 0) {
    return <p className="px-1 text-[13px] text-neutral-300">{termo ? "Nenhuma música corresponde à pesquisa." : "Ainda não há músicas."}</p>;
  }
  return (
    <ul className={`grid gap-1 ${classe}`}>
      {musicas.map((m) => (
        <li key={m.id} className="flex items-center gap-3 rounded p-2 hover:bg-white/5">
          <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-black ${GRADIENTE}`}>{inicial(m.titulo)}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold">{m.titulo}</span>
            <span className="block truncate text-xs text-neutral-300">{m.featuring ? `Com ${m.featuring} · ` : ""}{m.genero || "Sem género"} · <Tamanho bytes={m.tamanho} /></span>
          </span>
          <span className="shrink-0 text-xs text-neutral-300"><Data iso={m.data} /></span>
        </li>
      ))}
    </ul>
  );
}

function ListaDeFormacoes({ formacoes, classe = "" }: { formacoes: string[]; classe?: string }) {
  if (formacoes.length === 0) {
    return <p className="px-1 text-[13px] text-neutral-300">Ainda não há formações. Acrescente-as no perfil.</p>;
  }
  return (
    <ul className={`grid gap-1 ${classe}`}>
      {formacoes.map((f, i) => (
        <li key={`${f}-${i}`} className="flex items-center gap-3 rounded p-2 hover:bg-white/5">
          <span className={`grid size-8 shrink-0 place-items-center rounded text-xs font-black ${GRADIENTE}`}>{inicial(f)}</span>
          <span className="min-w-0 truncate text-[13px]">{f}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PainelDoArtista({
  vista,
  albumId,
  musicas,
  total,
  termo,
  perfil,
}: {
  vista: Vista;
  albumId: string | null;
  musicas: Musica[];
  total: number;
  termo: string;
  perfil: PerfilArtista | null;
}) {
  const formacoes = perfil?.formacoes.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];
  const redes = perfil?.redes.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];
  const nome = perfil?.nomeArtistico || ARTISTA_EXEMPLO.nome;
  const atividade = perfil?.atividade || ARTISTA_EXEMPLO.atividade;
  const foto = perfil ? null : ARTISTA_EXEMPLO.foto;
  const cronologia = [...musicas].reverse();
  const recentes = musicas.slice(0, 2);

  const linhas: [string, string][] = [
    ["Número de celular:", perfil?.telefone || "Por definir"],
    ["E-mail:", perfil?.email || "Por definir"],
    ["Província:", perfil?.provincia || "Por escolher"],
  ];

  const resumo = (
    <aside aria-label="Resumo do perfil" className="grid content-start overflow-hidden rounded-lg border border-white/15 bg-black">
      <div className="p-4 pb-0">
        <span className={`mx-auto grid size-40 place-items-center overflow-hidden rounded-full ${GRADIENTE}`}>
          <Image src={foto ?? "/logo-ammo.png"} alt={foto ? `Foto de ${nome}` : ""} width={160} height={160} className="h-full w-full object-cover" />
        </span>
      </div>

      <div className="relative mx-3 -mt-12 grid justify-items-center gap-2 rounded-lg border border-white/15 bg-[#181818] p-4 text-center">
        <p className="text-base font-bold">{nome}</p>
        {atividade && <p className="line-clamp-2 text-xs text-neutral-300">{atividade}</p>}
        <p className="flex items-center justify-center gap-1 text-xs text-neutral-300">
          <Traco nome="localizacao" tamanho={14} />
          {perfil?.provincia || "Província por escolher"}
        </p>
        {redes.length > 0 && (
          <ul className="mt-1 flex flex-wrap justify-center gap-2">
            {redes.slice(0, 4).map((r) => (
              <li key={r}>
                {/^https?:\/\//.test(r) ? (
                  <a href={r} target="_blank" rel="noopener noreferrer" aria-label={`Ligação: ${r}`} title={r} className="grid size-8 place-items-center rounded-full bg-[#fcd116] text-black"><MarcaDeRede url={r} /></a>
                ) : (
                  <span title={r} className="grid size-8 place-items-center rounded-full bg-[#fcd116] text-black"><MarcaDeRede url={r} /></span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <dl className="my-4 grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 gap-y-2 border-y border-white/15 px-5 py-5 text-[13px]">
        {linhas.map(([rotulo, valor]) => (
          <div key={rotulo} className="contents">
            <dt className="text-right text-neutral-400">{rotulo}</dt>
            <dd className="min-w-0 break-all">{valor}</dd>
          </div>
        ))}
      </dl>

      <div className="p-4">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-bold">{perfil ? `Músicas (${total})` : `Media (${VIDEOS.length})`}</span>
          <Link href={perfil ? "/artista?v=musicas" : "/artista?v=videos"} className="text-neutral-300 hover:text-white">Ver todas ›</Link>
        </div>
        {!perfil ? (
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {VIDEOS.slice(0, 2).map((v) => (
              <li key={v.id} className="overflow-hidden rounded-lg" title={v.titulo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.titulo} className="aspect-[4/3] w-full object-cover" />
              </li>
            ))}
          </ul>
        ) : recentes.length === 0 ? (
          <p className="mt-3 text-[13px] text-neutral-300">Ainda não há músicas.</p>
        ) : (
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {recentes.map((m) => (
              <li key={m.id} className={`grid aspect-[4/3] place-items-center rounded-lg text-2xl font-black ${GRADIENTE}`} title={m.titulo}>
                {inicial(m.titulo)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );

  const albumAtual = vista === "album" ? ALBUNS.find((a) => a.id === albumId) : undefined;

  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <div className="flex min-h-screen flex-col bg-[#181818]">
        <header id="inicio" className="sticky top-0 z-30 flex flex-wrap items-center gap-4 bg-[#8a6a4a] px-6 py-4 lg:px-8">
          <Link href="/" aria-label="AMMO, voltar ao site" className="shrink-0">
            <Image src="/logo-ammo.png" alt="" width={56} height={56} className="rounded-full" />
          </Link>
          <Busca termo={termo} className="order-last w-full md:order-none md:mx-auto md:w-[min(32rem,100%)]" />
          <span className="ml-auto flex items-center gap-2 text-[13px] font-bold md:ml-0">
            <span className={`grid size-8 place-items-center rounded-full ${GRADIENTE}`}>{inicial(nome)}</span>
            {nome}
          </span>
        </header>

        <div className="lg:grid lg:flex-1 lg:grid-cols-[6.5rem_minmax(0,1fr)] lg:items-stretch">
          <nav aria-label="Painel" className={`flex items-center justify-between gap-2 px-4 py-3 lg:sticky lg:top-[88px] lg:z-10 lg:mb-[70px] lg:h-[calc(100dvh-158px)] lg:flex-col lg:justify-start lg:gap-4 lg:rounded-br-[2rem] lg:px-3 lg:py-8 ${GRADIENTE_DO_PAINEL}`}>
            {NAVEGACAO.map((item) => {
              const ativo = item.vista === (vista === "album" ? "musicas" : vista);
              return (
                <Link key={item.nome} href={item.href} aria-label={item.nome} title={item.nome} aria-current={ativo ? "page" : undefined} className={`${ativo ? ITEM_ATIVO : ITEM_DA_NAVEGACAO}${item.vista === "inicio" ? " lg:relative lg:top-4" : ""}`}>
                  <Traco nome={item.icone} tamanho={22} />
                </Link>
              );
            })}
            <form action={sairDoPainel}>
              <button type="submit" aria-label="Sair" title="Sair" className={`${ITEM_DA_NAVEGACAO} cursor-pointer`}><Traco nome="sair" tamanho={22} /></button>
            </form>
            <span className="hidden lg:mt-auto lg:grid lg:justify-items-center lg:gap-1 lg:text-center">
              <span className={`grid size-12 place-items-center rounded-full border-2 border-white/40 text-base font-black ${GRADIENTE}`}>{inicial(nome)}</span>
              <span className="text-xs font-bold">{nome}</span>
            </span>
          </nav>

          <main className="min-w-0 bg-[#181818] px-4 py-6 lg:pl-6 lg:pr-8">
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-4">
              <div className="min-w-0">
            {vista === "musicas" ? (
              <SecaoDeMusicas
                abas={subabasDeMusicas(musicas, termo)}
                classeDaDescricao={DESCRICAO}
                rotulo="Músicas"
                adicionarMusica
              />
            ) : vista === "videos" ? (
              <SecaoDeMusicas abas={ABAS_DE_VIDEOS} classeDaDescricao={DESCRICAO} rotulo="Vídeos" />
            ) : (
              <>
                <h1 className="text-[30px] font-black leading-tight md:text-[48px]">{TITULO_DA_PAGINA[vista]}</h1>
                <p className={DESCRICAO}>{albumAtual ? `Músicas do álbum ${albumAtual.titulo}` : "Gerir as músicas, as formações e o perfil."}</p>
              </>
            )}

            {vista === "inicio" && (
              <div className="mt-6 grid gap-4">
                <div className="grid content-start gap-4">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {ESTATISTICAS.map((e) => (
                      <section key={e.nome} aria-label={e.nome} className="grid content-start gap-2 rounded-lg border border-white/15 bg-black p-4">
                        <h2 className="text-base font-bold">{e.nome}</h2>
                        <p className="text-2xl font-black">{e.valor}</p>
                        <p className={DESCRICAO}>{e.nota}</p>
                      </section>
                    ))}
                  </div>

                </div>

              </div>
            )}

            {vista === "conversa" && (
              <div className="mt-6 grid gap-4">
                <section aria-labelledby="titulo-conversa" className={`${CARTAO} flex min-h-[32rem] flex-col overflow-hidden`}>
                  <div className="flex items-center gap-3 border-b border-white/15 p-3">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-black ${GRADIENTE}`}>{inicial(nome)}</span>
                    <div className="min-w-0 flex-1">
                      <h2 id="titulo-conversa" className="truncate text-base font-bold">{nome}</h2>
                      <p className="truncate text-xs text-neutral-300">{perfil?.provincia || "Província por escolher"}</p>
                    </div>
                    <Link href="/contactos" aria-label="Contactar a associação" title="Contactar a associação" className="grid size-8 place-items-center rounded-full hover:bg-white/10"><Traco nome="telefone" tamanho={16} /></Link>
                    <Link href="/artista?v=perfil" aria-label="Editar perfil" title="Editar perfil" className="grid size-8 place-items-center rounded-full hover:bg-white/10"><Traco nome="editar" tamanho={16} /></Link>
                    <Link href="/artista?v=musicas" aria-label="Ver todas as músicas" title="Ver todas as músicas" className="grid size-8 place-items-center rounded-full hover:bg-white/10"><Traco nome="pontos" tamanho={16} /></Link>
                  </div>

                  <div className="grid flex-1 content-start gap-4 overflow-y-auto p-4">
                    <div className="flex items-end gap-2">
                      <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
                        <Image src="/logo-ammo.png" alt="" width={32} height={32} />
                      </span>
                      <p className={`${BOLHA_ENTRADA} max-w-[80%]`}>
                        {termo && musicas.length === 0
                          ? "Nenhuma música corresponde à pesquisa."
                          : `Olá, ${nome}. Escreva o título da música no campo em baixo e escolha o ficheiro de áudio.`}
                      </p>
                    </div>
                    {cronologia.map((m) => (
                      <div key={m.id} className="flex justify-end gap-2">
                        <div className="grid max-w-[80%] justify-items-end gap-1">
                          <p className={BOLHA_SAIDA}>{m.titulo}</p>
                          <p className="text-[11px] text-neutral-400">
                            {m.genero || "Sem género"} · <Tamanho bytes={m.tamanho} /> · <Hora iso={m.data} />
                          </p>
                        </div>
                        <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-black ${GRADIENTE}`}>{inicial(nome)}</span>
                      </div>
                    ))}
                  </div>

                  <FormularioDeMusica />
                </section>

              </div>
            )}

            {vista === "avisos" && (
              <div className="mt-6 grid gap-4">
                <section aria-labelledby="titulo-avisos" className={`${CARTAO} grid gap-4 p-4 lg:p-6`}>
                  <h2 id="titulo-avisos" className="text-base font-bold">Avisos ({AVISOS.length})</h2>
                  <ul className="grid gap-2">
                    {AVISOS.map((a) => (
                      <li key={a.id} className="grid gap-1 rounded p-3 hover:bg-white/5">
                        <span className="text-[13px] font-bold">{a.titulo}</span>
                        <span className={DESCRICAO}>{a.nota}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            )}

            {vista === "album" && (
              <div className="mt-6 grid gap-4">
                {(() => {
                  const alb = ALBUNS.find((a) => a.id === albumId);
                  if (!alb) return <section className={`${CARTAO} p-4`}><p className="text-[13px]">Álbum não encontrado.</p></section>;
                  const faixasDoAlbum = FAIXAS_DE_ALBUM.filter((f) => f.album === alb.titulo);
                  return (
                    <section aria-labelledby="titulo-album" className={`${CARTAO} -mb-6 flex h-[calc(100dvh-14rem)] flex-col overflow-hidden`}>
                      <header className="flex flex-wrap items-center gap-4 p-4 lg:p-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={alb.capa} alt="" className="size-32 shrink-0 rounded-lg object-cover" />
                        <div className="grid min-w-0 gap-1">
                          <h2 id="titulo-album" className="text-[30px] font-black leading-tight md:text-[40px]">{alb.titulo}</h2>
                          <p className="text-[13px] text-neutral-300">{alb.ano} · {faixasDoAlbum.length} {faixasDoAlbum.length === 1 ? "faixa" : "faixas"} · {alb.genero}</p>                        </div>
                      </header>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 px-4 py-3">
                        <h3 className="text-base font-bold">Faixas ({faixasDoAlbum.length})</h3>
                        <div className="flex gap-2">
                          <VoltarPagina className="inline-flex h-8 items-center rounded-full border border-white/20 px-4 text-[13px]">← Voltar aos álbuns</VoltarPagina>
                          <Link href="/artista?v=musicas" className="inline-flex h-8 items-center rounded-full bg-[#fcd116] px-4 text-[13px] font-bold text-black">Adicionar faixas</Link>
                        </div>
                      </div>
                      <div className="min-h-0 flex-1 overflow-y-auto"><ListaDeReproducao faixas={faixasDoAlbum} /></div>
                    </section>
                  );
                })()}
              </div>
            )}

            {vista === "formacoes" && (
              <div className="mt-6 grid gap-4">
              <section aria-labelledby="titulo-formacoes" className={`${CARTAO} grid gap-4 p-4 lg:p-6`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 id="titulo-formacoes" className="text-base font-bold">Formações ({formacoes.length})</h2>
                  <Link href="/artista?v=perfil" className={`${BOTAO} bg-[#fcd116] text-black`}>
                    Editar formações
                    <Seta />
                  </Link>
                </div>
                <ListaDeFormacoes formacoes={formacoes} classe="md:grid-cols-2" />
              </section>
              </div>
            )}

            {vista === "perfil" && (
              <div className="mt-6 grid gap-4">
              <section aria-labelledby="titulo-perfil" className={`${CARTAO} p-4 lg:p-6`}>
                <h2 id="titulo-perfil" className="text-base font-bold">Perfil do artista</h2>
                <p className={DESCRICAO}>Estes dados aparecem no seu perfil público.</p>
                <div className="mt-5"><FormularioDePerfil perfil={perfil} /></div>
              </section>
              </div>
            )}
              </div>
              {resumo}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
