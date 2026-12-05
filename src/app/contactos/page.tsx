import type { Metadata } from "next";
import { EmPreparacao } from "../Moldura";

export const metadata: Metadata = { title: "Contactos | AMMO" };

export default function Contactos() {
  return <EmPreparacao titulo="Contactos" subtitulo="Falar com a associação" />;
}
