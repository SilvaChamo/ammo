import type { Metadata } from "next";
import { Cabecalho, Rodape } from "../Moldura";
import Formulario from "./Formulario";

export const metadata: Metadata = { title: "Inscrição | AMMO" };

export default function Inscricao() {
  return (
    <>
      <Cabecalho base="/" />
      <main className="mx-auto w-full max-w-2xl px-6 py-12">
        <h1 className="text-3xl">Formulário de inscrição</h1>
        <p className="mt-3 text-neutral-300">Preencha os seus dados para aderir à AMMO.</p>
        <Formulario />
      </main>
      <Rodape base="/" />
    </>
  );
}
