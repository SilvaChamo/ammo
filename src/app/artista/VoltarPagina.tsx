"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

// Volta à página anterior do navegador; sem histórico, abre o início do painel.
export default function VoltarPagina({ className, children }: { className: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/artista?v=inicio"))}
      className={className}
    >
      {children}
    </button>
  );
}
