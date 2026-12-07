// Dados de demonstração do painel do artista: o Mr. Bow é o artista exemplar até o painel ligar aos dados reais.
// Foto: ainda não está na pasta do projecto; quando existir, põe-se o caminho em `foto` (ex.: "/artistas/mr-bow.jpg").

export const ARTISTA_EXEMPLO = {
  nome: "Mr. Bow",
  atividade: "Afro pop e marrabenta",
  provincia: "",
  foto: "/mr-bow.png" as string | null,
  redes: [] as string[],
};

export const ESTATISTICAS = [
  { nome: "Saldo disponível", valor: "12 450 MT", nota: "Pode levantar para o seu número móvel." },
  { nome: "Reproduções", valor: "3 280", nota: "Nos últimos 30 dias." },
  { nome: "Vendas", valor: "41", nota: "Faixas e álbuns vendidos este mês." },
  { nome: "Eventos", valor: "2", nota: "Participações marcadas para os próximos 60 dias." },
  { nome: "Quota", valor: "Em dia", nota: "Próxima cobrança a 1 de janeiro." },
  { nome: "Seguro", valor: "Ativo", nota: "Certificado válido até 31 de dezembro de 2027." },
];

// Catálogo do Mr. Bow, tal como está no site (faixas.json e catalogo.ts).
// `ano` vem da data do ficheiro no site; `descricao` fica vazia até a associação a escrever.
export const ALBUNS = [
  { id: "story-of-my-life", capa: "/capas/story-of-my-life.webp", titulo: "Story of My Life", ano: "2020", faixas: 17, genero: "Afro Pop", descricao: "" },
  { id: "mr-romantic", capa: "/capas/mr-romantic.webp", titulo: "Mr. Romantic", ano: "2017", faixas: 1, genero: "Marrabenta", descricao: "" },
];

export const SINGLES = [
  { titulo: "Va Navela", ano: "2022", genero: "Afro Pop", segundos: 318, video: "W276kT7uMao" },
  { titulo: "Ni Lava Wena", ano: "2022", genero: "Afro Pop", segundos: 289, video: "" },
  { titulo: "Lhe Mata", ano: "2019", genero: "Marrabenta", segundos: 260, video: "" },
];

export const DUETOS = [
  { titulo: "Moçambique Anima", com: "Awilo Longomba", ano: "", video: "_crVajIlmYk" },
  { titulo: "Safadinha", com: "Ziqo", ano: "", video: "1vr_ZwnxCgg" },
  { titulo: "Hi Good (Estamos Bem)", com: "Marllen", ano: "2019", video: "" },
];

export const VIDEOS = [
  { id: "_crVajIlmYk", titulo: "Moçambique Anima", artista: "Mr. Bow com Awilo Longomba", data: "29/04/2026", plataforma: "YouTube" },
  { id: "gUj6XUuaNfw", titulo: "I'll Be Waiting", artista: "Mr. Bow", data: "28/07/2026", plataforma: "YouTube" },
  { id: "E8ygAuWBQJ4", titulo: "Não Há Volta", artista: "Mr. Bow", data: "29/11/2026", plataforma: "YouTube" },
];

export const AVISOS = [
  { id: 1, titulo: "Quota de dezembro por pagar", nota: "Pague pelo M-Pesa, e-Mola ou mKesh até 15 de dezembro." },
  { id: 2, titulo: "Repasse de novembro disponível", nota: "O valor entra na sua carteira na próxima sexta-feira." },
  { id: 3, titulo: "Seguro renova em janeiro", nota: "O prémio é cobrado junto com a quota." },
  { id: 4, titulo: "Música em validação", nota: "A associação e a SOMAS estão a verificar os dados de autoria." },
];
