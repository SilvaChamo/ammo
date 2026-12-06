import Image from "next/image";
import Link from "next/link";
import { BOTAO, Seta } from "../Moldura";
import { sairDoPainel } from "./accoes";
import { FormularioDeMusica, FormularioDePerfil } from "./Formularios";
import { Traco, type NomeDoIconeDoPainel } from "./Icones";
import type { Musica, PerfilArtista } from "./dados";

export type Vista = "inicio" | "musicas" | "formacoes" | "perfil";

const CARTAO = "rounded-lg border border-white/15 bg-black";
const BOLHA_ENTRADA = "rounded-lg bg-[#262626] px-3 py-2 text-[13px] leading-normal";
const BOLHA_SAIDA = "rounded-lg bg-[#fcd116] px-3 py-2 text-[13px] leading-normal text-black";
const GRADIENTE = "bg-linear-to-br from-[#8a6a4a] to-[#3a5a52]";
const GRADIENTE_DO_PAINEL = "bg-linear-to-b from-[#8a6a4a] to-[#3a5a52]";
const DESCRICAO = "mt-1 text-[clamp(0.8125rem,0.69rem+0.3vw,1rem)] leading-normal text-neutral-300";
const ITEM_DA_NAVEGACAO = "grid size-10 shrink-0 place-items-center rounded-full text-white hover:bg-black/30 lg:self-start";
const ITEM_ATIVO = "grid size-10 shrink-0 place-items-center rounded-full bg-[#fcd116] text-black lg:relative lg:z-10 lg:flex lg:h-10 lg:w-[calc(100%+1.5rem)] lg:items-center lg:justify-start lg:self-start lg:rounded-l-full lg:rounded-r-none lg:bg-[#181818] lg:pl-2.5 lg:text-[#fcd116] lg:before:absolute lg:before:-top-8 lg:before:right-3 lg:before:h-8 lg:before:w-5 lg:before:content-[''] lg:before:bg-[radial-gradient(20px_32px_at_100%_100%,transparent_96%,#181818_100%)] lg:after:absolute lg:after:top-full lg:after:right-3 lg:after:h-8 lg:after:w-5 lg:after:content-[''] lg:after:bg-[radial-gradient(20px_32px_at_100%_0%,transparent_96%,#181818_100%)]";

const inicial = (texto: string) => texto.trim().charAt(0).toUpperCase() || "?";

