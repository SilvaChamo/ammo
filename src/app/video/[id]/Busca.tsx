"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { slug } from "../../catalogo";
import type { Musica } from "../../catalogo";
import { tocarAoAbrir } from "../../pausar";

// A busca da barra do topo: procura nos vídeos do site por título ou artista, sem ligar a acentos. Enter abre o primeiro resultado.
export default function Busca({ videos }: { videos: Pick<Musica, "id" | "titulo" | "artista">[] }) {
  const router = useRouter();
  const [texto, setTexto] = useState("");
  const procura = slug(texto).replace(/^-|-$/g, "");
  // Palavra a palavra, com «c» e «k» iguais («Cadoda» é «Kadoda»); «moçambique», «música» e «vídeo» a mais não contam.
  const igual = (t: string) => t.replaceAll("k", "c");
  const todas = procura.split("-");
  const uteis = todas.filter((p) => !["mocambique", "musica", "video"].includes(p));
  const palavras = (uteis.length ? uteis : todas).map(igual);
  const achados = procura ? videos.filter((v) => palavras.every((p) => igual(slug(`${v.artista} ${v.titulo}`)).includes(p))).slice(0, 8) : [];

  // shortcut: o que não está no site abre a busca do YouTube noutro separador; para os resultados aparecerem aqui é preciso uma chave da API do YouTube.
  const noYouTube = `https://www.youtube.com/results?search_query=${encodeURIComponent(texto.trim())}`;

  const abrir = (e: FormEvent) => {
    e.preventDefault();
    if (!procura) return;
    if (!achados[0]) return void window.open(noYouTube, "_blank", "noopener");
    tocarAoAbrir(`/video/${achados[0].id}`);
    setTexto("");
    router.push(`/video/${achados[0].id}`);
  };

  return (
    <form role="search" onSubmit={abrir} onKeyDown={(e) => e.key === "Escape" && setTexto("")} className="relative order-last flex w-full sm:order-none sm:w-auto sm:max-w-[clamp(36rem,36vw,52rem)] sm:flex-1">
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Pesquisar vídeos"
        aria-label="Pesquisar vídeos"
        className="h-10 min-w-0 flex-1 rounded-l-full border border-white/20 bg-black px-4 text-(length:--letra) placeholder:text-neutral-400"
      />
      <button type="submit" aria-label="Pesquisar" className="grid h-10 w-[calc(var(--alt)*1.75)] shrink-0 cursor-pointer place-items-center rounded-r-full border border-l-0 border-white/20 bg-white/10">
        <svg viewBox="0 0 24 24" className="size-[calc(var(--alt)/2)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
        </svg>
      </button>
      {procura && (
        <ul className="absolute inset-x-0 top-full z-30 mt-1 max-h-96 overflow-y-auto border border-white/15 bg-black text-left">
          {achados.map((v) => (
            <li key={v.id} className="odd:bg-white/5">
              <Link href={`/video/${v.id}`} onClick={() => setTexto("")} className="block truncate px-4 py-2 text-[13px] hover:text-[#fcd116]">
                <strong>{v.artista}</strong> – {v.titulo}
              </Link>
            </li>
          ))}
          {achados.length === 0 && <li className="px-4 py-2 text-[13px] text-neutral-400">Nenhum resultado encontrado no site</li>}
          <li className="border-t border-white/15">
            <a href={noYouTube} target="_blank" rel="noopener noreferrer" className="block truncate px-4 py-2 text-[13px] font-bold text-[#fcd116]">
              Procurar «{texto.trim()}» no YouTube
            </a>
          </li>
        </ul>
      )}
    </form>
  );
}
