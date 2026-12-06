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
        <div className="px-6 py-16">
          <Cartoes />
        </div>
      </main>
      <Rodape />
    </>
  );
}
