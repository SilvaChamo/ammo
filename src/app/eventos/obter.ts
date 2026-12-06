// Só para o servidor. O conteúdo fica 7 dias em cache; quem gravar um evento novo chama updateTag("eventos").
import { cacheLife, cacheTag } from "next/cache";
import { EVENTOS } from "./dados";

export async function obterEventos() {
  "use cache";
  cacheLife("semana");
  cacheTag("eventos");
  return [...EVENTOS].sort((a, b) => a.data.localeCompare(b.data));
}
