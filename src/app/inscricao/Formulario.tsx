"use client";

import Link from "next/link";
import { useActionState } from "react";
import { BOTAO, Seta } from "../Moldura";
import { enviarInscricao, type Estado } from "./accoes";
import { AREAS, PROVINCIAS } from "./opcoes";

const CAMPO = "mt-1 block h-10 w-full rounded border border-white/20 bg-black px-3 text-[13px] placeholder:text-neutral-400";

export default function Formulario() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(enviarInscricao, {});
  const v = estado.valores;

  if (estado.recebida)
    return (
      <div role="status" className="mt-8 rounded-lg bg-[#007a5e] p-6">
        <h2 className="text-2xl">Inscrição recebida</h2>
        <p className="mt-2 text-nota">Obrigado, {v?.nome}. O seu pedido ficou registado e aguarda a aprovação da direcção.</p>
        <Link href="/" className={`${BOTAO} mt-4 bg-white text-black`}>
          Voltar ao início
          <Seta />
        </Link>
      </div>
    );

  return (
        <form action={enviar} className="mt-8 grid gap-6 rounded-lg border border-white/20 p-6 text-nota font-bold sm:grid-cols-2">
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
          <div className="sm:col-span-2">
            {estado.erro && (
              <p role="alert" className="mb-4 text-[#ff8095]">
                {estado.erro}
              </p>
            )}
            <button type="submit" disabled={aEnviar} className={`${BOTAO} cursor-pointer bg-[#fcd116] text-black`}>
              {aEnviar ? "A enviar…" : "Enviar inscrição"}
              <Seta />
            </button>
          </div>
        </form>
  );
}
