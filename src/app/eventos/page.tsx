import type { Metadata } from "next";
import { EmPreparacao } from "../Moldura";

export const metadata: Metadata = { title: "Eventos | AMMO" };

export default function Eventos() {
  return <EmPreparacao titulo="Eventos" subtitulo="Ver os eventos de música" />;
}
