// O que aparece nos mega menus de «Música» e «Vídeos».
import { CATEGORIAS, MUSICAS, RECENTES, slug } from "./catalogo";
import { SO_AUDIO } from "./so-audio";
import FAIXAS from "./sons-de-mocambique/faixas.json";

type Ligacao = { texto: string; nota?: string; href: string };
// À direita: a lista das últimas músicas ou o cartão dos vídeos recentes.
export type Mega = { titulo: string; descricao: string; categorias: Ligacao[] } & (
  | { lista: Ligacao[]; videos?: never }
  | { videos: { id: string; titulo: string; artista: string }[]; lista?: never }
);

// Álbuns ou músicas, do mais recente para trás: as faixas de um álbum contam como uma só entrada.
const recentes = new Map(
  [...FAIXAS]
    .sort((a, b) => b.data - a.data)
    .map((f) => [f.album ? `album-${slug(f.album)}` : `faixa-${f.id}`, { texto: f.album ?? f.titulo, nota: f.artista }]),
);

export const MEGA_MUSICA: Mega = {
  titulo: "Música moçambicana",
  descricao:
    "Álbuns, singles e faixas de artistas moçambicanos para escutar online. Escolha uma categoria ou uma das últimas músicas, junte as que mais gosta às suas playlists e descubra o que há de novo, da marrabenta ao hip hop.",
  categorias: ["Todas", "Álbuns", "Singles", "Faixas", "Playlists"].map((texto) => ({ texto, href: `/sons-de-mocambique#${slug(texto)}` })),
  // Dez: a lista mostra cinco de cada vez e vai subindo.
  lista: [...recentes].slice(0, 10).map(([chave, x]) => ({ ...x, href: `/sons-de-mocambique#menu-${chave}` })),
};

export const MEGA_VIDEOS: Mega = {
  titulo: "Vídeos moçambicanos",
  descricao:
    "Vídeos de artistas moçambicanos para assistir online: singles, duetos, colaborações e concertos ao vivo. Escolha uma categoria ou um vídeo recente e veja-o na página de leitura, com mais vídeos ao lado.",
  categorias: ["Todos", ...CATEGORIAS.filter((c) => MUSICAS[c].some((v) => !SO_AUDIO.has(v.id)))].map((texto) => ({ texto, href: `/sons-de-mocambique/videos#${slug(texto)}` })),
  videos: RECENTES.slice(0, 6),
};
