"use client";

import { useActionState } from "react";
import { BOTAO, Seta } from "../Moldura";
import { AREAS, PROVINCIAS } from "../inscricao/opcoes";
import { enviarReclamacao, type Estado } from "./accoes";

const CAMPO = "mt-1 block h-10 w-full rounded border border-white/20 bg-neutral-900 px-3 text-[13px] font-normal placeholder:text-neutral-400";

// Formulário de reclamações: os campos e a organização da imagem.
export default function FormularioRapido() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(enviarReclamacao, {});
  const v = estado.valores;

  if (estado.recebido)
    return (
      <div role="status" className="rounded-lg bg-[#007a5e] p-5">
        <h2 className="text-xl">Reclamação recebida</h2>
        <p className="mt-2 text-nota">Obrigado, {v?.nome}. Entraremos em contacto.</p>
      </div>
    );

  return (
    <form action={enviar} className="text-[13px] font-bold">
      <div className="rounded-t-xl border-x border-t border-white/20 bg-neutral-900 px-9 py-6">
        <h2 className="text-3xl font-bold">Envie-nos a sua reclamação</h2>
        <p className="mt-1 text-[14px] font-normal text-neutral-300">
          Preencha o formulário abaixo e apresente a sua reclamação, logo que pudermos entraremos em contacto para o devido esclarecimento.
        </p>
      </div>
      <div className="grid gap-4 rounded-b-xl border border-white/20 bg-black p-9 sm:grid-cols-2">
        <label>
          Nome completo
          <input name="nome" defaultValue={v?.nome} required autoComplete="name" placeholder="O seu nome" className={CAMPO} />
        </label>
        <label>
          Nome artístico
          <input name="nomeArtistico" defaultValue={v?.nomeArtistico} placeholder="Como o público o conhece" className={CAMPO} />
        </label>
        <label>
          Telefone
          <input name="telefone" defaultValue={v?.telefone} type="tel" required autoComplete="tel" placeholder="Ex.: 84 000 0000" className={CAMPO} />
        </label>
        <label>
          E-mail
          <input name="email" defaultValue={v?.email} type="email" autoComplete="email" placeholder="Nome@exemplo.com" className={CAMPO} />
        </label>
        <label>
          Província
          <select key={v?.provincia} name="provincia" required defaultValue={v?.provincia ?? ""} className={`${CAMPO} seletor`}>
            <option value="" disabled>
              Escolha a província
            </option>
            {PROVINCIAS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Área
          <select key={v?.area} name="area" required defaultValue={v?.area ?? ""} className={`${CAMPO} seletor`}>
            <option value="" disabled>
              Escolha a área
            </option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          Inscreva a sua reclamação
          <textarea name="reclamacao" defaultValue={v?.reclamacao} required placeholder="Escreva a sua reclamação" className="mt-1 block min-h-28 w-full rounded border border-white/20 bg-neutral-900 px-3 py-2 text-[13px] font-normal placeholder:text-neutral-400" />
        </label>
        {estado.erro && (
          <p role="alert" className="text-[#ff8095] sm:col-span-2">
            {estado.erro}
          </p>
        )}
        <div className="sm:col-span-2">
          <button type="submit" disabled={aEnviar} className={`${BOTAO} cursor-pointer bg-[#fcd116] text-black`}>
            {aEnviar ? "A enviar…" : "Enviar inscrição"}
            <Seta />
          </button>
        </div>
      </div>
    </form>
  );
}
