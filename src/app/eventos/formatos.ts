// Datas e preços dos eventos, usados no servidor e no navegador.
import type { Evento } from "./dados";

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

const partes = (data: string) => data.split("-").map(Number);
export const diaDe = (data: string) => String(partes(data)[2]).padStart(2, "0");
export const mesCurtoDe = (data: string) => MESES[partes(data)[1] - 1].slice(0, 3);
export const anoDe = (data: string) => String(partes(data)[0]);
export const mesEAnoDe = (data: string) => `${MESES[partes(data)[1] - 1]} ${partes(data)[0]}`;
export const porExtenso = (data: string) => `${partes(data)[2]} de ${MESES[partes(data)[1] - 1]} de ${partes(data)[0]}`;
export const quando = (e: Evento) => (e.fim ? `${porExtenso(e.data)} a ${porExtenso(e.fim)}` : porExtenso(e.data));

export const meticais = (valor: number) => `${valor.toLocaleString("pt-PT", { useGrouping: "always" })} MT`;
export const entrada = (e: Evento) => (e.precos.length ? meticais(Math.min(...e.precos.map((p) => p.valor))) : "A anunciar");
export const desde = (e: Evento) => (e.precos.length ? `Desde ${meticais(Math.min(...e.precos.map((p) => p.valor)))}` : "Preço a anunciar");
