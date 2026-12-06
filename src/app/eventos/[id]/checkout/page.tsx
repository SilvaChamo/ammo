import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import CabecalhoDePerfil from "../../../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../../../Moldura";
import { obterEventos } from "../../obter";
import Checkout from "./Checkout";

export async function generateStaticParams() {
  return (await obterEventos()).filter((e) => e.precos.length > 0).map(({ id }) => ({ id }));
}

export const metadata: Metadata = { title: "Comprar bilhetes | AMMO" };

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoCheckout({ params }: PageProps<"/eventos/[id]/checkout">) {
  return (
    <>
      <Cabecalho base="/" />
      <Suspense fallback={<main className="min-h-screen" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/eventos/[id]/checkout">, "params">) {
  const { id } = await params;
  const evento = (await obterEventos()).find((e) => e.id === id);
  if (!evento || evento.precos.length === 0) notFound();

  return (
    <>
      <CabecalhoDePerfil titulo="Comprar bilhetes" subtitulo={evento.titulo} />
      <Checkout evento={evento} />
    </>
  );
}
