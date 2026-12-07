"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { Traco } from "../artista/Icones";
import { entrar, type Estado } from "./accoes";

const CAMPO = "h-full min-w-0 flex-1 bg-transparent px-4 text-[15px] font-normal outline-none placeholder:text-neutral-400";
const BLOCO_DO_ICONE = "grid w-12 shrink-0 place-items-center bg-[#fcd116] text-black";
const LINHA_DO_CAMPO = "flex h-12 overflow-hidden rounded border border-white/20 bg-white/10 focus-within:border-[#fcd116]";

export default function Entrar() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(entrar, {});
  const [mostrar, setMostrar] = useState(false);

  return (
    <form action={enviar} className="relative mx-auto w-full max-w-md pt-12">
      <span className="absolute left-1/2 top-0 z-[1] grid size-24 -translate-x-1/2 place-items-center overflow-hidden rounded-full border-2 border-[#fcd116] bg-black text-white">
        <Image src="/logo-ammo.png" alt="" width={96} height={96} className="h-full w-full rounded-full object-cover" />
      </span>

      <div className="grid gap-5 rounded-2xl border border-white/15 bg-black/60 px-8 pb-8 pt-20 backdrop-blur-md">
        <div className="grid gap-2">
          <label htmlFor="contacto" className="text-[13px] font-bold">E-mail ou telemóvel</label>
          <div className={LINHA_DO_CAMPO}>
            <span className={BLOCO_DO_ICONE}><Traco nome="perfil" tamanho={16} /></span>
            <input id="contacto" name="contacto" defaultValue={estado.valores?.contacto} autoComplete="username" placeholder="Escreva o seu e-mail ou telemóvel." className={CAMPO} />
          </div>
        </div>

        <div className="grid gap-2">
          <label htmlFor="senha" className="text-[13px] font-bold">Senha</label>
          <div className={LINHA_DO_CAMPO}>
            <span className={BLOCO_DO_ICONE}><Traco nome="cadeado" tamanho={16} /></span>
            <input id="senha" name="senha" type={mostrar ? "text" : "password"} autoComplete="current-password" placeholder="Escreva a sua senha." className={CAMPO} />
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

      <button type="submit" disabled={aEnviar} className="mx-[40px] block h-[45px] w-[calc(100%-80px)] cursor-pointer rounded-b-2xl bg-[#fcd116] text-[14px] font-normal uppercase tracking-wide text-black disabled:opacity-60">
        {aEnviar ? "A entrar…" : "Entrar"}
      </button>

      <p className="mt-6 text-center text-[clamp(0.8125rem,0.69rem+0.3vw,1rem)] leading-normal text-neutral-300">
        Ainda não tem conta?{" "}
        <Link href="/inscricao" className="font-bold text-white underline underline-offset-4 hover:text-[#fcd116]">Quero aderir</Link>
      </p>
    </form>
  );
}
