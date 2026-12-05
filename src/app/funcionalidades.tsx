import type { ReactNode } from "react";

export const FUNCIONALIDADES = [
  {
    id: "divulgar",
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
  },
  {
    id: "fas",
    atalho: "Aproxime-se dos fãs",
    titulo: "Aproxime-se de quem o ouve",
    texto: "Conte o seu percurso e dê ao público razões para voltar.",
    pontos: [
      "Perfil com o seu historial e as suas actividades",
      "Gostar, comentar e partilhar em cada música",
      "Concertos e espectáculos anunciados no perfil",
      "Lista de bandas e de estúdios de gravação",
    ],
    painel: ["Gostar", "Comentar", "Partilhar", "Seguir a agenda"],
    cor: "bg-[#b3122e]",
  },
  {
    id: "ganhar",
    atalho: "Ganhe com a sua arte",
    titulo: "Transforme a sua arte em rendimento",
    texto: "Receba e pague pelo telemóvel, sem filas e com recibo.",
    pontos: [
      "Pagamentos por M-Pesa, e-Mola e mKesh",
      "Venda de músicas e de bilhetes para eventos",
      "Quotas da associação pagas pelo telemóvel",
      "Seguro de vida para artistas",
    ],
    painel: ["M-Pesa", "e-Mola", "mKesh", "Recibo digital"],
    cor: "bg-[#a66a00]",
  },
  {
    id: "publico",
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
  },
];

// Bloco de um serviço: usado na página inicial e na página própria.
export function Funcionalidade({
  f,
  inverter = false,
  Titulo = "h2",
  children,
}: {
  f: (typeof FUNCIONALIDADES)[number];
  inverter?: boolean;
  Titulo?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div aria-hidden="true" className={`${f.cor} min-w-0 rounded-2xl p-8 lg:p-12 ${inverter ? "lg:order-2" : ""}`}>
        <ul className="space-y-3">
          {f.painel.map((linha, n) => (
            <li key={linha} className="flex items-center gap-4 rounded-xl bg-black/35 p-4">
              <span className="h-8 w-8 shrink-0 rounded-full bg-white/90" />
              <span className="flex-1 font-bold">{linha}</span>
              <span className="h-2 rounded-full bg-white/50" style={{ width: 96 - n * 18 }} />
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">
        <Titulo className="text-3xl font-extrabold lg:text-5xl">{f.titulo}</Titulo>
        <p className="mt-4 text-neutral-300">{f.texto}</p>
        <ul className="mt-6 space-y-3">
          {f.pontos.map((ponto) => (
            <li key={ponto} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#fcd116]" />
              {ponto}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}
