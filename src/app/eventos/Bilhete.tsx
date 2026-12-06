"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { BilheteGuardado } from "./meus-bilhetes";

// O código QR é gerado no navegador a partir do código do bilhete.
function Qr({ texto }: { texto: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let vivo = true;
    import("qrcode").then(({ toDataURL }) => toDataURL(texto, { margin: 1, width: 224 })).then((url) => vivo && setSrc(url));
    return () => {
      vivo = false;
    };
  }, [texto]);
  return src ? <Image src={src} alt={`Código QR do bilhete ${texto}`} width={112} height={112} unoptimized className="h-28 w-28 shrink-0 rounded bg-white" /> : <span className="h-28 w-28 shrink-0 rounded bg-white/10" />;
}

export default function Bilhete({ b }: { b: BilheteGuardado }) {
  return (
    <li className="flex gap-4 rounded-lg border border-dashed border-white/40 bg-[#181818] p-4">
      <Qr texto={b.codigo} />
      <div className="min-w-0 text-[13px]">
        <p className="font-bold text-[#fcd116]">Demonstração — bilhete não válido</p>
        <p className="mt-1 text-base font-bold">{b.titulo}</p>
        <p className="text-neutral-300">
          {b.quando} · {b.hora}
        </p>
        <p className="text-neutral-300">{b.local}</p>
        <p className="mt-1 text-neutral-300">
          {b.tipo} · {b.nome}
        </p>
        <p className="mt-1 font-mono text-base font-bold tracking-widest">{b.codigo}</p>
      </div>
    </li>
  );
}
