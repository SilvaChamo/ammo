import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import { BANDAS } from "./dados";
import ListaDeBandas from "./ListaDeBandas";

export const metadata: Metadata = { title: "Bandas | AMMO" };

export default async function Bandas() {
  "use cache";
  cacheLife("semana");
  cacheTag("bandas");

  return (
    <>
      <Cabecalho base="/" />
      <main>
        <CabecalhoDePerfil titulo="Bandas moçambicanas" subtitulo="Conhecer as bandas moçambicanas" />
        <ListaDeBandas bandas={BANDAS} />
      </main>
      <Rodape />
    </>
  );
}
