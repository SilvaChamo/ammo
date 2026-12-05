import type { Metadata } from "next";
import { Cabecalho, Rodape } from "../Moldura";
import SistemaDeAudio from "./Audio";

export const metadata: Metadata = { title: "Sons de Moçambique | AMMO" };

export default function SonsDeMocambique() {
  return (
    <>
      <Cabecalho base="/" />
      <main>
        <SistemaDeAudio />
      </main>
      <Rodape />
    </>
  );
}
