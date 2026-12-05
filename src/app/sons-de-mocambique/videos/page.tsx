import type { Metadata } from "next";
import { Cabecalho, Rodape } from "../../Moldura";
import Videos from "../../Videos";

export const metadata: Metadata = { title: "Vídeos | AMMO" };

export default function PaginaDosVideos() {
  return (
    <>
      <Cabecalho base="/" fundoAderir="bg-[#181818]" />
      <main>
        <Videos />
      </main>
      <Rodape />
    </>
  );
}
