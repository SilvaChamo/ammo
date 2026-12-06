"use client";

// Os dois cartões da imagem de referência: o de contactos por cima do formulário. Medidas da imagem; cores do site (as do banner e o preto).
import { ReactNode, useActionState } from "react";
import { BOTAO, Seta } from "../Moldura";
import { enviarMensagem, type Estado } from "./accoes";

const CAMPO = "mt-2 block w-full rounded border border-white/20 bg-[#181818] px-3 text-base font-normal text-white placeholder:text-base placeholder:font-bold placeholder:text-neutral-400";

const TRACO = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Linha({ icone, children }: { icone: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4">
      <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" className="shrink-0" {...TRACO}>
        {icone}
      </svg>
      <span className="min-w-0">{children}</span>
    </li>
  );
}

// Sem «endereco», o ícone fica no sítio mas não é ligação: a associação ainda não indicou a página.
const REDES: { nome: string; endereco?: string; desenho: ReactNode }[] = [
  { nome: "Facebook", endereco: "https://www.facebook.com/AMMOMaputo/", desenho: <path fill="currentColor" d="M14 22v-8h3l.5-4H14V8c0-1.1.4-2 2-2h2V2.2C17.4 2.1 16.4 2 15.3 2 12.500 2 10 3.700 10 7.200V10H7v4h3v8z" /> },
  {
    nome: "Instagram",
    endereco: "https://www.instagram.com/associacao_dos_musicos/",
    desenho: (
      <g {...TRACO} strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.3 6.7h.01" />
      </g>
    ),
  },
  { nome: "Twitter", desenho: <path fill="currentColor" d="M22 5.900c-.7.3-1.500.5-2.400.6.9-.5 1.500-1.300 1.800-2.300-.8.500-1.700.8-2.600 1A4.100 4.100 0 0 0 11.800 9c0 .3 0 .6.1.9-3.400-.2-6.400-1.800-8.400-4.300-.4.6-.6 1.300-.6 2.100 0 1.400.7 2.700 1.800 3.400-.7 0-1.300-.2-1.900-.5 0 2 1.400 3.700 3.300 4-.3.1-.7.2-1.100.2-.3 0-.5 0-.8-.1.5 1.600 2 2.800 3.800 2.900A8.200 8.200 0 0 1 2 19.300 11.600 11.600 0 0 0 8.300 21c7.500 0 11.700-6.300 11.700-11.700v-.5c.8-.6 1.500-1.300 2-2.100z" /> },
  {
    nome: "WhatsApp",
    endereco: "https://wa.me/258844907191",
    desenho: (
      <>
        <path {...TRACO} strokeWidth={2} d="M3 21l1.500-4.500a9 9 0 1 1 3.200 3.100z" />
        <path fill="currentColor" d="M9 7.800c.3 0 .5 0 .7.500l.8 1.900-.7 1c.8 1.600 2 2.700 3.600 3.400l.8-1 1.900.9c.2.100.2.4.1.900-.3 1-1.400 1.600-2.400 1.400-3.600-.6-6.400-3.800-6.600-6 0-1 .8-3 1.800-3z" />
      </>
    ),
  },
  { nome: "YouTube", desenho: <path fill="currentColor" d="M22 8.200c-.2-1.600-.9-2.400-2.400-2.600C17.7 5.300 14.8 5.200 12 5.200s-5.700.1-7.600.4C2.9 5.800 2.2 6.600 2 8.200 1.900 9.400 1.8 10.700 1.8 12s.1 2.600.2 3.800c.2 1.600.9 2.400 2.400 2.600 1.900.3 4.8.4 7.6.4s5.7-.1 7.6-.4c1.500-.2 2.200-1 2.4-2.600.1-1.200.2-2.500.2-3.800s-.1-2.600-.2-3.800zM10 15.200V8.800l5.500 3.200z" /> },
];

export default function Cartoes() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(enviarMensagem, {});
  const v = estado.valores;

  return (
    <div className="mx-auto grid w-full max-w-miolo md:grid-cols-[21.25rem_1fr]">
      <div className="rounded-lg bg-linear-to-br from-[#8a6a4a] to-[#3a5a52] p-6 md:z-[1] md:col-start-1 md:row-start-1 md:my-10 md:flex md:flex-col md:justify-center md:px-7 md:py-8">
        <h2 className="text-[32px] uppercase leading-tight">Contactos</h2>
        <ul className="mt-9 space-y-9 text-base">
          <Linha
            icone={
              <>
                <path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </>
            }
          >
            Av. Maguiguana, 710, Maputo, Moçambique
          </Linha>
          <Linha
            icone={
              <>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M3 6l9 7 9-7" />
              </>
            }
          >
            E-mail por confirmar
          </Linha>
          <Linha
            icone={
              <>
                <rect x="6" y="2" width="12" height="20" rx="2" />
                <path d="M11 18h2" />
              </>
            }
          >
            <a href="tel:+258844907191" className="block hover:text-[#fcd116]">
              +258 84 490 7191
            </a>
            <a href="tel:+25821300308" className="block hover:text-[#fcd116]">
              +258 21 300 308
            </a>
          </Linha>
        </ul>
        <ul className="mt-12 flex items-center justify-between">
          {REDES.map((r) => {
            const desenho = (
              <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
                {r.desenho}
              </svg>
            );
            return (
              <li key={r.nome}>
                {r.endereco ? (
                  <a href={r.endereco} target="_blank" rel="noopener noreferrer" aria-label={r.nome} className="block hover:text-[#fcd116]">
                    {desenho}
                  </a>
                ) : (
                  <span title={`${r.nome}: página por indicar`}>{desenho}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-[22px] rounded-lg border border-white/15 bg-linear-to-br from-black via-[#11100e] to-[#0c1a16] p-6 md:col-span-2 md:col-start-1 md:row-start-1 md:mt-0 md:ml-[65px] md:py-14 md:pl-[19.6875rem] md:pr-12">
        <h2 className="text-[40px] uppercase leading-tight">Fale connosco</h2>
        <p className="mt-2 text-base font-bold">Escreva-nos quando quiser. Respondemos assim que possível.</p>
        {estado.enviada ? (
          <p role="status" className="mt-8 rounded-lg bg-[#181818] p-4 text-base font-bold">
            Obrigado, {v?.nome}. A sua mensagem ficou registada.
          </p>
        ) : (
          <form action={enviar} className="mt-6 text-lg font-bold">
            <label className="block">
              Nome
              <input name="nome" defaultValue={v?.nome} required maxLength={120} autoComplete="name" placeholder="Escreva o seu nome aqui." className={`${CAMPO} h-12`} />
            </label>
            <label className="mt-4 block">
              E-mail
              <input name="email" type="email" defaultValue={v?.email} required maxLength={120} autoComplete="email" placeholder="Escreva o seu e-mail aqui." className={`${CAMPO} h-12`} />
            </label>
            <label className="mt-4 block">
              Mensagem
              <textarea name="mensagem" defaultValue={v?.mensagem} required maxLength={2000} placeholder="Escreva a sua mensagem aqui." className={`${CAMPO} h-40 resize-none py-3`} />
            </label>
            {estado.erro && (
              <p role="alert" className="mt-3 text-base text-[#ffd0d8]">
                {estado.erro}
              </p>
            )}
            <button type="submit" disabled={aEnviar} className={`${BOTAO} mt-6 cursor-pointer bg-[#fcd116] text-black text-[15px]! disabled:opacity-60`}>
              {aEnviar ? "A enviar…" : "Enviar mensagem"}
              <Seta />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
