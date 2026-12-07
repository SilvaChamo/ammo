"use client";

import { useRef, useState } from "react";
import Abas, { type Aba } from "./Abas";
import { BOTAO, Seta } from "../Moldura";
import { FormularioDeAdicionarMusica } from "./Formularios";
import { Traco } from "./Icones";

// O título da página segue o separador ativo (Álbuns, EP, Singles, Duetos).
// «adicionarMusica» põe o botão à direita, centrado com o título e a descrição; abre o formulário num popup.
export default function SecaoDeMusicas({ abas, classeDaDescricao, rotulo, adicionarMusica = false }: { abas: Aba[]; classeDaDescricao: string; rotulo: string; adicionarMusica?: boolean }) {
  const [titulo, setTitulo] = useState(abas[0].titulo);
  const caixa = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="min-w-0">
          <h1 className="text-[30px] font-black leading-tight md:text-[48px]">{titulo}</h1>
          <p className={classeDaDescricao}>Gerir as músicas, as formações e o perfil.</p>
        </div>
        {adicionarMusica && (
          <>
            <button type="button" aria-haspopup="dialog" onClick={() => caixa.current?.showModal()} className={`${BOTAO} shrink-0 cursor-pointer bg-[#fcd116] pl-3 text-black`}>
              <Traco nome="mais" tamanho={14} />
              Adicionar música
              <Seta />
            </button>
            <dialog ref={caixa} aria-labelledby="titulo-adicionar-musica" className="m-auto w-[min(92vw,720px)] max-w-none rounded-lg border border-white/15 bg-black p-0 text-white backdrop:bg-black/80">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 p-3 lg:p-4">
                <h2 id="titulo-adicionar-musica" className="min-w-0 text-[22px] font-semibold">Adicionar música</h2>
                <button type="button" onClick={() => caixa.current?.close()} aria-label="Fechar" title="Fechar" className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <FormularioDeAdicionarMusica />
            </dialog>
          </>
        )}
      </div>
      <div className="mt-6 grid gap-4">
        <section aria-label={rotulo} className="-mb-6 grid min-h-[calc(100dvh-14rem)] overflow-hidden">
          <Abas abas={abas} classe="grid-rows-[auto_1fr]" aoMudar={setTitulo} />
        </section>
      </div>
    </>
  );
}
