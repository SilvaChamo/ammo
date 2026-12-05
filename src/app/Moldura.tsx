import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

// base: vazio na página inicial; "/" nas outras páginas, para os atalhos voltarem à inicial.
const MENU = [
  { href: "#funcionalidades", texto: "Funcionalidades" },
  { href: "#artistas", texto: "Artistas" },
  { href: "#novidades", texto: "Novidades" },
];

const FORMATO = "group/botao inline-flex items-center justify-center rounded-full font-bold transition-opacity hover:opacity-85";
export const BOTAO = `${FORMATO} h-8 gap-3 pl-4 pr-1 text-[13px]`;
export const BOTAO_GRANDE = `${FORMATO} h-12 gap-4 pl-6 pr-1.5 text-base`;

// Antetítulo: centrado leva um traço de cada lado; à esquerda, só antes.
export function Antetitulo({ centrado = false, className = "", children }: { centrado?: boolean; className?: string; children: ReactNode }) {
  const traco = <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-current" />;
  return (
    <p className={`flex items-center gap-3 text-[13px] font-bold uppercase tracking-widest text-[#fcd116] ${centrado ? "justify-center" : ""} ${className}`}>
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

export function Cabecalho({ base = "" }: { base?: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-black">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        {/* As margens negativas deixam o logotipo crescer sem mexer na altura do cabeçalho. */}
        <a href={`${base}#inicio`} className="-my-3 shrink-0">
          <Image src="/logo-ammo.png" alt="AMMO – Associação dos Músicos Moçambicanos" width={56} height={56} loading="eager" className="h-14 w-14 rounded-full bg-[#355734] p-0.5" />
        </a>
        <nav aria-label="Principal" className="order-3 flex w-full gap-6 text-[13px] font-bold sm:order-none sm:w-auto">
          {MENU.map((item) => (
            <a key={item.href} href={base + item.href} className="hover:text-[#fcd116]">
              {item.texto}
            </a>
          ))}
        </nav>
        <Link href="/inscricao" className={`${BOTAO} bg-white text-black`}>
          Quero aderir
          <Seta />
        </Link>
      </div>
    </header>
  );
}

export function Rodape({ base = "" }: { base?: string }) {
  return (
    <footer className="px-6 py-12 text-[13px] text-neutral-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
        <p>© 2026 Associação dos Músicos Moçambicanos</p>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6">
          {MENU.map((item) => (
            <a key={item.href} href={base + item.href} className="hover:text-white">
              {item.texto}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
