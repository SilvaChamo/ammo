"use client";

import { useRef } from "react";
import { ORIGEM, usePausarAoSair } from "../../pausar";

export default function Leitor({ id, nome }: { id: string; nome: string }) {
  const leitor = useRef<HTMLIFrameElement>(null);
  usePausarAoSair(leitor);

  return (
    <iframe
      ref={leitor}
      className="aspect-video w-full rounded-lg bg-neutral-900"
      src={`${ORIGEM}/embed/${id}?autoplay=1&rel=0&enablejsapi=1`}
      title={nome}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}
