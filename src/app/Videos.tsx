"use client";

import { useState } from "react";
import { VIDEOS } from "./lista-videos";
import Video from "./Video";

// Sem acentos nem maiúsculas, para "julia" encontrar "Júlia".
const simples = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function Videos() {
  const [busca, setBusca] = useState("");
  const procura = simples(busca.trim());
  const lista = VIDEOS.filter((v) => simples(`${v.titulo} ${v.artista}`).includes(procura));

  return (
    <>
      <input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Procurar por artista ou música"
        aria-label="Procurar por artista ou música"
        className="mx-auto mt-8 block h-10 w-full max-w-md rounded-full border border-white/20 bg-black px-5 text-[13px] placeholder:text-neutral-400"
      />
      <div tabIndex={0} role="region" aria-label="Lista de vídeos" className="mt-8 max-h-[80vh] overflow-y-auto pr-2">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((v) => (
            <Video key={v.id} {...v} />
          ))}
        </div>
        {lista.length === 0 && <p className="py-10 text-center text-neutral-400">Nenhum vídeo encontrado.</p>}
      </div>
    </>
  );
}
