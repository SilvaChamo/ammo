import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import CabecalhoDePerfil from "./CabecalhoDePerfil";
import ListaASubir from "./ListaASubir";
import { Mega, MEGA_MUSICA, MEGA_VIDEOS } from "./menu";
import MenuMovel from "./MenuMovel";
import Topo from "./Topo";
import VideosAPassar from "./VideosAPassar";

const MENU: { href: string; texto: string; mega?: Mega; sub?: { href: string; texto: string }[] }[] = [
  { href: "/", texto: "Início", sub: [{ href: "/inicio-2/", texto: "Início 2" }] },
  { href: "/sons-de-mocambique", texto: "Música", mega: MEGA_MUSICA },
  { href: "/sons-de-mocambique/videos", texto: "Vídeos", mega: MEGA_VIDEOS },
  { href: "/bandas", texto: "Bandas" },
  { href: "/estudios", texto: "Estúdios" },
  { href: "/eventos", texto: "Eventos" },
  { href: "/#novidades", texto: "Novidades" },
  { href: "/contactos", texto: "Contactos" },
];

const FORMATO = "group/botao inline-flex items-center justify-center rounded-full font-bold transition-opacity hover:opacity-85";
export const BOTAO = `${FORMATO} h-8 gap-3 pl-4 pr-1 text-[13px]`;
export const BOTAO_GRANDE = `${FORMATO} h-12 gap-4 pl-6 pr-1.5 text-base`;

// Antetítulo: centrado leva um traço de cada lado; à esquerda, só antes.
export function Antetitulo({ centrado = false, className = "", children }: { centrado?: boolean; className?: string; children: ReactNode }) {
  const traco = <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-current" />;
  return (
    <p className={`flex items-center gap-3 text-nota font-bold uppercase tracking-widest text-[#fcd116] ${centrado ? "justify-center" : ""} ${className}`}>
      {traco}
      {children}
      {centrado && traco}
    </p>
  );
}

