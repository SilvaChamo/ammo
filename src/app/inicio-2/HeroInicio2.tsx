"use client";

import { ReactNode, useState } from "react";
import BannerVideo from "../BannerVideo";
import Destaques, { Pontos } from "../Destaques";
import SegundaSecao from "./SegundaSecao";

// Na linha do «Quero aderir»: o som e a pílula do vídeo (barra de progresso e pontos dos destaques) e o botão de pausa ao lado.
// Os títulos ficam na faixa abaixo.
export default function HeroInicio2({ cta }: { cta: ReactNode }) {
  const [actual, setActual] = useState(0);
  return (
    <BannerVideo abaixo={null} pausaEmPilula secaoDepois={(nome) => <SegundaSecao nome={nome} />}>
      {(botaoSom, _musica, _nome, botaoPausa) => (
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-14 pt-[clamp(1rem,4svh,6rem)] [@media(max-height:700px)]:pt-2">
          <div>
            <Destaques actual={actual} aoMudar={setActual} semPontos descricaoTresLinhas>
              <div className="mt-[clamp(0.5rem,2svh,1.5rem)] flex items-center gap-4">
                {cta}
                <div className="flex items-center gap-2">
                  {botaoSom}
                  <div className="flex">
                    <Pontos actual={actual} aoMudar={setActual} />
                  </div>
                  {botaoPausa}
                </div>
              </div>
            </Destaques>
          </div>
        </div>
      )}
    </BannerVideo>
  );
}
