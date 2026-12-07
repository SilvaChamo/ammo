"use client";

import { useActionState, useState } from "react";
import { BOTAO, Seta } from "../Moldura";
import { PROVINCIAS } from "../inscricao/opcoes";
import { enviarMusica, guardarPerfil, type Estado } from "./accoes";
import { Traco } from "./Icones";
import type { PerfilArtista } from "./dados";

const CAMPO = "mt-2 block h-10 w-full rounded border border-white/20 bg-[#181818] px-3 text-[13px] font-normal placeholder:text-neutral-400";
const AREA = "mt-2 block w-full rounded border border-white/20 bg-[#181818] px-3 py-2 text-[13px] font-normal placeholder:text-neutral-400";
const CAMPO_DA_CONVERSA = "h-10 min-w-0 rounded-full border border-white/20 bg-[#181818] px-4 text-[13px] font-normal placeholder:text-neutral-400";
const BOTAO_AMARELO = `${BOTAO} cursor-pointer bg-[#fcd116] text-black disabled:opacity-60`;

// Escrever a música é a caixa de mensagens da conversa: título, género e ficheiro.
export function FormularioDeMusica() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(enviarMusica, {});
  const [ficheiro, setFicheiro] = useState("");
  return (
    <form action={enviar} className="grid gap-2 border-t border-white/15 p-3">
      <div className="flex items-center gap-2">
        <input name="titulo" required maxLength={120} aria-label="Título da música" placeholder="Título da música." className={`${CAMPO_DA_CONVERSA} flex-1`} />
        <input name="genero" maxLength={60} aria-label="Género" placeholder="Género." className={`${CAMPO_DA_CONVERSA} w-28`} />
      </div>
      <div className="flex items-center gap-2">
        <label title="Escolher o ficheiro de áudio (MP3, M4A, WAV, OGG ou FLAC, até 30 MB)" className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 hover:border-white/60 focus-within:ring-2 focus-within:ring-[#fcd116]">
          <Traco nome="clip" />
          <span className="sr-only">Escolher o ficheiro de áudio</span>
          <input name="ficheiro" type="file" accept="audio/*" required className="sr-only" onChange={(e) => setFicheiro(e.target.files?.[0]?.name ?? "")} />
        </label>
        <span className="min-w-0 flex-1 truncate text-[13px] text-neutral-300">{ficheiro || "Nenhum ficheiro escolhido."}</span>
        <button type="submit" disabled={aEnviar} aria-label="Enviar música" title="Enviar música" className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-[#fcd116] text-black disabled:opacity-60">
          <Traco nome="enviar" />
        </button>
      </div>
      {estado.erro && <p role="alert" className="text-[13px] text-[#fcd116]">{estado.erro}</p>}
      {estado.enviada && <p role="status" className="text-[13px] text-white">Música guardada.</p>}
    </form>
  );
}

const TIPOS_DE_MUSICA = ["Álbum", "EP", "Single", "Dueto"];
const CAMPO_DO_ADICIONAR = "h-10 min-w-0 rounded border border-white/20 bg-[#181818] px-3 text-[13px] font-normal placeholder:text-neutral-400";

// Adicionar música: título, tipo (seletor), género, descrição e o ficheiro de áudio.
export function FormularioDeAdicionarMusica() {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(enviarMusica, {});
  const [ficheiro, setFicheiro] = useState("");
  return (
    <form action={enviar} className="grid gap-3 p-4 lg:p-6">
      <div className="flex flex-wrap gap-3">
        <input name="titulo" required maxLength={120} aria-label="Título da música" placeholder="Título da música." className={`${CAMPO_DO_ADICIONAR} min-w-[12rem] flex-1`} />
        <div className="relative w-40">
          <select name="tipo" required defaultValue="" aria-label="Tipo de música" className={`${CAMPO_DO_ADICIONAR} w-full appearance-none pr-9`}>
            <option value="" disabled>Escolha o tipo.</option>
            {TIPOS_DE_MUSICA.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </div>
        <input name="genero" maxLength={60} aria-label="Género" placeholder="Género." className={`${CAMPO_DO_ADICIONAR} w-48`} />
        <input name="featuring" maxLength={200} aria-label="Featuring" placeholder="Featuring." className={`${CAMPO_DO_ADICIONAR} min-w-[12rem] flex-1`} />
      </div>
      <textarea name="descricao" maxLength={600} rows={3} aria-label="Descrição da música" placeholder="Descreva a música." className="h-[245px] w-full rounded border border-white/20 bg-[#181818] px-3 py-2 text-[13px] font-normal placeholder:text-neutral-400" />
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex h-8 cursor-pointer items-center rounded-full border border-white/20 px-4 text-[13px] focus-within:ring-2 focus-within:ring-[#fcd116]">
          Escolher ficheiro
          <input name="ficheiro" type="file" accept="audio/*" required className="sr-only" onChange={(e) => setFicheiro(e.target.files?.[0]?.name ?? "")} />
        </label>
        <span className="min-w-0 flex-1 truncate text-[13px] text-neutral-300">{ficheiro || "Nenhum ficheiro escolhido."}</span>
        <button type="submit" disabled={aEnviar} className="group/botao inline-flex h-8 cursor-pointer items-center gap-3 rounded-full bg-[#fcd116] pl-4 pr-1 text-[13px] font-bold text-black disabled:opacity-60">Enviar música<Seta /></button>
      </div>
      {estado.erro && <p role="alert" className="text-[13px] text-[#fcd116]">{estado.erro}</p>}
      {estado.enviada && <p role="status" className="text-[13px] text-white">Música guardada.</p>}
    </form>
  );
}

export function FormularioDePerfil({ perfil }: { perfil: PerfilArtista | null }) {
  const [estado, enviar, aEnviar] = useActionState<Estado, FormData>(guardarPerfil, {});
  return (
    <form action={enviar} className="grid gap-5 text-[13px] font-bold md:grid-cols-2">
      <label>
        Nome artístico
        <input name="nomeArtistico" required maxLength={120} defaultValue={perfil?.nomeArtistico} placeholder="Escreva o nome artístico." className={CAMPO} />
      </label>
      <label>
        Província
        <select name="provincia" required defaultValue={perfil?.provincia ?? ""} className={CAMPO}>
          <option value="" disabled>Escolha a província.</option>
          {PROVINCIAS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        O que faz para além da música
        <textarea name="atividade" maxLength={600} rows={3} defaultValue={perfil?.atividade} placeholder="Por exemplo: ensino, produção, dança." className={AREA} />
      </label>
      <label>
        Organização de apoio ou ligação
        <input name="organizacao" maxLength={120} defaultValue={perfil?.organizacao} placeholder="Escreva a organização, se existir." className={CAMPO} />
      </label>
      <label>
        Redes sociais e site
        <input name="redes" maxLength={500} defaultValue={perfil?.redes} placeholder="Uma ligação por linha." className={CAMPO} />
      </label>
      <label>
        Telefone
        <input name="telefone" type="tel" maxLength={30} defaultValue={perfil?.telefone} placeholder="Escreva o telefone." className={CAMPO} />
      </label>
      <label>
        E-mail
        <input name="email" type="email" maxLength={120} defaultValue={perfil?.email} placeholder="Escreva o e-mail." className={CAMPO} />
      </label>
      <label>
        Data de nascimento
        <input name="nascimento" type="date" defaultValue={perfil?.nascimento} className={CAMPO} />
      </label>
      <label className="sm:col-span-2">
        Formações (uma por linha, com a função)
        <textarea name="formacoes" maxLength={1000} rows={4} defaultValue={perfil?.formacoes} placeholder="Por exemplo: Nome do músico, percussão." className={AREA} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={aEnviar} className={BOTAO_AMARELO}>
          {aEnviar ? "A guardar…" : "Guardar perfil"}
          <Seta />
        </button>
        {estado.erro && <p role="alert" className="text-[13px] text-[#fcd116]">{estado.erro}</p>}
        {estado.enviada && <p role="status" className="text-[13px] text-white">Perfil guardado.</p>}
      </div>
    </form>
  );
}
