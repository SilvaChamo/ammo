import Image from "next/image";
import Link from "next/link";
import Icone, { ICONES } from "./Icone";

// Posições em percentagem de um quadro de 600×530: arco de raio 274 e centro em (300, 320).
const ATALHOS = [
  { nome: "Bandas", href: "/bandas", icone: "bandas", cor: "#007a5e", x: "12.2%", y: "31.5%", largura: "8%" },
  { nome: "Estúdios", href: "/estudios", icone: "estudios", cor: "#b3122e", x: "30%", y: "13.9%", largura: "9.5%" },
  { nome: "Eventos", href: "/eventos", icone: "eventos", cor: "#a66a00", x: "70%", y: "13.9%", largura: "9.5%" },
  { nome: "Novidades", href: "/#novidades", icone: "novidades", cor: "#1f4e9c", x: "87.8%", y: "31.5%", largura: "8%" },
] as const;

// shortcut: venda de produtos e apoio dos fãs ainda não têm página própria; levam à inscrição até existirem.
const SERVICOS_APOIO = [
  { titulo: "Produtos oficiais", texto: "Venda e promova os seus produtos junto com a sua música." },
  { titulo: "Concertos e festivais", texto: "Divulgue as datas, para os fãs não faltarem." },
  { titulo: "Apoio dos fãs", texto: "Receba contribuições dos ouvintes, também para as causas que apoia." },
  { titulo: "Seguro de vida", texto: "Protecção para si e para quem depende de si." },
];

const PILULA = "absolute flex h-10 -translate-y-1/2 items-center gap-3 rounded-full bg-white pr-1.5 pl-4 text-[13px] text-neutral-900 shadow-lg shadow-black/50 hover:opacity-90 sm:h-12";
const SETA_PILULA = "grid h-7 w-7 place-items-center rounded-full bg-neutral-200 sm:h-8 sm:w-8";

export default function Apoio() {
  return (
    <section aria-labelledby="apoio" className="relative overflow-hidden bg-[#181818] px-6 py-20">
      <div className="mx-auto grid max-w-miolo items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 id="apoio" className="text-3xl font-extrabold lg:text-5xl">
            Amplie o seu negócio com os{" "}
            <span className="bg-[linear-gradient(90deg,#00e08a,#fcd116_55%,#ff3b57)] bg-clip-text text-transparent">serviços da associação</span>
          </h2>
          <p className="mt-4 max-w-xl text-nota text-neutral-300">
            Há muitas maneiras de ganhar como artista. A AMMO apoia o músico para além da reprodução e do download.
          </p>
          <ul className="mt-8 grid gap-[22px] sm:grid-cols-2">
            {SERVICOS_APOIO.map((s) => (
              <li key={s.titulo}>
                <h3 className="text-xl font-bold">{s.titulo}</h3>
                <p className="mt-2 text-nota text-neutral-400">{s.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[600/530] w-full max-w-[600px]">
          <svg viewBox="0 0 600 530" fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full [mask-image:linear-gradient(black_50%,transparent_78%)]">
            <defs>
              <linearGradient id="arco" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="570" y2="0">
                <stop stopColor="#00e08a" />
                <stop offset="0.5" stopColor="#fcd116" />
                <stop offset="1" stopColor="#ff3b57" />
              </linearGradient>
            </defs>
            <path d="M35.3 390.9A274 274 0 0 1 247.7 51M352.3 51A274 274 0 0 1 564.7 390.9" stroke="url(#arco)" strokeWidth="2.5" opacity="0.7" />
          </svg>

          <div className="absolute top-[23%] left-[17%] aspect-square w-[66%] overflow-hidden rounded-full">
            <Image src="/destaques/proteccao-do-artista.jpg" alt="Músico sentado na rua com o seu instrumento" fill sizes="(min-width: 64rem) 640px, 110vw" className="object-cover object-[35%_center]" />
          </div>

          <Link href="/sons-de-mocambique" aria-label="Música" title="Música" className="absolute top-[8.7%] left-1/2 w-[15%] -translate-x-1/2 -translate-y-1/2 hover:opacity-85">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-full">
              <defs>
                <linearGradient id="nota" gradientUnits="userSpaceOnUse" x1="3" y1="0" x2="21" y2="0">
                  <stop stopColor="#00e08a" />
                  <stop offset="0.55" stopColor="#fcd116" />
                  <stop offset="1" stopColor="#ff3b57" />
                </linearGradient>
              </defs>
              <path d={ICONES.musica} stroke="url(#nota)" />
            </svg>
          </Link>
          {ATALHOS.map((a) => (
            <Link
              key={a.nome}
              href={a.href}
              aria-label={a.nome}
              title={a.nome}
              style={{ left: a.x, top: a.y, width: a.largura }}
              className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white hover:opacity-85"
            >
              <Icone nome={a.icone} cor={a.cor} className="w-3/5" />
            </Link>
          ))}

          <Link href="/inscricao" className={`${PILULA} top-[59%] left-0`}>
            <Icone nome="musica" className="h-4 w-4" />
            Venda os seus produtos oficiais
            <span className={SETA_PILULA}>
              <Icone nome="seta" className="h-4 w-4" />
            </span>
          </Link>
          <Link href="/eventos" className={`${PILULA} top-[77%] right-0`}>
            Divulgue um concerto…
            <span className={SETA_PILULA}>
              <Icone nome="seta" className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
      <Link href="/inscricao" aria-label="Quero aderir" title="Quero aderir" className="absolute right-6 bottom-6 grid h-12 w-12 place-items-center rounded-full bg-[#1f4e9c] hover:opacity-85">
        <Icone nome="mais" className="h-6 w-6" />
      </Link>
    </section>
  );
}
