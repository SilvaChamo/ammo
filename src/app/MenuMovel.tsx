"use client";

import { ReactNode, useState } from "react";

// Telemóvel: o menu abre por um botão e fecha ao escolher um item, ao carregar outra vez ou com Esc.
// sempre: também no computador (página do vídeo, onde o menu fica todo neste botão).
export default function MenuMovel({ children, sempre = false }: { children: ReactNode; sempre?: boolean }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className={sempre ? "shrink-0" : "md:hidden"} onKeyDown={(e) => e.key === "Escape" && setAberto(false)}>
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls="menu-movel"
        aria-label={aberto ? "Fechar o menu" : "Abrir o menu"}
        className={`grid cursor-pointer place-items-center rounded-full border border-white/40 ${sempre ? "size-(--alt)" : "size-8"}`}
      >
        <svg viewBox="0 0 24 24" width={sempre ? 24 : 16} height={sempre ? 24 : 16} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d={aberto ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <nav id="menu-movel" aria-label="Principal" hidden={!aberto} onClick={(e) => (e.target as Element).closest("a") && setAberto(false)} className="absolute inset-x-0 top-full z-30 md:left-auto md:w-72 max-h-[calc(100svh-81px)] overflow-y-auto border-y border-white/10 bg-black py-2 text-[length:calc(var(--text-base)+1px)] [&>*:nth-child(odd)]:bg-white/5">
        {children}
      </nav>
    </div>
  );
}
