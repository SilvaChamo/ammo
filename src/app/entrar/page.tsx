import type { Metadata } from "next";
import Link from "next/link";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { BOTAO, Cabecalho, Rodape, Seta } from "../Moldura";
import Entrar from "./Entrar";

export const metadata: Metadata = { title: "Entrar | AMMO" };

export default function PaginaDeEntrar() {
  // Em produção, o acesso de demonstração fica fechado até haver contas reais; a página diz isso em vez de dar 404.
  const fechada = process.env.NODE_ENV === "production";
  return (
    <>
      <Cabecalho base="/" />
      <CabecalhoDePerfil titulo="Entrar" subtitulo={fechada ? "Área do artista." : "Aceda ao painel do artista."} />
      <main className="mx-auto w-full max-w-7xl bg-[#181818] px-6 py-16">
        {fechada ? (
          <div className="mx-auto grid max-w-md justify-items-center gap-6 rounded-lg border border-white/15 bg-black p-6 text-center">
            <p className="text-base font-bold">A área do artista ainda não está aberta.</p>
            <p className="text-[13px] text-neutral-300">Quem quiser aderir à associação pode fazê-lo já.</p>
            <Link href="/inscricao" className={`${BOTAO} bg-[#fcd116] text-black`}>
              Quero aderir
              <Seta />
            </Link>
          </div>
        ) : (
          <Entrar />
        )}
      </main>
      <Rodape />
    </>
  );
}
