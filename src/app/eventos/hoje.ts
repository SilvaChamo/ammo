// O dia de hoje em Maputo, só no navegador: no servidor fica vazio, e nada é dado como passado.
import { useSyncExternalStore } from "react";
import type { Evento } from "./dados";

const semAvisos = () => () => {};
export const useHoje = () => useSyncExternalStore(semAvisos, () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Maputo" }), () => "");
export const passou = (e: Evento, hoje: string) => hoje !== "" && (e.fim ?? e.data) < hoje;
