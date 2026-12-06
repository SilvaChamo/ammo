"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAncora } from "../ancora";
import BarraDeSeparadores, { CAMPO_DA_BARRA, simples } from "../BarraDeSeparadores";
import { BOTAO_MEDIO } from "../Janelas";
import { Evento, SECCOES } from "./dados";
import Bilhete from "./Bilhete";
import { desde, diaDe, mesEAnoDe, quando } from "./formatos";
import { passou, useHoje } from "./hoje";
import { useMeusBilhetes } from "./meus-bilhetes";

const SEPARADORES = ["Todos", ...SECCOES, "Bilheteira", "Meus bilhetes"] as const;
const slug = (s: string) => simples(s).replace(/\s+/g, "-");
type Separador = (typeof SEPARADORES)[number];

const AMARELO = "border-[#fcd116]! bg-[#fcd116] text-black";
const botaoDe = (e: Evento) => (e.precos.length > 0 ? "Comprar bilhete" : "Ver detalhes");

function Selo({ e }: { e: Evento }) {
  return e.exemplo ? <span className="rounded bg-white px-2 py-0.5 text-xs font-bold text-black">Exemplo</span> : null;
}

function Cartao({ e }: { e: Evento }) {
  return (
    <li>
      <Link href={`/eventos/${e.id}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-[#181818] hover:border-white/50">
        <span className="relative block">
          <Image src={e.imagem} alt="" width={640} height={360} unoptimized className="aspect-video w-full object-cover" />
          <span className="titulo absolute left-3 top-3 bg-black/85 px-3 py-1 text-center leading-tight">
            <span className="block text-2xl text-[#fcd116]">{diaDe(e.data)}</span>
            <span className="block text-xs">{mesEAnoDe(e.data)}</span>
          </span>
        </span>
        <span className="flex flex-1 flex-col p-4">
          <span className="flex items-center gap-2 text-xs font-bold text-[#fcd116]">
            {e.seccao}
            <Selo e={e} />
          </span>
          <h2 className="mt-2 text-lg group-hover:text-[#fcd116]">{e.titulo}</h2>
          <span className="mt-2 block flex-1 text-xs text-neutral-300">
            {e.local}, {e.cidade}
          </span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <span className="text-nota font-bold">{desde(e)}</span>
            <span className={`${BOTAO_MEDIO} ${AMARELO}`}>{botaoDe(e)}</span>
          </span>
        </span>
      </Link>
    </li>
  );
}

// A bilheteira: o que aí vem, por mês, com a data em grande e o botão de compra.
function Bilheteira({ eventos }: { eventos: Evento[] }) {
  const meses = [...new Set(eventos.map((e) => mesEAnoDe(e.data)))];
  return (
    <>
      <p className="text-nota text-neutral-300">Os próximos eventos por data. Escolha um para ver os preços e tratar dos bilhetes.</p>
      {meses.map((mes) => (
        <section key={mes} className="mt-10">
          <h2 className="text-2xl">{mes}</h2>
          <ul className="mt-4 border-b border-white/15">
            {eventos
              .filter((e) => mesEAnoDe(e.data) === mes)
              .map((e) => (
                <li key={e.id} className="border-t border-white/15 odd:bg-white/10">
                  <Link href={`/eventos/${e.id}`} className="group grid items-center gap-x-8 gap-y-3 p-4 -outline-offset-2 hover:bg-white/10 md:grid-cols-[7rem_1fr_10rem_10rem]">
                    <span className="titulo text-5xl leading-none text-[#fcd116]">{diaDe(e.data)}</span>
                    <span>
                      <span className="flex items-center gap-2 text-xs font-bold text-neutral-400">
                        {e.seccao}
                        <Selo e={e} />
                      </span>
                      <h3 className="mt-1 text-lg font-bold group-hover:text-[#fcd116]">{e.titulo}</h3>
                      <span className="mt-1 block text-xs text-neutral-300">
                        {quando(e)} · {e.local}, {e.cidade}
                      </span>
                    </span>
                    <span className="text-nota font-bold">{desde(e)}</span>
                    <span className={`${BOTAO_MEDIO} ${AMARELO} w-full`}>{botaoDe(e)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export default function Agenda({ eventos }: { eventos: Evento[] }) {
  const [tab, setTab] = useState<Separador>("Todos");
  const [busca, setBusca] = useState("");
  const [provincia, setProvincia] = useState("");
  const hoje = useHoje();
  const meus = useMeusBilhetes();

  // «#bilheteira», «#teatro»…: o endereço pode escolher o separador.
  const ancora = useAncora();
  const [vista, setVista] = useState("");
  if (ancora !== vista) {
    setVista(ancora);
    const pedido = SEPARADORES.find((s) => slug(s) === ancora);
    if (pedido) setTab(pedido);
  }

  const lista = eventos.filter(
    (e) =>
      !passou(e, hoje) &&
      (tab === "Todos" || tab === "Bilheteira" || tab === "Meus bilhetes" || e.seccao === tab) &&
      (!provincia || e.provincia === provincia) &&
      simples(`${e.titulo} ${e.local} ${e.cidade} ${e.artistas.join(" ")}`).includes(simples(busca.trim())),
  );

  return (
    <>
      <BarraDeSeparadores
        nome="Secções dos eventos"
        separadores={SEPARADORES}
        activo={tab}
        escolher={(s) => {
          setTab(s);
          if (ancora) history.replaceState(null, "", location.pathname);
        }}
      >
        <div className="flex w-full gap-2 pb-1 lg:ml-auto lg:w-auto lg:pb-0">
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Procurar evento ou local" aria-label="Procurar evento ou local" className={`${CAMPO_DA_BARRA} min-w-0 flex-1 lg:w-60 lg:flex-none`} />
          <select value={provincia} onChange={(e) => setProvincia(e.target.value)} aria-label="Província" className={`${CAMPO_DA_BARRA} min-w-0`}>
            <option value="">Todas as províncias</option>
            {[...new Set(eventos.map((e) => e.provincia))].sort().map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      </BarraDeSeparadores>
      <div className="min-h-[40vh] px-6 pb-20 pt-8">
        <div className="mx-auto max-w-miolo">
          {tab === "Meus bilhetes" ? (
            meus.length > 0 ? (
              <>
                <p className="mb-6 text-nota text-neutral-300">Os bilhetes que comprou nesta demonstração. Ficam guardados só neste navegador e não são válidos.</p>
                <ul className="grid gap-4 md:grid-cols-2">
                  {meus.map((b) => (
                    <Bilhete key={b.codigo} b={b} />
                  ))}
                </ul>
              </>
            ) : (
              <p className="py-10 text-center text-neutral-400">Ainda não comprou bilhetes. Escolha um evento na bilheteira.</p>
            )
          ) : tab === "Bilheteira" ? (
            <Bilheteira eventos={lista} />
          ) : (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {lista.map((e) => (
                <Cartao key={e.id} e={e} />
              ))}
            </ul>
          )}
          {tab !== "Meus bilhetes" && lista.length === 0 && <p className="py-10 text-center text-neutral-400">Nenhum evento encontrado.</p>}
        </div>
      </div>
    </>
  );
}
