import { RefObject, useEffect, useLayoutEffect } from "react";

export const ORIGEM = "https://www.youtube-nocookie.com";

// A ligação em que se carregou por último: vale mesmo que a página demore a abrir. Andar para trás ou para a frente não conta.
let clicado = "";
let inicio = 0; // segundo por onde começa o que se abre a seguir
if (typeof window !== "undefined") {
  addEventListener("click", (e) => ((inicio = 0), (clicado = (e.target as Element).closest("a")?.pathname ?? "")), true);
  // Na captura: tem de correr antes de a página anterior voltar a aparecer.
  addEventListener("popstate", () => ((inicio = 0), (clicado = "")), true);
}

// Para passar sozinho ao vídeo seguinte: conta como se se tivesse carregado nele.
export const tocarAoAbrir = (pagina: string, segundo = 0) => {
  clicado = pagina;
  inicio = Math.floor(segundo);
};

// Com Cache Components a página anterior fica escondida e não é desfeita: sem isto o som continuava.
export function usePausarAoSair(leitor: RefObject<HTMLIFrameElement | null>) {
  useLayoutEffect(
    () => () => {
      leitor.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), ORIGEM);
    },
    [leitor],
  );
}

// O leitor só existe enquanto se vê: é criado ao mostrar a página e retirado ao sair. Esconder ou esvaziar não chega:
// ao voltar atrás o navegador repunha o endereço antigo no mesmo quadro e o vídeo tocava sozinho.
// Nada arranca sozinho. pagina: a deste vídeo; só arranca se o último clique foi numa ligação para ela.
export function useLeitorSoAVista(caixa: RefObject<HTMLDivElement | null>, endereco: string, pagina: string, nome: string) {
  useLayoutEffect(() => {
    const quadro = document.createElement("iframe");
    quadro.title = nome;
    quadro.allowFullscreen = true;
    quadro.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    quadro.referrerPolicy = "strict-origin-when-cross-origin";
    quadro.src = `${endereco}&autoplay=${clicado === pagina ? 1 : 0}&start=${clicado === pagina ? inicio : 0}`;
    caixa.current?.append(quadro);
    return () => quadro.remove();
  }, [caixa, endereco, pagina, nome]);
}

// Só um toca de cada vez: quem começa avisa e os outros param.
const A_TOCAR = "ammo:a-tocar";

export const avisarQueVaiTocar = (quem: string) => dispatchEvent(new CustomEvent(A_TOCAR, { detail: quem }));

export function useCalarQuandoOutroToca(quem: string, calar: () => void) {
  useEffect(() => {
    const ouvir = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== quem) calar();
    };
    addEventListener(A_TOCAR, ouvir);
    return () => removeEventListener(A_TOCAR, ouvir);
  });
}
