import type { Metadata } from "next";
import { EmPreparacao } from "../Moldura";

export const metadata: Metadata = { title: "Bandas | AMMO" };

export default function Bandas() {
  return <EmPreparacao titulo="Bandas" subtitulo="Conhecer as bandas moçambicanas" />;
}
