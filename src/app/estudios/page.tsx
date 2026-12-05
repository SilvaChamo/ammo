import type { Metadata } from "next";
import { EmPreparacao } from "../Moldura";

export const metadata: Metadata = { title: "Estúdios | AMMO" };

export default function Estudios() {
  return <EmPreparacao titulo="Estúdios" subtitulo="Encontrar estúdios de gravação" />;
}
