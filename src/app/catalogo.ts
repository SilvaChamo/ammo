// Exemplos que estão no YouTube, nas categorias do plano. Falta cada artista confirmar o que fica no catálogo.
import { MAIS_VIDEOS, VIDEOS } from "./lista-videos";
import { SO_AUDIO } from "./so-audio";

// seguintes: o resto de um álbum ou EP.
// zoom e foco: para as capas com barras pretas encherem o cartão (usa a capa grande do YouTube).
export type Musica = { id: string; titulo: string; artista: string; seguintes?: string; zoom?: number; foco?: string };

export const slug = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const CATEGORIAS = ["Álbuns", "EP", "Singles", "Duetos", "Featuring"] as const;
type Categoria = (typeof CATEGORIAS)[number];

export const MUSICAS: Record<Categoria, Musica[]> = {
  Álbuns: [
    { id: "xKhzFxSAcKg", titulo: "Nwahulwana", artista: "Wazimbo e Orchestra Marrabenta Star", seguintes: "list=OLAK5uy_k7ROEc_h1CJLAD57gzDo79u_SW-rAbWlI" },
    { id: "td5AR8c8Izc", titulo: "Vuka África", artista: "Mingas", seguintes: "list=PLmfkZyUdm_2RAErZOM4Znhvc8glLXMJqO" },
    { id: "9Njrgttrs2s", titulo: "Kudumba", artista: "Ghorwane", seguintes: "list=PLoLsaiEsc6pUbHxWQH3DiL8h3Db_PLzLs" },
  ],
  EP: [
    { id: "Xuq_Q2QQ738", titulo: "Timintsu Ta Vulavula", artista: "Leia Nhambe", seguintes: "playlist=UEDmaI9t7rE,wbZ_uBlzQB4,0J1Zu5b3vLo" },
    { id: "5IVJTo-8Rjg", titulo: "Áurea", artista: "Denilson Manhique e Melony" },
    { id: "oTslYs-dEBE", titulo: "Ai De Ti", artista: "Denilson Manhique e Melony" },
    { id: "of42XikTO-U", titulo: "Sara", artista: "Denilson Manhique e Melony" },
    { id: "fyOsCya4k2Q", titulo: "Afrodite", artista: "Denilson Manhique" },
  ],
  Singles: [
    { id: "hFL2wtnTSAU", titulo: "Obra de Arte", artista: "Denilson Manhique" },
    { id: "RZJID1F0Gds", titulo: "Hiyavawela", artista: "Nelson Tivane" },
    { id: "dTufgpX6sQA", titulo: "Aprendeste Aonde?", artista: "Assa Matusse" },
    { id: "jYvNnREhI7w", titulo: "Sonhos Molhados", artista: "Celso Notiço" },
    { id: "zCYg_f0W5-U", titulo: "Famba Kwatsi", artista: "Nordino Chambal" },
    { id: "nFarwIYUYlY", titulo: "Etwila Exeni", artista: "Eyuphuro" },
  ],
  Duetos: [
    { id: "oTslYs-dEBE", titulo: "Ai De Ti", artista: "Denilson Manhique e Melony" },
    { id: "dq-seM5EU4o", titulo: "Não Aguento Contigo", artista: "Denilson Manhique e Melony" },
    { id: "VQb5xxfKcqY", titulo: "Marrabenta e Memórias", artista: "Narciso Macuácua e João Cossa" },
    { id: "of42XikTO-U", titulo: "Sara", artista: "Denilson Manhique e Melony" },
  ],
  Featuring: [
    { id: "_crVajIlmYk", titulo: "Moçambique Anima", artista: "Mr. Bow com Awilo Longomba" },
    { id: "ltuEI5hQweM", titulo: "Niti Phina", artista: "Liloca com Nelson Tivane" },
    { id: "1vr_ZwnxCgg", titulo: "Safadinha", artista: "Mr. Bow com Ziqo" },
    { id: "j9oAerO8P9U", titulo: "Xitsungu", artista: "Fermon Mondlane com Stewart Sukuma" },
    { id: "waSTNY2DYsY", titulo: "Mama's Baby", artista: "Nelson Tivane com Makhadzi" },
    { id: "pbu6zffdvRw", titulo: "Seletela", artista: "Classic Nova com Justino Ubakka" },
  ],
};

