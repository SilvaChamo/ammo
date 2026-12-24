"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { ORIGEM, tocarAoAbrir, useLeitorSoAVista } from "../../pausar";

// Os que já tocaram, para a passagem automática não andar para trás e para a frente entre os mesmos dois.
const tocados = new Set<string>();

// A janela tem sempre a mesma forma (16:9); um vídeo de outro formato é que se enquadra nela.
// seguintes: a lista da direita, por ordem. Quando o vídeo acaba, abre e toca o primeiro que ainda não tocou.
export default function Leitor({ id, nome, seguintes }: { id: string; nome: string; seguintes: string[] }) {
  const caixa = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useLeitorSoAVista(caixa, `${ORIGEM}/embed/${id}?rel=0&enablejsapi=1`, `/video/${id}`, nome);

  // Depois do de cima: o quadro já existe.
  useLayoutEffect(() => {
    const quadro = caixa.current?.querySelector("iframe");
    if (!quadro) return;
    tocados.add(id);
    let ouvido = false;
    let acabou = false;
    // Com a janela escondida um leitor novo não arranca: o seguinte carrega neste, e a página acerta-se ao voltar.
    let aqui = id;
    let segundo = 0;
    const abrir = (v: string, de = 0) => {
      tocarAoAbrir(`/video/${v}`, de);
      router.push(`/video/${v}`);
    };
    const voltar = () => {
      if (!document.hidden && aqui !== id) abrir(aqui, segundo);
    };
    // O leitor só envia o seu estado depois de lhe dizermos que estamos a ouvir.
    const chamar = setInterval(() => {
      if (!ouvido) quadro.contentWindow?.postMessage(JSON.stringify({ event: "listening", id, channel: "widget" }), ORIGEM);
    }, 500);
    const ouvir = (e: MessageEvent) => {
      if (e.origin !== ORIGEM || e.source !== quadro.contentWindow || typeof e.data !== "string") return;
      ouvido = true;
      const { event, info } = JSON.parse(e.data);
      const estado = event === "onStateChange" ? info : info?.playerState;
      if (typeof info?.currentTime === "number") segundo = info.currentTime;
      if (estado === 1) acabou = false;
      if (estado !== 0 || acabou) return;
      acabou = true;
      let proximo = seguintes.find((v) => !tocados.has(v));
      if (!proximo) {
        tocados.clear();
        proximo = seguintes[0];
      }
      if (!proximo) return;
      if (!document.hidden) return abrir(proximo);
      aqui = proximo;
      segundo = 0;
      tocados.add(proximo);
      quadro.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "loadVideoById", args: [proximo] }), ORIGEM);
    };
    addEventListener("message", ouvir);
    document.addEventListener("visibilitychange", voltar);
    return () => {
      clearInterval(chamar);
      removeEventListener("message", ouvir);
      document.removeEventListener("visibilitychange", voltar);
    };
  }, [id, seguintes, router]);

  return <div ref={caixa} className="aspect-video overflow-hidden bg-neutral-900 *:h-full *:w-full" />;
}
