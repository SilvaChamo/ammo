import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import Image from "next/image";
import CabecalhoDePerfil from "../CabecalhoDePerfil";
import { Cabecalho, Rodape } from "../Moldura";
import { ESTUDIOS } from "./dados";

export const metadata: Metadata = { title: "Estúdios | AMMO" };

const ACCAO = "inline-flex h-8 items-center rounded border border-white/20 px-3 text-[13px] font-bold hover:border-white";

export default async function Estudios() {
  "use cache";
  cacheLife("semana");
  cacheTag("estudios");

  return (
    <>
      <Cabecalho base="/" />
      <main>
        <CabecalhoDePerfil titulo="Estúdios de gravação" subtitulo="Encontrar estúdios de gravação" />
        <div className="bg-[#181818] px-6 pb-16 pt-[22px]">
          <ul className="mx-auto max-w-miolo space-y-[22px]">
            {ESTUDIOS.map((e) => (
              <li key={e.nome} className="grid overflow-hidden rounded-lg border border-white/15 bg-black even:bg-[#181818] md:grid-cols-[22rem_1fr]">
                <figure className="relative min-h-52">
                  <Image src={`https://images.unsplash.com/${e.foto}?w=800&q=70`} alt="" fill unoptimized className="object-cover" />
                  <figcaption className="absolute bottom-0 left-0 bg-black/70 px-2 py-1 text-xs text-neutral-300">Fotografia ilustrativa</figcaption>
                </figure>
                <div className="p-6">
                  <h2 className="text-2xl">{e.nome}</h2>
                  <p className="mt-2 text-nota text-neutral-300">{e.descricao}</p>
                  <dl className="mt-4 grid gap-x-8 gap-y-3 text-nota sm:grid-cols-2">
                    {[
                      ["Localização", e.localizacao],
                      ["Contacto", e.telefones.join(" · ")],
                      ["Serviços", e.servicos],
                      ["Proprietário", e.proprietario],
                    ].map(([nome, valor]) => (
                      <div key={nome}>
                        <dt className="font-bold text-[#fcd116]">{nome}</dt>
                        <dd className="text-neutral-300">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a href={`tel:+258${e.telefones[0].replace(/\s/g, "")}`} className={`${ACCAO} border-[#fcd116] bg-[#fcd116] text-black`}>
                      Ligar
                    </a>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.nome}, ${e.localizacao}`)}`} target="_blank" rel="noopener noreferrer" className={ACCAO}>
                      Ver no mapa
                    </a>
                    <a href={e.pagina.endereco} target="_blank" rel="noopener noreferrer" className={ACCAO}>
                      {e.pagina.nome}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Rodape />
    </>
  );
}