type Artista = {
  nome: string;
  albuns: { titulo: string; faixas: [id: string, titulo: string][] }[];
  outras: Partial<Record<Categoria, Musica[]>>;
  videos: Musica[];
};

export const ARTISTAS: Record<string, Artista> = {
  wazimbo: {
    nome: "Wazimbo",
    albuns: [
      {
        titulo: "Nwahulwana",
        faixas: [
          ["EiHifOd83-A", "Nwahulwana"],
          ["xKhzFxSAcKg", "Parabéns"],
          ["-tjCIwCwAQU", "Magumba"],
          ["ov-FUTkSlVo", "Nhimba Ya Dota"],
          ["hlsPpbBCQ8A", "Sapateiro"],
          ["3-FAC4g5kYs", "Piquenique"],
          ["WXgJvupC9Ow", "Djika"],
          ["SDwtgjxicb4", "Alirandzo"],
          ["XhWwij6U2eQ", "Sobremesa"],
          ["fw-_jAtJg_s", "Djomela"],
        ],
      },
    ],
    outras: {
      Duetos: [
        { id: "397NOHkoyCU", titulo: "Valha", artista: "Wazimbo e Med Level" },
      ],
      Featuring: [
        { id: "cX3FN24pSkk", titulo: "Nwahulwana", artista: "Otis Sax com Wazimbo" },
        { id: "dl167IL8wQU", titulo: "Koma Yesu Swi Ta Lunga", artista: "Dj A D com Wazimbo" },
      ],
    },
    videos: [
      { id: "FOskk0xlUG0", titulo: "Nwahulwana", artista: "Wazimbo" },
      { id: "eMHSo_lSz7E", titulo: "Garden Sessions", artista: "Wazimbo" },
      { id: "LlT6DDx-3SU", titulo: "Concerto ao Vivo", artista: "Wazimbo" },
      { id: "dl167IL8wQU", titulo: "Koma Yesu Swi Ta Lunga", artista: "Dj A D com Wazimbo" },
    ],
  },
  mingas: {
    nome: "Mingas",
    albuns: [
      {
        titulo: "Vuka África",
        faixas: [
          ["td5AR8c8Izc", "Ndzumba"],
          ["D-u8FC6t7aM", "A Nkama wa hi Siya"],
          ["wTAZYW6WoGo", "Mamana"],
          ["Yf0TS15GZ2E", "Uta Ti Sola"],
          ["mkeWLNeQe9k", "Nwananga"],
          ["eY3BIMlmBns", "Vuka África"],
          ["bEJ96IBHcdU", "Klonipho"],
          ["4G0jfmq2UN4", "Hoya Hoya"],
          ["Qu-_4BTwOJM", "Katanga"],
          ["M8K89rU-jGY", "O Pôr do Sol"],
          ["o1n1ql_mX_0", "Tiyisso Djaha"],
          ["mHCLaoKHZb4", "Xini Xiku Klupaku"],
          ["MM04oLZlanI", "Djakuta"],
        ],
      },
      {
        titulo: "Vhumela",
        faixas: [
          ["z9xFXFWkiAk", "Na Wene"],
          ["a79zICl6xjE", "Khululeko"],
          ["AKwNKF6zXDo", "Vhumela"],
          ["CmqiGm-QN6k", "Nengela"],
          ["vFY8mJjtrIc", "Só Com Camisinha"],
          ["CThs4F6TA4s", "Rwadna"],
          ["wsmh_H7CBck", "Kadya"],
          ["tXW36uSTTwU", "Nyandhayeyo"],
          ["F76uh1v27ok", "Redondo"],
          ["CdM6KcC8L4g", "Nwêti"],
          ["OwN6Z0d2AGM", "Mathapa"],
          ["uEEpOgm5Hbs", "Ma Poison"],
          ["DXVWqTLkkjc", "A Va Saty Va Lomu"],
          ["8RbXKVDY5L4", "Malungelo"],
        ],
      },
    ],
    outras: {
    },
    videos: [
      { id: "oa9CxntpW6w", titulo: "Garden Sessions", artista: "Mingas" },
      { id: "odv79EiGGSA", titulo: "Xikongolotana", artista: "Mingas" },
      { id: "7iWuHgSc7oE", titulo: "Ava Sati Va Lomu, ao Vivo", artista: "Mingas" },
      { id: "EUQsXHCeBQk", titulo: "Aliranzo", artista: "Mingas" },
    ],
  },
  ghorwane: {
    nome: "Ghorwane",
    albuns: [
      {
        titulo: "Kudumba",
        faixas: [
          ["9Njrgttrs2s", "U Yo Mussiya Kwini"],
          ["uWjYFQ1BzWs", "Txongola"],
          ["sRi6ozHHCHo", "Salabude"],
          ["h8GnAIRwx_0", "Vhory"],
          ["zsDOvSKcW30", "Massotcha"],
          ["V8t_f4SZQEk", "Pim-Pam-Pum"],
          ["vxhEWO4kMM4", "Xizambiza"],
          ["YVg78iwUXfs", "Progresso"],
          ["JSSom7QWNRI", "Sathani"],
          ["BkM2MYZ0iSU", "Mamba Ya Malepfu"],
        ],
      },
    ],
    outras: {
      Singles: [
        { id: "r90XWtaSq80", titulo: "Majurugenta", artista: "Ghorwane" },
        { id: "WHwgDpNYVv4", titulo: "Xikangalafula", artista: "Ghorwane" },
      ],
      Featuring: [
        { id: "QENucypdwPY", titulo: "Mussakaze", artista: "Ghorwane com Dj Ardiles" },
      ],
    },
    videos: [
      { id: "aYQqKAVii24", titulo: "Ao Vivo no FMM Sines 2023", artista: "Ghorwane" },
      { id: "FGnfxpnbNlg", titulo: "Terehumba, ao Vivo", artista: "Ghorwane" },
      { id: "r90XWtaSq80", titulo: "Majurugenta", artista: "Ghorwane" },
    ],
  },
};

