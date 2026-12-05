import Image from "next/image";

// Fotografias de licença livre da Unsplash, a trocar por fotografias da associação.
// shortcut: datas de exemplo; pôr as verdadeiras quando houver notícias.
const NOVIDADES = [
  {
    titulo: "Direitos de autor",
    data: "2026-12-05",
    dia: "05",
    mes: "Dez 2026",
    texto: "A autoria de cada obra é confirmada antes da publicação, com um processo para reclamações.",
    foto: "/destaques/direitos-de-autor.jpg",
    alt: "Músico a escrever num caderno, com a guitarra ao colo",
  },
  {
    titulo: "Eventos e bilhetes",
    data: "2026-11-24",
    dia: "24",
    mes: "Nov 2026",
    texto: "Venda de bilhetes pela internet, por SMS ou USSD, com controlo das entradas.",
    foto: "/destaques/eventos-e-bilhetes.jpg",
    alt: "Público num concerto à noite, em frente ao palco iluminado",
  },
  {
    titulo: "Protecção do artista",
    data: "2026-11-12",
    dia: "12",
    mes: "Nov 2026",
    texto: "Seguro de vida e acompanhamento dos pedidos no mesmo perfil.",
    foto: "/destaques/proteccao-do-artista.jpg",
    alt: "Músico sentado na rua com o seu instrumento",
  },
];

// Uma notícia por linha: a data em grande, o texto e a foto pequena. No telemóvel o texto passa para baixo.
export default function Noticias() {
  return (
    <div className="mt-10 border-b border-white/15">
      {NOVIDADES.map((n) => (
        <article key={n.titulo} className="grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-4 border-t border-white/15 py-6 pl-4 odd:bg-white/5 md:grid-cols-[11rem_1fr_15rem] md:pl-6">
          <time dateTime={n.data} className="titulo md:col-start-1 md:row-start-1">
            <span className="block text-7xl leading-none text-[#fcd116] lg:text-8xl">{n.dia}</span>
            <span className="mt-2 block text-lg">{n.mes}</span>
          </time>
          <div className="col-span-2 pr-4 md:col-span-1 md:col-start-2 md:row-start-1 md:pr-0">
            <h3 className="text-2xl font-bold">{n.titulo}</h3>
            <p className="mt-2 max-w-2xl text-nota text-neutral-300">{n.texto}</p>
          </div>
          <Image src={n.foto} alt={n.alt} width={1200} height={750} sizes="15rem" className="col-start-2 row-start-1 aspect-[16/10] w-40 rounded-lg border border-white/20 object-cover md:col-start-3 md:w-full" />
        </article>
      ))}
    </div>
  );
}
