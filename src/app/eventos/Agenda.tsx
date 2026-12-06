"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAncora } from "../ancora";
import BarraDeSeparadores, { CAMPO_DA_BARRA, simples } from "../BarraDeSeparadores";
import { BOTAO_MEDIO } from "../Janelas";
import { Evento, SECCOES } from "./dados";
import Bilhete from "./Bilhete";
import { anoDe, desde, diaDe, entrada, mesCurtoDe, mesEAnoDe, quando } from "./formatos";
import { passou, useHoje } from "./hoje";
import { useMeusBilhetes } from "./meus-bilhetes";

const SEPARADORES = ["Todos", "Bilheteira", "Meus bilhetes"] as const;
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
      <Link href={`/eventos/${e.id}`} className="group @container flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-black hover:border-white/50">
        <span className="relative block">
          <Image src={e.imagem} alt="" width={640} height={360} unoptimized className="aspect-video w-full object-cover" />
          <span className="titulo absolute left-[3cqi] top-[3cqi] bg-black/85 px-[4cqi] py-[2cqi] text-center leading-tight">
            <span className="block text-[clamp(1.5rem,9cqi,2.25rem)] font-black text-[#fcd116] [-webkit-text-stroke:0.04em_currentColor]">{diaDe(e.data)}</span>
            <span className="block text-[clamp(0.75rem,4cqi,1rem)]">
              <span className="font-black uppercase [-webkit-text-stroke:0.04em_currentColor]">{mesCurtoDe(e.data)}</span> <span className="font-normal text-neutral-300">{anoDe(e.data)}</span>
            </span>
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
        </span>
        {/* Rodapé: preço e botão, separados do resto por uma linha e com um fundo ligeiramente diferente. */}
        <span className="flex items-center justify-between gap-3 border-t border-white/15 bg-white/5 px-4 py-3">
          <span className="flex items-baseline gap-2">
            <span className="text-nota text-neutral-300">Entrada</span>
            <span className="text-xl font-black">{entrada(e)}</span>
          </span>
          <span className={`${BOTAO_MEDIO} ${AMARELO}`}>{botaoDe(e)}</span>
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
      {meses.map((mes) => (
        <section key={mes} className="mt-10 first:mt-0">
          <h2 className="text-2xl">{mes}</h2>
          <ul className="mt-4 border-b border-white/15">
            {eventos
              .filter((e) => mesEAnoDe(e.data) === mes)
              .map((e) => (
                <li key={e.id} className="border-t border-white/15 odd:bg-white/10">
                  <Link href={e.precos.length > 0 ? `/eventos/${e.id}/checkout` : `/eventos/${e.id}`} className="group grid items-center gap-x-8 gap-y-3 p-4 -outline-offset-2 hover:bg-white/10 md:grid-cols-[7rem_1fr_10rem_10rem]">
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
  const [tipo, setTipo] = useState("");
  const hoje = useHoje();
  const meus = useMeusBilhetes();

  // «#bilheteira», «#teatro»…: o endereço pode escolher o separador.
  const ancora = useAncora();
  const [vista, setVista] = useState("");
  if (ancora !== vista) {
    setVista(ancora);
    const pedido = SEPARADORES.find((s) => slug(s) === ancora);
    const seccao = SECCOES.find((s) => slug(s) === ancora);
    if (pedido) setTab(pedido);
    else if (seccao) {
      setTipo(seccao);
      setTab("Todos");
    }
  }

  const lista = eventos.filter(
    (e) =>
      !passou(e, hoje) &&
      (!tipo || e.seccao === tipo) &&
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
        <div className="mb-1 flex w-full flex-wrap gap-2 lg:mb-0 lg:ml-auto lg:w-auto lg:flex-nowrap">
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Procurar evento ou local" aria-label="Procurar evento ou local" className={`${CAMPO_DA_BARRA} w-full min-w-0 lg:w-72`} />
          <select value={tipo} onChange={(e) => setTipo(e.target.value)} aria-label="Tipo de evento" className={`${CAMPO_DA_BARRA} seletor min-w-0 flex-1 lg:flex-none`}>
            <option value="">Todos os tipos</option>
            {SECCOES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select value={provincia} onChange={(e) => setProvincia(e.target.value)} aria-label="Província" className={`${CAMPO_DA_BARRA} seletor min-w-0 flex-1 lg:flex-none`}>
            <option value="">Todas as províncias</option>
            {[...new Set(eventos.map((e) => e.provincia))].sort().map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      </BarraDeSeparadores>
      <div className="min-h-[40vh] bg-[#181818] px-6 pb-20 pt-[22px]">
        <div className="mx-auto max-w-miolo">
          {tab === "Meus bilhetes" ? (
            meus.length > 0 ? (
              <>
                <p className="mb-6 text-nota text-neutral-300">Os bilhetes que comprou, guardados neste navegador.</p>
                <ul className="grid gap-[22px] md:grid-cols-2">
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
            <ul className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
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
