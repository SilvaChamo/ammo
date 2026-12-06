"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Traco } from "../artista/Icones";
import { entrar, type Estado } from "./accoes";

const CAMPO = "h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] font-normal outline-none placeholder:text-neutral-400";
const BLOCO_DO_ICONE = "grid w-10 shrink-0 place-items-center bg-[#fcd116] text-black";
const LINHA_DO_CAMPO = "flex h-10 overflow-hidden rounded border border-white/20 bg-[#181818] focus-within:border-[#fcd116]";

export default function Entrar() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(entrar, {});
  const [mostrar, setMostrar] = useState(false);

  return (
    <form action={enviar} className="relative mx-auto max-w-sm pt-12">
      <span className="absolute left-1/2 top-0 z-[1] grid size-24 -translate-x-1/2 place-items-center rounded-full border-2 border-[#fcd116] bg-black text-white">
        <Traco nome="perfil" tamanho={40} />
      </span>

      <div className="grid gap-4 rounded-t-lg border border-b-0 border-white/15 bg-black px-6 pb-6 pt-16">
        <div className={LINHA_DO_CAMPO}>
          <span className={BLOCO_DO_ICONE}><Traco nome="perfil" tamanho={16} /></span>
          <input name="contacto" aria-label="E-mail ou telemóvel" defaultValue={estado.valores?.contacto} autoComplete="username" placeholder="Escreva o seu e-mail ou telemóvel." className={CAMPO} />
        </div>

        <div className={LINHA_DO_CAMPO}>
          <span className={BLOCO_DO_ICONE}><Traco nome="cadeado" tamanho={16} /></span>
          <input name="senha" aria-label="Senha" type={mostrar ? "text" : "password"} autoComplete="current-password" placeholder="Escreva a sua senha." className={CAMPO} />
          <button
            type="button"
            onClick={() => setMostrar((v) => !v)}
            aria-label={mostrar ? "Esconder a senha" : "Mostrar a senha"}
            aria-pressed={mostrar}
            className="my-auto mr-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded text-neutral-300 hover:text-white"
          >
            <Traco nome="olho" tamanho={18} />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 text-[13px]">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" name="lembrar" className="size-4 accent-[#fcd116]" />
            Lembrar-me
          </label>
          <Link href="/contactos" className="text-neutral-300 underline underline-offset-4 hover:text-white">Esqueci a senha</Link>
        </div>

        {estado.erro && <p role="alert" className="rounded border border-[#fcd116]/50 p-3 text-[13px]">{estado.erro}</p>}
      </div>

      <button type="submit" disabled={aEnviar} className="block h-8 w-full cursor-pointer rounded-b-lg bg-[#fcd116] text-[13px] font-bold tracking-wide text-black disabled:opacity-60">
        {aEnviar ? "A entrar…" : "Entrar"}
      </button>

      <p className="mt-6 text-center text-[13px] text-neutral-300">
        Ainda não tem conta?{" "}
        <Link href="/inscricao" className="font-bold text-white underline underline-offset-4 hover:text-[#fcd116]">Quero aderir</Link>
      </p>
    </form>
  );
}
