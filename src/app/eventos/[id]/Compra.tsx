"use client";

// O que se pode fazer para ter bilhete, conforme quem o vende. A compra própria da AMMO é uma página de checkout.
import Link from "next/link";
import { BOTAO_MEDIO } from "../../Janelas";
import type { Evento } from "../dados";
import { passou, useHoje } from "../hoje";

const AMARELO = "border-[#fcd116]! bg-[#fcd116] text-black";

export default function Compra({ evento }: { evento: Evento }) {
  const hoje = useHoje();
  const { venda } = evento;

  if (passou(evento, hoje)) return <p className="text-nota font-bold">Este evento já se realizou.</p>;
  if (evento.precos.length > 0)
    return (
      <>
        <Link href={`/eventos/${evento.id}/checkout`} className={`${BOTAO_MEDIO} ${AMARELO} w-full`}>
          Comprar bilhete
        </Link>
        <p className="mt-2 text-xs text-neutral-400">{evento.exemplo ? "Evento de exemplo: a compra é só uma demonstração." : "Demonstração do sistema de bilhetes da AMMO: não cobra nada e o bilhete não é válido."}</p>
        {venda.tipo === "externa" && (
          <a href={venda.endereco} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs underline hover:text-[#fcd116]">
            Comprar a sério no vendedor oficial ({venda.nome})
          </a>
        )}
      </>
    );
  if (venda.tipo === "local") return <p className="text-nota">{venda.texto}</p>;
  if (venda.tipo === "externa")
    return (
      <>
        <a href={venda.endereco} target="_blank" rel="noopener noreferrer" className={`${BOTAO_MEDIO} ${AMARELO} w-full`}>
          Comprar bilhete
        </a>
        <p className="mt-2 text-xs text-neutral-400">A compra é feita em {venda.nome}, o vendedor oficial deste evento.</p>
      </>
    );
  return <p className="text-nota">A venda de bilhetes ainda não foi anunciada.</p>;
}