const NAVEGACAO: { vista: Vista; nome: string; href: string; icone: NomeDoIconeDoPainel }[] = [
  { vista: "inicio", nome: "Início", href: "/artista", icone: "inicio" },
  { vista: "formacoes", nome: "Formações", href: "/artista?v=formacoes", icone: "formacoes" },
  { vista: "musicas", nome: "Músicas", href: "/artista?v=musicas", icone: "musicas" },
  { vista: "perfil", nome: "Perfil", href: "/artista?v=perfil", icone: "perfil" },
];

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
            <span className="block truncate text-xs text-neutral-300">{m.genero || "Sem género"} · <Tamanho bytes={m.tamanho} /></span>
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
  musicas,
  total,
  termo,
  perfil,
}: {
  vista: Vista;
  musicas: Musica[];
  total: number;
  termo: string;
  perfil: PerfilArtista | null;
}) {
  const formacoes = perfil?.formacoes.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];
  const redes = perfil?.redes.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];
  const nome = perfil?.nomeArtistico || "Artista";
  const cronologia = [...musicas].reverse();
  const recentes = musicas.slice(0, 2);

  const resumo = (
      <aside aria-label="Resumo do perfil" className="grid content-start gap-4">
        <div className={`${CARTAO} overflow-hidden`}>
          <div className="p-4">
            <span className={`mx-auto grid size-40 place-items-center overflow-hidden rounded-full ${GRADIENTE}`}>
              <Image src="/logo-ammo.png" alt="" width={160} height={160} className="h-full w-full object-cover" />
            </span>
          </div>
          <div className="relative mx-3 -mt-12 grid gap-2 rounded-lg border border-white/15 bg-[#181818] p-4 text-center">
            <p className="text-base font-bold">{nome}</p>
            {perfil?.atividade && <p className="line-clamp-2 text-xs text-neutral-300">{perfil.atividade}</p>}
            <p className="flex items-center justify-center gap-1 text-xs text-neutral-300">
              <Traco nome="localizacao" tamanho={14} />
              {perfil?.provincia || "Província por escolher"}
            </p>
            {redes.length > 0 && (
              <ul className="mt-1 flex flex-wrap justify-center gap-2">
                {redes.map((r) => (
                  <li key={r}>
                    {/^https?:\/\//.test(r) ? (
                      <a href={r} target="_blank" rel="noopener noreferrer" aria-label={`Ligação: ${r}`} title={r} className="grid size-8 place-items-center rounded-full bg-[#fcd116] text-black"><Traco nome="ligacao" tamanho={16} /></a>
                    ) : (
                      <span title={r} className="grid size-8 place-items-center rounded-full bg-[#fcd116] text-black"><Traco nome="ligacao" tamanho={16} /></span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <dl className="mt-4 grid gap-2 border-t border-white/15 p-4 text-[13px]">
            <div className="flex justify-between gap-3">
              <dt className="text-neutral-400">Província</dt>
              <dd className="text-right">{perfil?.provincia || "Por escolher"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-neutral-400">Apoio</dt>
              <dd className="text-right">{perfil?.organizacao || "Nenhum"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-neutral-400">Formações</dt>
              <dd className="text-right">{formacoes.length}</dd>
            </div>
          </dl>
          <div className="border-t border-white/15 p-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-bold">Músicas ({total})</span>
              <Link href="/artista?v=musicas" className="text-neutral-300 hover:text-white">Ver todas ›</Link>
            </div>
            {recentes.length === 0 ? (
              <p className="mt-3 text-[13px] text-neutral-300">Ainda não há músicas.</p>
            ) : (
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {recentes.map((m) => (
                  <li key={m.id} className={`grid aspect-square place-items-center rounded text-2xl font-black ${GRADIENTE}`} title={m.titulo}>
                    {inicial(m.titulo)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </aside>
  );

  return (
    <div className="min-h-screen bg-[#181818] text-white lg:p-6">
      <div className="mx-auto max-w-miolo bg-[#181818] lg:overflow-hidden lg:rounded-lg lg:border lg:border-white/15">
        <header id="inicio" className="flex flex-wrap items-center gap-4 bg-[#8a6a4a] px-6 py-4 lg:px-8">
          <Link href="/" aria-label="AMMO, voltar ao site" className="shrink-0">
            <Image src="/logo-ammo.png" alt="" width={56} height={56} />
          </Link>
          <Busca termo={termo} className="order-last w-full md:order-none md:mx-auto md:w-[min(32rem,100%)]" />
          <span className="ml-auto flex items-center gap-2 text-[13px] font-bold md:ml-0">
            <span className={`grid size-8 place-items-center rounded-full ${GRADIENTE}`}>{inicial(nome)}</span>
            {nome}
          </span>
        </header>

        <div className="lg:grid lg:grid-cols-[6.5rem_minmax(0,1fr)] lg:items-stretch">
          <nav aria-label="Painel" className={`flex items-center justify-between gap-2 px-4 py-3 lg:relative lg:z-10 lg:mb-14 lg:flex-col lg:justify-start lg:gap-4 lg:rounded-br-[2rem] lg:px-3 lg:py-8 ${GRADIENTE_DO_PAINEL}`}>
            {NAVEGACAO.map((item) => {
              const ativo = item.vista === vista;
              return (
                <Link key={item.vista} href={item.href} aria-label={item.nome} title={item.nome} aria-current={ativo ? "page" : undefined} className={ativo ? ITEM_ATIVO : ITEM_DA_NAVEGACAO}>
                  <Traco nome={item.icone} />
                </Link>
              );
            })}
            <form action={sairDoPainel} className="lg:mt-auto">
              <button type="submit" aria-label="Sair" title="Sair" className={`${ITEM_DA_NAVEGACAO} cursor-pointer`}><Traco nome="sair" /></button>
            </form>
            <span className="hidden lg:mt-6 lg:grid lg:justify-items-center lg:gap-1 lg:text-center">
              <span className={`grid size-12 place-items-center rounded-full border-2 border-white/40 text-base font-black ${GRADIENTE}`}>{inicial(nome)}</span>
              <span className="text-xs font-bold">{nome}</span>
            </span>
          </nav>

          <main className="min-w-0 bg-[#181818] px-4 py-6 lg:px-6">
            <h1 className="text-[30px] font-black leading-tight md:text-[48px]">Painel do artista</h1>
            <p className={DESCRICAO}>Gerir as músicas, as formações e o perfil.</p>

            {vista === "inicio" && (
              <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,15rem)]">
                <div className="grid content-start gap-4">
                  <section aria-labelledby="titulo-musicas" className={`${CARTAO} p-3`}>
                    <h2 id="titulo-musicas" className="sr-only">Músicas ({termo ? `${musicas.length} de ${total}` : total})</h2>
                    <Busca termo={termo} />
                    <div className="mt-3 max-h-[22rem] overflow-y-auto pr-1">
                      <ListaDeMusicas musicas={musicas} termo={termo} />
                    </div>
                  </section>

                  <section aria-labelledby="titulo-formacoes" className={`${CARTAO} p-3`}>
                    <div className="flex items-center justify-between gap-3">
                      <h2 id="titulo-formacoes" className="text-base font-bold">Formações ({formacoes.length})</h2>
                      <Link href="/artista?v=perfil" aria-label="Acrescentar formação" title="Acrescentar formação" className="grid size-8 place-items-center rounded bg-[#fcd116] text-black"><Traco nome="mais" tamanho={16} /></Link>
                    </div>
                    <div className="mt-3 max-h-40 overflow-y-auto pr-1">
                      <ListaDeFormacoes formacoes={formacoes} />
                    </div>
                  </section>
                </div>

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

                {resumo}
              </div>
            )}

            {vista === "musicas" && (
              <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem]">
              <section aria-labelledby="titulo-musicas" className={`${CARTAO} grid gap-4 p-4 lg:p-6`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 id="titulo-musicas" className="text-base font-bold">Músicas ({termo ? `${musicas.length} de ${total}` : total})</h2>
                  <Busca termo={termo} className="w-full sm:w-[min(24rem,100%)]" />
                </div>
                <ListaDeMusicas musicas={musicas} termo={termo} classe="md:grid-cols-2" />
                <div className="-mx-4 -mb-4 lg:-mx-6 lg:-mb-6"><FormularioDeMusica /></div>
              </section>
              {resumo}
              </div>
            )}

            {vista === "formacoes" && (
              <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem]">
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
              {resumo}
              </div>
            )}

            {vista === "perfil" && (
              <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem]">
              <section aria-labelledby="titulo-perfil" className={`${CARTAO} p-4 lg:p-6`}>
                <h2 id="titulo-perfil" className="text-base font-bold">Perfil do artista</h2>
                <p className={DESCRICAO}>Estes dados aparecem no seu perfil público.</p>
                <div className="mt-5"><FormularioDePerfil perfil={perfil} /></div>
              </section>
              {resumo}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
