"use client";

import { FormEvent, useState } from "react";
import { alternar, Comentario, guardar, useGuardado } from "../../guardado";
import Icone from "../../Icone";
import { BOTAO_MEDIO, BotaoPartilhar, Janela } from "../../Janelas";

const novo = (texto: string): Comentario => ({ n: Date.now(), texto });
const ACESO = "aria-pressed:border-[#fcd116] aria-pressed:text-[#fcd116]";
// Enviar vê-se sempre, mesmo antes de se escrever.
const ENVIAR = `${BOTAO_MEDIO} border-[#fcd116]! bg-[#fcd116] text-black`;

function Bola({ letra }: { letra: string }) {
  return (
    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#303030] font-bold">
      {letra}
    </span>
  );
}

export default function Conversa({ id, titulo, artista, doArtista, publicado }: { id: string; titulo: string; artista: string; doArtista: number; publicado?: string }) {
  const guardado = useGuardado();
  const [texto, setTexto] = useState("");
  const [nome, setNome] = useState("");
  const [aCriar, setACriar] = useState(false);
  const { conta } = guardado;
  const chave = `video-${id}`;
  const comentarios = guardado.comentarios[id] ?? [];
  const aSeguir = guardado.seguidos.includes(artista);
  const mudar = (como: (lista: Comentario[]) => Comentario[]) => guardar((g) => ({ comentarios: { ...g.comentarios, [id]: como(g.comentarios[id] ?? []) } }));

  // Gostar e não gostar excluem-se.
  const marcar = (lista: "gostos" | "naoGostos") => {
    const outra = lista === "gostos" ? "naoGostos" : "gostos";
    if (guardado[outra].includes(chave)) alternar(outra, chave);
    alternar(lista, chave);
  };

  const publicar = () => {
    mudar((lista) => [novo(texto.trim()), ...lista]);
    setTexto("");
  };

  // Ler é livre; para comentar cria-se primeiro a conta, e o comentário escrito sai logo a seguir.
  const comentar = (e: FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) return;
    if (conta) publicar();
    else setACriar(true);
  };

  const criar = (e: FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;
    guardar(() => ({ conta: nome.trim() }));
    publicar();
    setACriar(false);
  };

  return (
    <>
      {/* Como no YouTube: o título numa linha; por baixo o artista com «Seguir» e, à direita, os botões. */}
      <h1 title={`${artista} – ${titulo}`} className="titulo mt-4 text-lg sm:text-xl">
        {artista} – {titulo}
      </h1>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <Bola letra={artista[0]} />
          <div className="min-w-0">
            <p title={artista} className="titulo truncate">
              {artista}
            </p>
            <p className="text-xs text-neutral-400">
              {doArtista} {doArtista === 1 ? "vídeo" : "vídeos"} na AMMO
            </p>
          </div>
          <button type="button" aria-pressed={aSeguir} onClick={() => alternar("seguidos", artista)} className={`${BOTAO_MEDIO} h-7! shrink-0 border-[#d21034]! bg-[#d21034] text-white aria-pressed:bg-transparent`}>
            {aSeguir ? "A seguir" : "Seguir"}
          </button>
        </div>
        <div className="redondo flex shrink-0 flex-wrap gap-2">
          <button type="button" aria-pressed={guardado.gostos.includes(chave)} onClick={() => marcar("gostos")} className={`${BOTAO_MEDIO} ${ACESO}`}>
            <Icone nome="polegar" className="h-4 w-4" />
            Gosto
          </button>
          <button type="button" aria-pressed={guardado.naoGostos.includes(chave)} aria-label="Não gosto" title="Não gosto" onClick={() => marcar("naoGostos")} className={`${BOTAO_MEDIO} ${ACESO} w-8 px-0!`}>
            <Icone nome="polegarBaixo" className="h-4 w-4" />
          </button>
          <BotaoPartilhar titulo={`${artista} – ${titulo}`} caminho={`/video/${id}`} />
          {/* Só no computador: abaixo disso o leitor já ocupa a largura toda. A página lê esta caixa por CSS. */}
          <label className={`${BOTAO_MEDIO} has-checked:border-[#fcd116] has-checked:text-[#fcd116] has-focus-visible:outline max-lg:hidden!`}>
            <input type="checkbox" name="largo" className="sr-only" />
            <Icone nome="alargar" className="h-4 w-4" />
            Alargar
          </label>
        </div>
      </div>

      {/* A caixa de detalhes, como no YouTube: só com o que se sabe do vídeo. */}
      <div className="mt-3 bg-white/10 p-3 text-[13px]">
        <p className="font-bold">
          {publicado && `Publicado no YouTube a ${publicado} · `}
          <span className="text-neutral-400">#{artista.split(/ com | e /)[0].replace(/[^\p{L}\p{N}]/gu, "")}</span>
        </p>
        <p className="mt-1">
          «{titulo}», vídeo de {artista}
        </p>
      </div>

      <h2 className="mt-6 text-lg">
        {comentarios.length} {comentarios.length === 1 ? "comentário" : "comentários"}
      </h2>
      <p className="mt-1 text-xs text-neutral-400">Para comentar é preciso criar conta. A conta, os gostos e os comentários ficam, por agora, só neste navegador.</p>
      <form onSubmit={comentar} className="mt-4 flex items-center gap-3">
        <Bola letra={conta ? conta[0].toUpperCase() : "?"} />
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={500}
          placeholder="Adicionar um comentário"
          aria-label="Adicionar um comentário"
          className="h-10 min-w-0 flex-1 rounded border border-white/20 bg-black px-3 text-[13px] placeholder:text-neutral-400"
        />
        <button type="submit" disabled={!texto.trim()} className={`${ENVIAR} h-10!`}>
          Comentar
        </button>
      </form>
      <ul className="mt-4">
        {comentarios.map((c) => (
          <li key={c.n} className="flex gap-3 rounded p-2 odd:bg-white/5">
            <Bola letra={(conta || "Eu")[0].toUpperCase()} />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-neutral-400">
                <strong className="text-white">{conta || "Eu"}</strong> · {new Date(c.n).toLocaleDateString("pt-PT")}
              </p>
              <p className="mt-1 break-words">{c.texto}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  aria-pressed={Boolean(c.gosto)}
                  aria-label="Gosto deste comentário"
                  title="Gosto deste comentário"
                  onClick={() => mudar((lista) => lista.map((x) => (x.n === c.n ? { ...x, gosto: !x.gosto } : x)))}
                  className={`${BOTAO_MEDIO} ${ACESO} w-8 px-0!`}
                >
                  <Icone nome="polegar" className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => mudar((lista) => lista.filter((x) => x.n !== c.n))} className={BOTAO_MEDIO}>
                  Apagar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {aCriar && (
        <Janela titulo="Criar conta" fechar={() => setACriar(false)}>
          <p className="mt-3 text-nota text-neutral-300">Serve só para ler e comentar. Fica guardada neste navegador.</p>
          <form onSubmit={criar} className="mt-4 flex gap-2">
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={40}
              placeholder="O seu nome"
              aria-label="O seu nome"
              className="h-8 min-w-0 flex-1 rounded border border-white/20 bg-black px-3 text-[13px] placeholder:text-neutral-400"
            />
            <button type="submit" disabled={!nome.trim()} className={ENVIAR}>
              Criar conta
            </button>
          </form>
        </Janela>
      )}
    </>
  );
}
