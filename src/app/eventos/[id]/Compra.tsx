"use client";

// A compra de bilhete é uma página de checkout da AMMO (demonstração), para todos os eventos com preço.
import Link from "next/link";
import { BOTAO_MEDIO } from "../../Janelas";
import type { Evento } from "../dados";
import { passou, useHoje } from "../hoje";

const AMARELO = "border-[#fcd116]! bg-[#fcd116] text-black";

export default function Compra({ evento }: { evento: Evento }) {
  const hoje = useHoje();

  if (passou(evento, hoje)) return <p className="text-nota font-bold">Este evento já se realizou.</p>;
  if (evento.precos.length === 0) return <p className="text-nota">A venda de bilhetes ainda não foi anunciada.</p>;
  return (
    <>
      <Link href={`/eventos/${evento.id}/checkout`} className={`${BOTAO_MEDIO} ${AMARELO} w-full`}>
        Comprar bilhete
      </Link>
    </>
  );
}
