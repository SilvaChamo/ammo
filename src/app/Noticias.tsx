import Image from "next/image";
import Link from "next/link";
import { dia, imagemDaNoticia, mesEAno, type Noticia, NOTICIAS } from "./dados-noticias";

// Uma notícia por linha: a data em grande, o texto e a imagem pequena. No telemóvel o texto passa para baixo.
// A linha toda abre a página de leitura.
export function CartaoDaNoticia({ n }: { n: Noticia }) {
  return (
    <article className="h-full">
      <Link href={`/noticias/${n.id}`} className="group grid h-full grid-cols-[auto_1fr] content-center items-center gap-x-4 gap-y-4 py-6 pl-4 md:gap-x-8 -outline-offset-2 hover:bg-white/10 active:bg-white/10 md:grid-cols-[11rem_1fr_15rem] md:pl-6">
        <time dateTime={n.data} className="titulo md:col-start-1 md:row-start-1">
          <span className="block text-7xl leading-none text-[#fcd116] lg:text-8xl">{dia(n)}</span>
          <span className="mt-2 block text-lg">{mesEAno(n)}</span>
        </time>
        <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
          <h3 className="text-base font-bold group-hover:text-[#fcd116] group-active:text-[#fcd116] md:text-xl">{n.titulo}</h3>
          <p className="mt-2 max-w-2xl text-nota text-neutral-300">{n.resumo}</p>
        </div>
        <Image src={imagemDaNoticia(n)} alt="" width={480} height={300} unoptimized className="col-start-2 row-start-1 aspect-[16/10] w-full rounded-lg border border-white/20 object-cover md:col-start-3" />
      </Link>
    </article>
  );
}

export default function Noticias() {
  return (
    <ul className="border-b border-white/15">
      {NOTICIAS.map((n) => (
        <li key={n.id} className="border-t border-white/15 odd:bg-white/5">
          <CartaoDaNoticia n={n} />
        </li>
      ))}
    </ul>
  );
}
