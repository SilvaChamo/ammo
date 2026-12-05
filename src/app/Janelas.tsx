"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Icone from "./Icone";

// Preço de exemplo de cada descarga, em meticais: muda-se só aqui.
export const PRECO_MT = 25;
const CARTEIRAS = ["M-Pesa", "e-Mola", "mKesh"];

export const BOTAO_MEDIO = "inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded border border-white/20 px-3 text-[13px] font-bold hover:border-white/60 disabled:cursor-not-allowed disabled:opacity-50";

export function Janela({ titulo, fechar, children }: { titulo: string; fechar: () => void; children: ReactNode }) {
  const janela = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    janela.current?.showModal();
  }, []);
  return (
    <dialog
      ref={janela}
      onClose={fechar}
      onClick={(e) => e.target === janela.current && janela.current.close()}
      aria-label={titulo}
      className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-lg border border-white/15 bg-[#181818] text-white backdrop:bg-black/70"
    >
      <div className="p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg">{titulo}</h2>
          <button type="button" onClick={() => janela.current?.close()} aria-label="Fechar" className={`${BOTAO_MEDIO} w-8 px-0!`}>
            <Icone nome="mais" className="h-4 w-4 rotate-45" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

// Descarga paga. Ainda não há ligação aos pagamentos: não se pede nenhum dado e não se descarrega nada.
export function Pagamento({ titulo, artista, fechar }: { titulo: string; artista: string; fechar: () => void }) {
  return (
    <Janela titulo="Descarregar a música" fechar={fechar}>
      <p className="mt-4 text-base font-bold">{titulo}</p>
      <p className="text-nota text-neutral-400">{artista}</p>
      <p className="mt-4 text-2xl font-extrabold text-[#fcd116]">{PRECO_MT} MT</p>
      <fieldset className="mt-4">
        <legend className="text-nota text-neutral-300">Pagar com</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {CARTEIRAS.map((c, i) => (
            <label key={c} className={`${BOTAO_MEDIO} has-checked:border-[#fcd116] has-checked:text-[#fcd116] has-focus-visible:outline`}>
              <input type="radio" name="carteira" defaultChecked={i === 0} className="sr-only" />
              {c}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="mt-4 rounded border border-[#fcd116]/50 p-3 text-nota">
        O pagamento ainda não está ligado. Por agora, a música não pode ser descarregada.
      </p>
      <button type="button" disabled className={`${BOTAO_MEDIO} mt-4 w-full bg-[#f50]`}>
        Pagar {PRECO_MT} MT
      </button>
    </Janela>
  );
}

export function BotaoPartilhar({ titulo, caminho }: { titulo: string; caminho: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAberto(true)} className={BOTAO_MEDIO}>
        <Icone nome="partilhar" className="h-4 w-4" />
        Partilhar
      </button>
      {aberto && <Partilhar titulo={titulo} caminho={caminho} fechar={() => setAberto(false)} />}
    </>
  );
}

export function Partilhar({ titulo, caminho, fechar }: { titulo: string; caminho: string; fechar: () => void }) {
  const [copiado, setCopiado] = useState(false);
  const endereco = new URL(caminho, location.origin).href;
  const [u, t] = [encodeURIComponent(endereco), encodeURIComponent(titulo)];
  const redes = {
    WhatsApp: `https://wa.me/?text=${t}%20${u}`,
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    X: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
  };
  return (
    <Janela titulo="Partilhar" fechar={fechar}>
      <p className="mt-3 text-nota text-neutral-300">{titulo}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {Object.entries(redes).map(([nome, href]) => (
          <a key={nome} href={href} target="_blank" rel="noopener noreferrer" className={BOTAO_MEDIO}>
            {nome}
          </a>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input readOnly value={endereco} aria-label="Ligação" onFocus={(e) => e.target.select()} className="h-8 min-w-0 flex-1 rounded border border-white/20 bg-black px-3 text-[13px]" />
        <button type="button" onClick={() => navigator.clipboard?.writeText(endereco).then(() => setCopiado(true), () => {})} className={BOTAO_MEDIO}>
          {copiado ? "Copiada" : "Copiar"}
        </button>
      </div>
    </Janela>
  );
}
