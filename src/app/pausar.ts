import { RefObject, useLayoutEffect } from "react";

export const ORIGEM = "https://www.youtube-nocookie.com";

// Com Cache Components a página anterior fica escondida e não é desfeita: sem isto o som continuava.
export function usePausarAoSair(leitor: RefObject<HTMLIFrameElement | null>) {
  useLayoutEffect(
    () => () => {
      leitor.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), ORIGEM);
    },
    [leitor],
  );
}
