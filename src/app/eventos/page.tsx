import type { Metadata } from "next";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import Agenda from "./Agenda";
import { obterEventos } from "./obter";

export const metadata: Metadata = { title: "Eventos e bilheteira | AMMO" };

export default async function Eventos() {
  const eventos = await obterEventos();

  return (
    <>
      <Cabecalho base="/" />
      <main>
        <CabecalhoDePerfil titulo="Eventos e bilheteira" subtitulo="Ver os eventos de música" />
        <Agenda eventos={eventos} />
      </main>
      <Rodape />
    </>
  );
}
