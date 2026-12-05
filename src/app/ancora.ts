import { useSyncExternalStore } from "react";

const ouvir = (avisar: () => void) => {
  addEventListener("hashchange", avisar);
  return () => removeEventListener("hashchange", avisar);
};

// O que vem a seguir ao «#» no endereço: é por aí que as ligações do menu escolhem o que se vê.
export const useAncora = () => useSyncExternalStore(ouvir, () => location.hash.slice(1), () => "");
