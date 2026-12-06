// Eventos reais anunciados na internet (consultados a 6 de Dezembro de 2026) e, com «exemplo: true», eventos inventados
// para as secções sem programação encontrada. Os reais vendem no vendedor oficial: a AMMO não vende bilhetes deles.
// shortcut: lista escrita à mão; passar para base de dados com um painel que chame updateTag("eventos") ao gravar.
export const SECCOES = ["Música", "Poesia", "Dança", "Teatro", "Humor"] as const;

export type Evento = {
  id: string;
  titulo: string;
  seccao: (typeof SECCOES)[number];
  data: string; // AAAA-MM-DD
  fim?: string;
  hora: string;
  local: string;
  cidade: string;
  provincia: string;
  descricao: string;
  artistas: string[];
  promotor: string;
  contacto?: string;
  precos: { nome: string; valor: number }[];
  lotacao?: string;
  notas: string[];
  venda: { tipo: "externa"; nome: string; endereco: string } | { tipo: "local"; texto: string } | { tipo: "ammo" } | { tipo: "informacao" };
  imagem: string;
  legenda: string;
  fonte?: { nome: string; endereco: string };
  exemplo?: true;
};

const miniatura = (v: string) => `https://i.ytimg.com/vi/${v}.jpg`;
const foto = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=70`;
const ILUSTRATIVA = "Fotografia ilustrativa";

const MBIRA = { local: "Centro Cultural M'Bira, Av. Maguiguana, 710", cidade: "Maputo", provincia: "Maputo Cidade" };
const DE_EXEMPLO = { promotor: "AMMO (evento de exemplo)", venda: { tipo: "ammo" }, legenda: ILUSTRATIVA, exemplo: true } as const;
const NOTAS_DE_EXEMPLO = ["Evento inventado para mostrar como a bilheteira funciona. Não vai realizar-se.", "Os bilhetes são de demonstração e não dão entrada."];

export const EVENTOS: Evento[] = [
  {
    id: "aly-keita-trio",
    titulo: "Aly Keïta Trio",
    seccao: "Música",
    data: "2026-12-11",
    hora: "20h00",
    local: "Centro Cultural Franco-Moçambicano, Sala Grande",
    cidade: "Maputo",
    provincia: "Maputo Cidade",
    descricao: "Concerto do trio de Aly Keïta, tocador de balafon, na Sala Grande do Franco-Moçambicano.",
    artistas: ["Aly Keïta Trio"],
    promotor: "Centro Cultural Franco-Moçambicano",
    precos: [],
    notas: ["Confirme o preço e a hora junto do Franco-Moçambicano antes de sair de casa."],
    venda: { tipo: "local", texto: "Bilhetes à venda no Centro Cultural Franco-Moçambicano a partir de 9 de Dezembro." },
    imagem: miniatura("BSiTC5ko40o/maxresdefault"),
    legenda: "Vídeo de Aly Keïta no YouTube",
    fonte: { nome: "The Rio Times", endereco: "https://www.riotimesonline.com/what-to-do-in-maputo-in-december-2026/" },
  },
  {
    id: "assa-matusse-eu-sou-tia",
    titulo: "Assa Matusse ao vivo: «Eu Sou Tia»",
    seccao: "Música",
    data: "2026-12-20",
    hora: "13h00",
    local: "Conselho Municipal da Matola",
    cidade: "Matola",
    provincia: "Maputo Província",
    descricao: "Assa Matusse em concerto ao vivo na Matola, com bilhetes de adulto e de criança.",
    artistas: ["Assa Matusse"],
    promotor: "Chitara Sound, Lda",
    contacto: "848902300 · comercial@chitarasound.co.mz",
    precos: [
      { nome: "Adulto", valor: 1000 },
      { nome: "Criança", valor: 500 },
    ],
    notas: [],
    venda: { tipo: "externa", nome: "Bilhetes Online", endereco: "https://www.bilhetesonline.co.mz/#/evento/show/9d43a7b7-feee-4bcb-8e9b-85c90ed1f705" },
    imagem: miniatura("Uoge9_D6sGE/maxresdefault"),
    legenda: "Vídeo de Assa Matusse no YouTube",
  },
  {
    id: "mozbeat-fest",
    titulo: "MozBeat Fest 2026–2027",
    seccao: "Música",
    data: "2026-12-27",
    fim: "2027-01-02",
    hora: "Entrada a partir das 22h00 de 27 de Dezembro",
    local: "Mozambeat Motel, praia do Tofo",
    cidade: "Tofo",
    provincia: "Inhambane",
    descricao: "Festival de passagem de ano na praia do Tofo.",
    artistas: ["Programa publicado pelo organizador"],
    promotor: "MozBeat Fest",
    contacto: "+258 87 761 7434 · moztickets@feelcom.co.mz",
    precos: [
      { nome: "Passe geral (festival completo)", valor: 2552 },
      { nome: "Só 1 de Janeiro", valor: 1740 },
    ],
    notas: ["Entradas de 27 de Dezembro, às 22h00, até 2 de Janeiro.", "Há reembolso se o festival for cancelado."],
    venda: { tipo: "externa", nome: "MozTickets", endereco: "https://moz.life/moztickets/produit/mozbeat-fest-2026-2027-passe-geral-festival-completo/" },
    imagem: foto("photo-1524368535928-5b5e00ddc76b"),
    legenda: ILUSTRATIVA,
  },
  {
    id: "all-white-reveillon-vilankulos",
    titulo: "All White Réveillon em Vilankulos",
    seccao: "Música",
    data: "2026-12-31",
    hora: "16h00",
    local: "Vilankulos",
    cidade: "Vilankulos",
    provincia: "Inhambane",
    descricao: "Passagem de ano vestida de branco (Tshunami), a partir da tarde.",
    artistas: ["Programa a confirmar"],
    promotor: "Armando Pedro Eventos",
    precos: [],
    notas: ["O preço está na página do vendedor."],
    venda: { tipo: "externa", nome: "Bilhetes Online", endereco: "https://www.bilhetesonline.co.mz/#/evento/show/1499ca00-a25b-4bb2-8882-e8f709046bef" },
    imagem: foto("photo-1506157786151-b8491531f063"),
    legenda: ILUSTRATIVA,
  },
  {
    id: "festival-solo-de-xigubo",
    titulo: "Festival Solo de Xigubo",
    seccao: "Dança",
    data: "2027-02-27",
    hora: "A confirmar",
    local: "Polana Caniço",
    cidade: "Maputo",
    provincia: "Maputo Cidade",
    descricao: "Festival dedicado ao xigubo, a dança guerreira do sul de Moçambique.",
    artistas: ["A anunciar"],
    promotor: "A confirmar",
    precos: [],
    notas: ["Informação de agenda: confirme junto da organização."],
    venda: { tipo: "informacao" },
    imagem: foto("photo-1764670274687-ab62458d6306"),
    legenda: ILUSTRATIVA,
    fonte: { nome: "All Events", endereco: "https://allevents.in/maputo/all" },
  },
  {
    ...DE_EXEMPLO,
    ...MBIRA,
    id: "exemplo-noite-de-marrabenta",
    titulo: "Noite de Marrabenta no M'Bira",
    seccao: "Música",
    data: "2026-12-19",
    hora: "19h00",
    descricao: "Uma noite de marrabenta ao vivo no pátio do M'Bira, com pista de dança aberta.",
    artistas: ["Trio Pôr do Sol (exemplo)", "Banda Quintal (exemplo)"],
    precos: [
      { nome: "Normal", valor: 400 },
      { nome: "VIP", valor: 1000 },
    ],
    lotacao: "300 lugares",
    notas: NOTAS_DE_EXEMPLO,
    imagem: foto("photo-1514320291840-2e0a9bf2a9ae"),
  },
  {
    ...DE_EXEMPLO,
    ...MBIRA,
    id: "exemplo-versos-ao-fim-da-tarde",
    titulo: "Versos ao Fim da Tarde",
    seccao: "Poesia",
    data: "2027-01-16",
    hora: "17h00",
    descricao: "Leitura de poesia com acompanhamento de guitarra e microfone aberto no final.",
    artistas: ["Colectivo Palavra Solta (exemplo)"],
    precos: [{ nome: "Normal", valor: 150 }],
    lotacao: "80 lugares",
    notas: NOTAS_DE_EXEMPLO,
    imagem: foto("photo-1511671782779-c97d3d27a1d4"),
  },
  {
    ...DE_EXEMPLO,
    ...MBIRA,
    id: "exemplo-corpo-e-tambor",
    titulo: "Corpo e Tambor",
    seccao: "Dança",
    data: "2027-01-30",
    hora: "18h00",
    descricao: "Espectáculo de dança tradicional e contemporânea com percussão ao vivo.",
    artistas: ["Grupo Raiz em Movimento (exemplo)"],
    precos: [
      { nome: "Normal", valor: 250 },
      { nome: "Primeira fila", valor: 500 },
    ],
    lotacao: "200 lugares",
    notas: NOTAS_DE_EXEMPLO,
    imagem: foto("photo-1764670274687-ab62458d6306"),
  },
  {
    ...DE_EXEMPLO,
    ...MBIRA,
    id: "exemplo-a-casa-da-avo-rosa",
    titulo: "A Casa da Avó Rosa",
    seccao: "Teatro",
    data: "2027-02-06",
    hora: "19h00",
    descricao: "Comédia dramática sobre uma família que volta à casa da avó para decidir o que fazer dela.",
    artistas: ["Companhia da Varanda (exemplo)"],
    precos: [{ nome: "Normal", valor: 300 }],
    lotacao: "150 lugares",
    notas: NOTAS_DE_EXEMPLO,
    imagem: foto("photo-1503095396549-807759245b35"),
  },
  {
    ...DE_EXEMPLO,
    ...MBIRA,
    id: "exemplo-rir-em-maputo",
    titulo: "Rir em Maputo",
    seccao: "Humor",
    data: "2027-02-13",
    hora: "20h00",
    descricao: "Noite de humor de palco com quatro comediantes e um apresentador.",
    artistas: ["Zé das Piadas (exemplo)", "Dona Gargalhada (exemplo)"],
    precos: [
      { nome: "Normal", valor: 350 },
      { nome: "Mesa", valor: 700 },
    ],
    lotacao: "120 lugares",
    notas: NOTAS_DE_EXEMPLO,
    imagem: foto("photo-1527224857830-43a7acc85260"),
  },
];