// shortcut: escolhidos à mão e por confirmar pela associação; quando houver base de dados, vêm de lá.
// O do John Goo é um áudio oficial com a capa parada; entra por pedido.
export const NOVOS_TALENTOS: Musica[] = [
  { id: "WjJg9F6bDX4", titulo: "Mamana wa Márcio", artista: "John Goo", zoom: 1.79, foco: "50% 35%" },
  { id: "EhF4h_kkSI8", titulo: "Tsaka", artista: "Two Ell", zoom: 1.08 },
  { id: "prCYgmaQQkU", titulo: "Utayivona", artista: "Mr Xikheto", zoom: 1.29 },
  { id: "-zSe-mb-vzI", titulo: "Moçambique Wagaca", artista: "Puto Djona", zoom: 1 },
];

// Os vídeos pela data de publicação no YouTube, o mais novo primeiro; sem data, no fim.
export const RECENTES: Musica[] = VIDEOS.filter((v) => !SO_AUDIO.has(v.id)).sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""));

// Todos os vídeos do site, uma vez cada um.
export const TODOS_OS_VIDEOS: Musica[] = [
  ...new Map(
    [
      ...VIDEOS,
      ...NOVOS_TALENTOS,
      ...Object.values(ARTISTAS).flatMap((a) => a.videos),
      ...MUSICAS.Singles,
      ...MUSICAS.Duetos,
      ...MUSICAS.Featuring,
      ...MAIS_VIDEOS,
    ].map((v) => [v.id, v]),
  ).values(),
];

// Tudo o que a página de um vídeo sabe abrir: só vídeos a sério. O que é só música (capa parada) fica de fora,
// excepto o que está nos novos talentos: abre a sua página, mas não entra nas listas nem no fundo.
export const VIDEO_POR_ID = new Map<string, Musica>(
  [...Object.values(ARTISTAS).flatMap((a) => Object.values(a.outras).flat()), ...TODOS_OS_VIDEOS, ...MUSICAS.EP]
    .filter((v) => !SO_AUDIO.has(v.id))
    .concat(NOVOS_TALENTOS)
    .map((v) => [v.id, v]),
);

export const VIDEOS_COM_IMAGEM: Musica[] = [...VIDEO_POR_ID.values()].filter((v) => !SO_AUDIO.has(v.id));
