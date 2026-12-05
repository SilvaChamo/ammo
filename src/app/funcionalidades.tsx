import type { ReactNode } from "react";
import Icone, { NomeDoIcone } from "./Icone";
import Image from "next/image";

export const FUNCIONALIDADES = [
  {
    id: "divulgar",
    foto: "upimNo_kgVk",
    descricao: "Publique singles, EP, álbuns, duetos e featurings num só perfil e leve cada obra a mais ouvintes. O catálogo é pensado para Moçambique, com várias qualidades de áudio para poupar dados e download para ouvir sem internet.",
    atalho: "Divulgue a sua música",
    titulo: "Leve a sua música mais longe",
    texto: "Um catálogo pensado para Moçambique, onde cada obra tem o nome de quem a criou.",
    pontos: [
      "Singles, EP, álbuns, duetos e featurings num só perfil",
      "Várias qualidades de áudio, para poupar dados",
      "Download para ouvir sem internet",
      "Partilha de cada música com um toque",
    ],
    painel: ["Single", "EP", "Álbum", "Featuring"],
    cor: "bg-[#007a5e]",
    borda: "border-[#007a5e]",
  },
  {
    id: "fas",
    foto: "gUj6XUuaNfw",
    descricao: "Conte o seu percurso e dê ao público razões para voltar. No seu perfil, os fãs conhecem o seu historial, gostam, comentam e partilham cada música e acompanham os concertos e espectáculos que anunciar.",
    atalho: "Aproxime-se dos fãs",
    titulo: "Aproxime-se de quem sempre te escuta",
    texto: "Conte o seu percurso e dê ao público razões para voltar.",
    pontos: [
      "Perfil com o seu historial e as suas actividades",
      "Gostar, comentar e partilhar em cada música",
      "Concertos e espectáculos anunciados no perfil",
      "Lista de bandas e de estúdios de gravação",
    ],
    painel: ["Gostar", "Comentar", "Partilhar", "Seguir a agenda"],
    cor: "bg-[#b3122e]",
    borda: "border-[#b3122e]",
  },
  {
    id: "ganhar",
    foto: "uV053wcd5vc",
    descricao: "Receba e pague pelo telemóvel, sem filas e com recibo. Venda músicas e bilhetes para eventos com M-Pesa, e-Mola ou mKesh, receba os repasses no seu número móvel e conte com um seguro de vida para artistas.",
    atalho: "Ganhe com a sua arte",
    titulo: "Transforme a sua arte em rendimento",
    texto: "Receba e pague pelo telemóvel, sem filas e com recibo.",
    pontos: [
      "Pagamentos por M-Pesa, e-Mola e mKesh",
      "Venda de músicas e de bilhetes para eventos",
      "Repasses automáticos para o seu número móvel",
      "Seguro de vida para artistas",
    ],
    painel: ["M-Pesa", "e-Mola", "mKesh", "Recibo digital"],
    cor: "bg-[#a66a00]",
    borda: "border-[#a66a00]",
  },
  {
    id: "publico",
    foto: "_crVajIlmYk",
    descricao: "Números claros para decidir o próximo lançamento e confirmar o que lhe é devido. Veja as reproduções e vendas de cada música, consulte o saldo e o extracto da carteira e abra os relatórios a qualquer momento.",
    atalho: "Conheça o seu público",
    titulo: "Saiba o que o seu público ouve",
    texto: "Números claros para decidir o próximo lançamento e confirmar o que lhe é devido.",
    pontos: [
      "Reproduções e vendas por cada música",
      "Carteira com saldo e extracto",
      "Relatórios disponíveis a qualquer momento",
      "Dados de utilização para a gestão dos direitos de autor",
    ],
    painel: ["Reproduções", "Vendas", "Saldo", "Extracto"],
    cor: "bg-[#1f4e9c]",
    borda: "border-[#1f4e9c]",
  },
];

// O ícone de cada linha dos painéis.
const ICONE_DA_LINHA: Record<string, NomeDoIcone> = {
  Single: "musica", EP: "disco", Álbum: "albuns", Featuring: "bandas",
  Gostar: "gostar", Comentar: "comentar", Partilhar: "partilhar", "Seguir a agenda": "eventos",
  "M-Pesa": "telemovel", "e-Mola": "carteira", mKesh: "cartao", "Recibo digital": "recibo",
  Reproduções: "tocar", Vendas: "vendas", Saldo: "carteira", Extracto: "extracto",
};

// Cores dos ícones dos painéis, uma por linha.
const CORES_DOS_ICONES = ["#007a5e", "#b3122e", "#a66a00", "#1f4e9c"];

// Bloco de um serviço: usado na página inicial e na página própria.
export function Funcionalidade({
  f,
  inverter = false,
  colorido = false,
  Titulo = "h2",
  children,
}: {
  f: (typeof FUNCIONALIDADES)[number];
  inverter?: boolean;
  colorido?: boolean;
  Titulo?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-miolo items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div aria-hidden="true" className={`relative min-w-0 overflow-hidden rounded-2xl p-8 lg:p-12 ${inverter ? "lg:order-2" : ""}`}>
        {/* Foto ao fundo, com a cor da secção por cima. */}
        <Image src={`https://i.ytimg.com/vi/${f.foto}/maxresdefault.jpg`} alt="" fill unoptimized className="scale-125 object-cover" />
        <div className={`${f.cor} absolute inset-0 opacity-60`} />
        <ul className="relative space-y-3 text-base">
          {f.painel.map((linha, n) => (
            <li key={linha} className="flex items-center gap-4 rounded-xl bg-black/35 p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/90 text-neutral-900">
                <Icone nome={ICONE_DA_LINHA[linha]} cor={colorido ? CORES_DOS_ICONES[n] : undefined} className="h-4 w-4" />
              </span>
              <span className="flex-1 font-bold">{linha}</span>
              <span className="h-2 rounded-full bg-white/50" style={{ width: 96 - n * 18 }} />
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">
        <Titulo className="text-3xl font-extrabold lg:text-5xl">{f.titulo}</Titulo>
        <p className="mt-4 max-w-lg text-neutral-300">{f.descricao}</p>
        <ul className="mt-6 space-y-3 text-sm">
          {f.pontos.map((ponto) => (
            <li key={ponto} className="flex gap-3">
              {/* Bola cheia com visto, como nas listas do Spotify for Artists. */}
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="mt-0.5 shrink-0 text-[#fcd116]">
                <circle cx="8" cy="8" r="8" fill="currentColor" />
                <path d="M4.5 8.2l2.4 2.4 4.6-4.9" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {ponto}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}
