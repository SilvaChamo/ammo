import type { Metadata } from "next";
import Aparecer from "../Aparecer";
import { BOTAO, Cabecalho, Rodape, Seta } from "../Moldura";
import { SecoesDaHome } from "../SecoesDaHome";
import HeroInicio2 from "./HeroInicio2";

export const metadata: Metadata = { title: "Início 2 | AMMO" };

export default function InicioDois() {
  return (
    <>
      <Cabecalho base="/" />
      <main>
        <HeroInicio2
          cta={
            <a href="#formulario" className={`${BOTAO} bg-[#fcd116] text-black`}>
              Quero aderir
              <Seta />
            </a>
          }
        />
        <SecoesDaHome semGanhos />
      </main>
      <Rodape />
      <Aparecer />
    </>
  );
}
