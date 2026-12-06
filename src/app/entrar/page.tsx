import type { Metadata } from "next";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import Entrar from "./Entrar";

export const metadata: Metadata = { title: "Entrar | AMMO" };

export default function PaginaDeEntrar() {
  return (
    <>
      <Cabecalho base="/" />
      <CabecalhoDePerfil titulo="Entrar" subtitulo="Aceda ao painel do artista." />
      <main className="mx-auto w-full max-w-7xl bg-[#181818] px-6 py-16">
        <Entrar />
      </main>
      <Rodape />
    </>
  );
}
