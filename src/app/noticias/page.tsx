import type { Metadata } from "next";
import { Cabecalho, Rodape } from "../Moldura";
import Noticias from "../Noticias";

export const metadata: Metadata = { title: "Notícias | AMMO" };

export default function PaginaDasNoticias() {
  return (
    <>
      <Cabecalho base="/" />
      <main className="min-h-[60vh] px-6 py-16">
        <div className="mx-auto max-w-miolo">
          <h1 className="text-3xl font-extrabold lg:text-5xl">Notícias</h1>
          <Noticias />
        </div>
      </main>
      <Rodape />
    </>
  );
}