// Seta dos botões: 40° à direita das 12; com o rato desce até meio do quarto de baixo, à direita (4h30).
// Com o rato, o fundo da bola pulsa com as cores da bandeira.
export function Seta({ cor = "bg-black", grande = false }: { cor?: string; grande?: boolean }) {
  const bola = grande ? "h-9 w-9" : "h-6 w-6";
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center ${bola}`}>
      <span
        className={`${cor} ${bola} grid place-items-center rounded-full text-white group-hover/botao:animate-[bandeira_1.5s_ease-in-out_infinite] group-focus-visible/botao:animate-[bandeira_1.5s_ease-in-out_infinite] group-disabled/botao:animate-none motion-reduce:animate-none`}
      >
        <svg
          viewBox="0 0 24 24"
          width={grande ? 18 : 14}
          height={grande ? 18 : 14}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="-rotate-50 transition-transform duration-300 group-hover/botao:rotate-45 group-focus-visible/botao:rotate-45 group-disabled/botao:-rotate-50 motion-reduce:transition-none"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </span>
  );
}

// Mega menu, à largura do cabeçalho: à esquerda o título e a descrição; depois as categorias e o que há de recente.
// Ligações simples (<a>): é com a mudança do «#» que a página de destino escolhe o que mostrar.
function PainelDoMenu({ titulo, descricao, categorias, lista, videos }: Mega) {
  const cabecalho = "titulo border-b border-white/15 pb-2 text-base text-[#fcd116]";
  return (
    // A abrir e a fechar há uma pequena espera: o rato pode passar entre dois menus, a caminho do painel, sem o perder.
    <div className="invisible absolute inset-x-0 top-full z-20 border-y border-white/15 bg-black/80 text-left backdrop-blur-md transition-[visibility] delay-200 duration-0 group-focus-within:visible group-focus-within:delay-0 group-hover:visible group-hover:delay-150">
      <div className="mx-auto grid max-w-7xl grid-cols-[1.4fr_10rem_1.4fr] gap-8 px-6 py-8">
        <div>
          <p className="titulo text-3xl lg:text-4xl">{titulo}</p>
          <p className="mt-3 text-nota text-neutral-400">{descricao}</p>
        </div>
        <div className="min-w-0">
          <p className={cabecalho}>Categorias</p>
          <ul className="mt-2 text-nota">
            {categorias.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block truncate px-2 py-1.5 hover:text-[#fcd116]">
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {videos ? (
          <VideosAPassar videos={videos} />
        ) : (
          <div className="min-w-0">
            <p className={cabecalho}>Últimas músicas</p>
            <ListaASubir ligacoes={lista} />
          </div>
        )}
      </div>
    </div>
  );
}

// base: vazio na página inicial; "/" nas outras, para o logotipo voltar à inicial. fundoAderir: fundo do «Quero aderir» no topo.
export function Cabecalho({ base = "", fundoAderir = "" }: { base?: string; fundoAderir?: string }) {
  return (
    <Topo>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-6 py-6">
        {/* As margens negativas deixam o logotipo crescer sem mexer na altura do cabeçalho. */}
        <a href={`${base}#inicio`} className="-my-3 shrink-0">
          <Image src="/logo-ammo-sem-fundo.png" alt="AMMO – Associação dos Músicos Moçambicanos" width={58} height={56} loading="eager" className="h-14 w-auto" />
        </a>
        <nav aria-label="Principal" className="hidden gap-x-4 text-[length:min(var(--text-base)-1px,1.0625rem)] md:flex lg:gap-x-6">
          {MENU.map((item) =>
            item.mega ? (
              // Abre com o rato, com o teclado e com o toque (o botão fica com o foco).
              // O grupo estica até ao painel e até meio do intervalo para cada lado, sem mudar nada à vista:
              // assim o rato não perde o menu no caminho.
              <div key={item.href} className="group -mx-2 -my-8 px-2 py-8 lg:-mx-3 lg:px-3">
                <button type="button" aria-haspopup="true" className="cursor-pointer hover:text-[#fcd116] group-focus-within:text-[#fcd116] group-hover:text-[#fcd116]">
                  {item.texto}
                </button>
                <PainelDoMenu {...item.mega} />
              </div>
            ) : item.sub ? (
              // Submenu simples: uma lista por baixo do botão, no mesmo estilo do painel.
              <div key={item.href} className="group relative -mx-2 -my-8 px-2 py-8 lg:-mx-3 lg:px-3">
                <button type="button" aria-haspopup="true" className="cursor-pointer hover:text-[#fcd116] group-focus-within:text-[#fcd116] group-hover:text-[#fcd116]">
                  {item.texto}
                </button>
                <ul className="invisible absolute left-0 top-[calc(100%-2rem)] z-20 min-w-40 border border-white/15 bg-black/80 py-2 text-nota backdrop-blur-md transition-[visibility] delay-200 duration-0 group-focus-within:visible group-focus-within:delay-0 group-hover:visible group-hover:delay-150">
                  {item.sub.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block px-4 py-1.5 hover:text-[#fcd116]">
                        {s.texto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="hover:text-[#fcd116]">
                {item.texto}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/entrar" className={`${BOTAO} text-[15px]! ${base ? "bg-white text-black" : "bg-white text-black md:bg-transparent md:text-white md:group-data-[rolou]/topo:bg-white md:group-data-[rolou]/topo:text-black"} ${fundoAderir}`}>
            Fazer login
            <Seta />
          </Link>
          <MenuMovel>
            {MENU.map((item) =>
              item.mega || item.sub ? (
                // Fechado: quem usa o menu abre o que quer ver.
                <details key={item.href} className="group/sub">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-3 [&::-webkit-details-marker]:hidden">
                    {item.texto}
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-open/sub:rotate-180">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  {(item.mega?.categorias ?? item.sub ?? []).map((c) => (
                    <a key={c.href} href={c.href} className="block py-2.5 pl-11 pr-6 text-neutral-300 hover:text-[#fcd116]">
                      {c.texto}
                    </a>
                  ))}
                </details>
              ) : (
                <Link key={item.href} href={item.href} className="block px-6 py-3 hover:text-[#fcd116]">
                  {item.texto}
                </Link>
              ),
            )}
          </MenuMovel>
        </div>
      </div>
    </Topo>
  );
}

export function Rodape() {
  return (
    <footer className="px-6 py-12 text-nota text-neutral-400">
      <div className="mx-auto flex max-w-miolo flex-col justify-between gap-6 md:flex-row">
        <p>© 2026 Associação dos Músicos Moçambicanos</p>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6">
          {MENU.filter((item) => !item.sub).map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.texto}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

// Página de um item do menu que ainda não tem conteúdo.
export function EmPreparacao({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <>
      <Cabecalho base="/" />
      <CabecalhoDePerfil titulo={titulo} subtitulo={subtitulo} />
      <div className="bg-[#181818]">
        <main className="mx-auto min-h-[60vh] w-full max-w-7xl px-6 pb-16 pt-[22px]">
          <Antetitulo>Em preparação</Antetitulo>
          <p className="mt-4 text-neutral-300">Esta página ainda está a ser preparada.</p>
        </main>
      </div>
      <Rodape />
    </>
  );
}
