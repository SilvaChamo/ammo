import type { Metadata } from "next";
import Link from "next/link";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { dia, mesEAno, NOTICIAS } from "../dados-noticias";
import { Cabecalho, Rodape } from "../Moldura";
import Noticias from "../Noticias";

export const metadata: Metadata = { title: "Notícias | AMMO" };

export default function PaginaDasNoticias() {
  return (
    <>
      <Cabecalho base="/" />
      <main>
        <CabecalhoDePerfil
          titulo="Notícias moçambicanas"
          subtitulo="Ler notícias de música"
          nomeDoSlide="Notícias recentes"
          slides={NOTICIAS.map((n) => ({
            chave: n.id,
            foto: n.imagem,
            rotulo: `${dia(n)} ${mesEAno(n)} · ${n.fonte?.nome ?? "AMMO"}`,
            titulo: n.titulo,
            bola: (
              <Link href={`/noticias/${n.id}`} aria-label={`Ler: ${n.titulo}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black hover:bg-[#fcd116]">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            ),
          }))}
        />
        <div className="bg-[#181818] px-6 pb-16 pt-[22px]">
          <div className="mx-auto max-w-miolo">
            <Noticias />
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
