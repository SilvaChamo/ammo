"use client";

import { useActionState } from "react";
import { editarMusica, type Estado } from "./accoes";

// Cada música enviada pelo artista: abre para editar o título, o género ou trocar o ficheiro.
export default function EditarMusica({ id, titulo, genero }: { id: string; titulo: string; genero: string }) {
  const [estado, acao, pendente] = useActionState<Estado, FormData>(editarMusica, {});

  return (
    <details className="group rounded-lg border border-white/15 bg-[#181818] p-3">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <span className="min-w-0">
          <span className="block truncate text-base font-bold">{titulo}</span>
          <span className="block truncate text-xs text-neutral-300">{genero || "Sem género"}</span>
        </span>
        <span className="shrink-0 text-[13px] text-neutral-300 group-open:text-white">Editar</span>
      </summary>
      <form action={acao} className="mt-3 grid gap-3">
        <input type="hidden" name="id" value={id} />
        <label className="grid gap-1 text-[13px] font-bold">
          Título
          <input name="titulo" defaultValue={titulo} maxLength={120} className="h-10 rounded border border-white/20 bg-[#181818] px-3 text-[13px] font-normal" />
        </label>
        <label className="grid gap-1 text-[13px] font-bold">
          Género
          <input name="genero" defaultValue={genero} maxLength={60} className="h-10 rounded border border-white/20 bg-[#181818] px-3 text-[13px] font-normal" />
        </label>
        <label className="grid gap-1 text-[13px] font-bold">
          Trocar o ficheiro de áudio (opcional)
          <input type="file" name="ficheiro" accept=".mp3,.m4a,.wav,.ogg,.flac,audio/*" className="text-[13px] font-normal" />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={pendente} className="h-8 cursor-pointer rounded-full bg-[#fcd116] px-4 text-[13px] font-bold text-black disabled:opacity-60">
            {pendente ? "A guardar…" : "Guardar"}
          </button>
          {estado.erro && <p role="alert" className="text-[13px] text-[#f50]">{estado.erro}</p>}
          {estado.enviada && <p className="text-[13px] text-neutral-300">Alterações guardadas.</p>}
        </div>
      </form>
    </details>
  );
}
