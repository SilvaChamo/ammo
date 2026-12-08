import Link from "next/link";
import Aparecer from "./Aparecer";
import BannerVideo from "./BannerVideo";
import Destaques from "./Destaques";
import { FUNCIONALIDADES } from "./funcionalidades";
import { BOTAO, Cabecalho, Rodape, Seta } from "./Moldura";
import { CARTAO, SecoesDaHome, TITULO_CARTAO, Vidro } from "./SecoesDaHome";

export default function Home() {
  return (
    <>
      <Cabecalho />

      <main id="inicio">
        {/* O vídeo do fundo passa por trás do destaque e dos quatro cartões. */}
        <BannerVideo
          abaixo={
            <div className="relative bg-black/50">
              <nav aria-label="Atalhos" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-[22px] gap-y-2 px-6 py-[clamp(0.75rem,3.5svh,2.5rem)] sm:gap-y-3 lg:grid-cols-4">
                {FUNCIONALIDADES.map((f) => (
                  <Link
                    key={f.id}
                    href={`/servicos/${f.id}`}
                    className={CARTAO}
                  >
                    <Vidro f={f} linhaFixa />
                    <span className={TITULO_CARTAO}>{f.atalho}</span>
                    <span className="mt-1 grid flex-1 sm:mt-2">
                      <span className="leading-snug transition duration-300 [grid-area:1/1] max-sm:[@media(max-height:799px)]:line-clamp-2 group-hover:-translate-y-3 group-hover:opacity-0 group-focus-visible:-translate-y-3 group-focus-visible:opacity-0 motion-reduce:transition-none">
                        {f.texto}
                      </span>
                      {/* Entra de baixo para cima, no lugar da descrição. */}
                      <span className="group/botao mt-[21px] flex h-8 translate-y-16 sm:mt-[17px] items-center gap-3 self-start justify-self-start rounded-full bg-white pl-4 pr-1 text-[13px] font-bold text-neutral-900 opacity-0 shadow-lg shadow-black/30 transition duration-300 ease-out [grid-area:1/1] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                        Adira a este serviço
                        <Seta cor={f.cor} />
                      </span>
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          }
        >
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-14 pt-[clamp(1rem,4svh,6rem)] [@media(max-height:700px)]:pt-2">
            <div>
              <Destaques>
                <a href="#funcionalidades" className={`${BOTAO} mt-[clamp(0.5rem,2svh,1.5rem)] bg-[#fcd116] text-black`}>
                  Ver o que vai poder fazer
                  <Seta />
                </a>
              </Destaques>
            </div>
          </div>
        </BannerVideo>

        <SecoesDaHome />
      </main>

      <Rodape />
      <Aparecer />
    </>
  );
}
