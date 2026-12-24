import type { ReactNode } from "react";
import Link from "next/link";
import { FUNCIONALIDADES } from "../funcionalidades";
import { Seta } from "../Moldura";
import { CARTAO, Vidro } from "../SecoesDaHome";
import FormularioRapido from "./FormularioRapido";

// Segunda secção: a faixa de largura total com as setas das notícias e o título da música; à esquerda os 4 cartões; à direita o formulário.
export default function SegundaSecao({ nome }: { nome: ReactNode }) {
  return (
    <div className="relative z-[1] overflow-x-clip">
      <div className="ml-[calc(50%-50vw)] w-screen bg-neutral-900/90 shadow-[0_1px_1px_rgb(255_255_255/0.2)]">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3 [&_p]:text-[17px]">
          {/* As setas das notícias entram aqui (CarrosselDeNoticias). */}
          <span id="setas-da-faixa" className="flex items-center gap-[9px]" />
          {nome}
        </div>
      </div>
    <div className="mx-auto max-w-7xl">
    <section className="grid gap-5 p-5 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-5 pb-[85px] pt-5">
        <div className="grid grid-cols-2 gap-5">
          {FUNCIONALIDADES.map((f) => (
            <Link key={f.id} href={`/servicos/${f.id}`} className={CARTAO}>
              <Vidro f={f} linhaFixa descerLinha fundo="bg-neutral-900" />
              <span className="titulo text-[23px] leading-tight transition duration-300 group-hover:translate-y-14 group-focus-visible:translate-y-14 motion-reduce:transition-none">
                {f.atalho}
              </span>
              <span className="mt-1 grid flex-1 sm:mt-2">
                <span className="text-[14px] leading-snug transition duration-300 [grid-area:1/1] max-sm:[@media(max-height:799px)]:line-clamp-2 group-hover:-translate-y-3 group-hover:opacity-0 group-focus-visible:-translate-y-3 group-focus-visible:opacity-0 motion-reduce:transition-none">
                  {f.texto}
                </span>
                <span className="group/botao absolute inset-x-0 mx-auto top-4 flex w-max h-8 items-center gap-3 rounded-full bg-[#fcd116] pl-6 pr-1 text-[13px] font-bold text-black opacity-0 shadow-lg shadow-black/30 transition duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                  Adira a este serviço
                  <Seta />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div id="formulario" className="min-w-0 scroll-mt-28 lg:-mt-[253px] lg:-mb-[45px]">
        <FormularioRapido />
      </div>
    </section>
    </div>
    </div>
  );
}
