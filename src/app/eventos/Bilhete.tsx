"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icone from "../Icone";
import { BOTAO_MEDIO } from "../Janelas";
import type { BilheteGuardado } from "./meus-bilhetes";

// O código QR é gerado no navegador a partir do código do bilhete.
function useQr(texto: string) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let vivo = true;
    import("qrcode").then(({ toDataURL }) => toDataURL(texto, { margin: 1, width: 448 })).then((url) => vivo && setSrc(url));
    return () => {
      vivo = false;
    };
  }, [texto]);
  return src;
}

// Parte o texto em linhas que cabem na largura dada.
function linhas(ctx: CanvasRenderingContext2D, texto: string, largura: number) {
  const resultado: string[] = [];
  let linha = "";
  for (const palavra of texto.split(" ")) {
    const teste = linha ? `${linha} ${palavra}` : palavra;
    if (linha && ctx.measureText(teste).width > largura) {
      resultado.push(linha);
      linha = palavra;
    } else linha = teste;
  }
  return linha ? [...resultado, linha] : resultado;
}

// O bilhete descarregado é uma imagem com o código QR, para mostrar no telemóvel ou imprimir.
async function descarregar(b: BilheteGuardado, qr: string) {
  const imagem = new window.Image();
  imagem.src = qr;
  await imagem.decode();
  const tela = document.createElement("canvas");
  tela.width = 1200;
  tela.height = 520;
  const ctx = tela.getContext("2d");
  if (!ctx) return;
  const fonte = getComputedStyle(document.body).fontFamily;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, tela.width, tela.height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(40, 40, 440, 440);
  ctx.drawImage(imagem, 40, 40, 440, 440);
  let y = 90;
  const escrever = (texto: string, tamanho: number, cor: string, negrito = false, familia = fonte) => {
    ctx.font = `${negrito ? "bold " : ""}${tamanho}px ${familia}`;
    ctx.fillStyle = cor;
    for (const linha of linhas(ctx, texto, 620)) {
      ctx.fillText(linha, 520, y);
      y += tamanho * 1.3;
    }
  };
  escrever(b.titulo, 48, "#fff", true);
  y += 10;
  escrever(`${b.quando} · ${b.hora}`, 30, "#d4d4d4");
  escrever(b.local, 30, "#d4d4d4");
  y += 10;
  escrever(`${b.tipo} · ${b.nome}`, 30, "#d4d4d4");
  y += 10;
  escrever(b.codigo, 40, "#fcd116", true, "monospace");
  ctx.font = `24px ${fonte}`;
  ctx.fillStyle = "#a3a3a3";
  ctx.fillText("AMMO · Associação dos Músicos Moçambicanos", 520, 470);
  const ligacao = document.createElement("a");
  ligacao.href = tela.toDataURL("image/png");
  ligacao.download = `bilhete-${b.codigo}.png`;
  ligacao.click();
}

// O código QR ocupa a altura toda do texto que está à sua direita.
export default function Bilhete({ b }: { b: BilheteGuardado }) {
  const qr = useQr(b.codigo);
  return (
    <li className="flex items-stretch gap-4 rounded-lg border border-dashed border-white/40 bg-black p-4">
      {qr ? <Image src={qr} alt={`Código QR do bilhete ${b.codigo}`} width={224} height={224} unoptimized className="aspect-square h-auto max-w-[45%] shrink-0 self-stretch rounded bg-white" /> : <span className="aspect-square w-28 shrink-0 self-stretch rounded bg-white/10" />}
      <div className="flex min-w-0 flex-col justify-between text-[13px]">
        <p className="text-base font-bold">{b.titulo}</p>
        <p className="text-neutral-300">
          {b.quando} · {b.hora}
        </p>
        <p className="text-neutral-300">{b.local}</p>
        <p className="mt-1 text-neutral-300">
          {b.tipo} · {b.nome}
        </p>
        <p className="mt-1 font-mono text-base font-bold tracking-widest">{b.codigo}</p>
        <button type="button" disabled={!qr} onClick={() => qr && descarregar(b, qr)} className={`${BOTAO_MEDIO} mt-3 self-start`}>
          <Icone nome="descarregar" className="h-3.5 w-3.5 shrink-0" />
          Descarregar bilhete
        </button>
      </div>
    </li>
  );
}
