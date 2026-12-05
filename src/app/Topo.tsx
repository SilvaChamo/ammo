"use client";

import { ReactNode, useSyncExternalStore } from "react";
import "./pausar";

const aoRolar = (avisar: () => void) => {
  addEventListener("scroll", avisar, { passive: true });
  return () => removeEventListener("scroll", avisar);
};

// Barra do topo: transparente, sobe com a página; passados 70px volta a descer, preta e presa ao topo.
export default function Topo({ children }: { children: ReactNode }) {
  const rolou = useSyncExternalStore(aoRolar, () => scrollY > 70, () => false);
  return <header
    // Depois de escolher uma ligação, o foco sai: senão o mega menu ficava preso aberto por cima da página.
    onClick={(e) => (e.target as Element).closest("a") && (document.activeElement as HTMLElement | null)?.blur()}
    data-rolou={rolou || undefined} className={`group/topo z-10 border-b ${rolou ? "sticky top-0 animate-[descer_0.4s_ease-out] border-white/10 bg-black motion-reduce:animate-none" : "relative border-transparent"}`}>{children}</header>;
}
