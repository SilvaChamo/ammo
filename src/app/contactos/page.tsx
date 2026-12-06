import type { Metadata } from "next";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import Cartoes from "./Cartoes";

export const metadata: Metadata = { title: "Contactos | AMMO" };

export default function Contactos() {
  return (
    <>
      <Cabecalho base="/" />
      <main>
        <CabecalhoDePerfil titulo="Contactos" subtitulo="Falar com a associação" />
        <div className="bg-[#181818] px-6 pb-16 pt-[22px]">
          <Cartoes />
        </div>
      </main>
      <Rodape />
    </>
  );
}
