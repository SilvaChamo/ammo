import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CabecalhoDePerfil from "../../CabecalhoDePerfil";
import { BOTAO, Cabecalho, Rodape, Seta } from "../../Moldura";
import { obterEventos } from "../obter";
import { meticais, porExtenso, quando } from "../formatos";
import Compra from "./Compra";

export async function generateStaticParams() {
  return (await obterEventos()).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/eventos/[id]">): Promise<Metadata> {
  const { id } = await params;
  const e = (await obterEventos()).find((x) => x.id === id);
  return { title: e ? `${e.titulo} | AMMO` : "AMMO", description: e?.descricao };
}

// O endereço é lido dentro do Suspense, para a navegação até aqui ser imediata.
export default function PaginaDoEvento({ params }: PageProps<"/eventos/[id]">) {
  return (
    <>
      <Cabecalho base="/" />
      <Suspense fallback={<main className="min-h-screen bg-[#181818]" />}>
        <Conteudo params={params} />
      </Suspense>
      <Rodape />
    </>
  );
}

async function Conteudo({ params }: Pick<PageProps<"/eventos/[id]">, "params">) {
  const { id } = await params;
  const eventos = await obterEventos();
  const e = eventos.find((x) => x.id === id);
  if (!e) notFound();
  const outros = eventos.filter((x) => x.id !== e.id && x.data >= e.data).slice(0, 3);
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.local}, ${e.cidade}`)}`;

  return (
    <>
      {/* O cabeçalho leva o título do evento: lê-se o endereço aqui dentro. */}
      <CabecalhoDePerfil titulo={e.titulo} subtitulo={`${e.seccao} · ${e.descricao}`} voltar={{ href: "/eventos", texto: "Voltar aos eventos" }} />
    <main className="min-h-[60vh] bg-[#181818] px-6 pb-16 pt-[22px]">
      <article className="mx-auto max-w-miolo">
        <div className="grid items-start gap-[22px] lg:grid-cols-[1fr_22rem]">
          <div>
            <figure>
              <Image src={e.imagem} alt="" width={1280} height={720} unoptimized className="aspect-video w-full rounded-lg border border-white/20 object-cover" />
              <figcaption className="mt-2 text-xs text-neutral-400">{e.legenda}</figcaption>
            </figure>

            <h2 className="mt-10 text-2xl">Artistas convidados</h2>
            <ul className="mt-3">
              {e.artistas.map((a) => (
                <li key={a} className="px-3 py-2 text-nota odd:bg-white/10">
                  {a}
                </li>
              ))}
            </ul>

            {e.precos.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl">Preços</h2>
                <table className="mt-3 w-full text-left text-[13px]">
                  <thead>
                    <tr className="text-[15px]">
                      <th scope="col" className="px-3 py-2">Categoria</th>
                      <th scope="col" className="px-3 py-2 text-right">Preço</th>
                    </tr>
                  </thead>
                  <tbody>
                    {e.precos.map((p) => (
                      <tr key={p.nome} className="odd:bg-white/10">
                        <th scope="row" className="px-3 py-2 font-normal">{p.nome}</th>
                        <td className="px-3 py-2 text-right font-bold">{meticais(p.valor)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            {e.notas.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl">A saber antes de ir</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-nota text-neutral-300">
                  {e.notas.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </>
            )}
        {outros.length > 0 && (
          <>
            <h2 className="mt-10 text-2xl">A seguir</h2>
            <ul className="mt-4 border-b border-white/15">
              {outros.map((o) => (
                <li key={o.id} className="border-t border-white/15 odd:bg-white/10">
                  <Link href={`/eventos/${o.id}`} className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 hover:text-[#fcd116]">
                    <span className="text-nota font-bold">{o.titulo}</span>
                    <span className="text-xs text-neutral-400">
                      {porExtenso(o.data)} · {o.cidade}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <Link href="/eventos#bilheteira" className={`${BOTAO} mt-8 bg-[#fcd116] text-black`}>
          Ver a bilheteira
          <Seta />
        </Link>
          </div>

          <aside className="rounded-lg border border-white/15 bg-black p-5 lg:sticky lg:top-28">
            {e.exemplo && <p className="mb-4 w-fit rounded bg-white px-2 py-0.5 text-xs font-bold text-black">Evento de exemplo</p>}
            <dl className="space-y-4 text-nota">
              {[
                ["Data", quando(e)],
                ["Hora", e.hora],
                ["Local", `${e.local}, ${e.cidade} (${e.provincia})`],
                ["Lotação", e.lotacao ?? "Por anunciar"],
                ["Promotor", e.promotor],
                ...(e.contacto ? [["Contacto", e.contacto]] : []),
              ].map(([nome, valor]) => (
                <div key={nome}>
                  <dt className="font-bold text-[#fcd116]">{nome}</dt>
                  <dd className="text-neutral-300 [overflow-wrap:anywhere]">{valor}</dd>
                </div>
              ))}
            </dl>
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-nota underline hover:text-[#fcd116]">
              Ver no mapa
            </a>
            <div className="mt-5 border-t border-white/15 pt-5">
              <Compra evento={e} />
            </div>
            {e.fonte && (
              <p className="mt-4 text-xs text-neutral-400">
                Fonte:{" "}
                <a href={e.fonte.endereco} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  {e.fonte.nome}
                </a>
              </p>
            )}
          </aside>
        </div>

      </article>
    </main>
    </>
  );
}
