import type { Metadata } from "next";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import Formulario from "./Formulario";

export const metadata: Metadata = { title: "Inscrição | AMMO" };

export default function Inscricao() {
  return (
    <>
      <Cabecalho base="/" />
      <CabecalhoDePerfil titulo="Formulário de inscrição" subtitulo="Preencha os seus dados para aderir à AMMO." voltar={{ href: "/", texto: "Voltar ao início" }} />
      <div className="bg-[#181818]">
        <main className="mx-auto w-full max-w-2xl px-6 py-16">
          <Formulario />
        </main>
      </div>
      <Rodape />
    </>
  );
}
