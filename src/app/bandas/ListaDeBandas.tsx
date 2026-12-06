"use client";

import Image from "next/image";
import { useState } from "react";
import BarraDeSeparadores, { CAMPO_DA_BARRA, simples } from "../BarraDeSeparadores";
import { Banda, CATEGORIAS } from "./dados";

const SEPARADORES = ["Todas", ...CATEGORIAS] as const;

export default function ListaDeBandas({ bandas }: { bandas: Banda[] }) {
  const [tab, setTab] = useState<(typeof SEPARADORES)[number]>("Todas");
  const [busca, setBusca] = useState("");
  const lista = bandas.filter((b) => (tab === "Todas" || b.categorias.includes(tab)) && simples(`${b.nome} ${b.origem ?? ""}`).includes(simples(busca.trim())));

  return (
    <>
      <BarraDeSeparadores nome="Tipos de bandas" separadores={SEPARADORES} activo={tab} escolher={setTab}>
        <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Procurar por banda ou cidade" aria-label="Procurar por banda ou cidade" className={`${CAMPO_DA_BARRA} mt-1 w-full lg:mt-0 lg:ml-auto lg:w-72`} />
      </BarraDeSeparadores>
      <div className="bg-[#181818] px-6 pb-20 pt-[22px]">
        <ul className="mx-auto grid max-w-miolo gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((b) => (
            <li key={b.nome} className="flex flex-col overflow-hidden rounded-lg border border-white/15 bg-black">
              <Image src={`https://i.ytimg.com/vi/${b.imagem}.jpg`} alt="" width={480} height={270} unoptimized className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-4">
                <h2 className="text-lg">{b.nome}</h2>
                {(b.origem || b.periodo) && <p className="mt-1 text-xs text-[#fcd116]">{[b.origem, b.periodo].filter(Boolean).join(" · ")}</p>}
                <p className="mt-3 flex-1 text-nota text-neutral-300">{b.descricao}</p>
                <p className="mt-3 text-xs text-neutral-400">{b.categorias.join(" · ")}</p>
                <a href={`https://www.youtube.com/watch?v=${b.imagem.split("/")[0]}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-8 w-fit items-center rounded border border-white/20 px-3 text-[13px] font-bold hover:border-white">
                  Ouvir no YouTube
                </a>
              </div>
            </li>
          ))}
        </ul>
        {lista.length === 0 && <p className="py-10 text-center text-neutral-400">Nenhuma banda encontrada.</p>}
      </div>
    </>
  );
}
