// Bandas moçambicanas, só com o que as fontes consultadas dizem (Portal da Música Moçambicana, Wikipédia, Music In
// Africa, WOMEX). A imagem é a miniatura de um vídeo do YouTube. imagem: «identificador do vídeo/tamanho».
export const CATEGORIAS = ["Marrabenta", "Fusão e afro-jazz", "Reggae e dub", "Tradicional e timbila", "Hip Hop"] as const;

export type Banda = { nome: string; categorias: (typeof CATEGORIAS)[number][]; origem?: string; periodo?: string; descricao: string; imagem: string };

export const BANDAS: Banda[] = [
  { nome: "Ghorwane", categorias: ["Marrabenta", "Fusão e afro-jazz"], origem: "Maputo", periodo: "Desde 1983", descricao: "Fundada por Pedro Langa e Zeca Alage. Junta a música tradicional ao afropop e à fusão e canta em línguas locais, como o xichangana.", imagem: "sB8VHhJajuA/hqdefault" },
  { nome: "Eyuphuro", categorias: ["Tradicional e timbila"], origem: "Nampula", periodo: "Desde 1981", descricao: "Combina a música tradicional africana com a música popular ocidental. Canta sobretudo em macua.", imagem: "BaeCUcwVPCE/hqdefault" },
  { nome: "Orchestra Marrabenta Star de Moçambique", categorias: ["Marrabenta"], periodo: "Desde 1979", descricao: "Orquestra de marrabenta com a voz de Wazimbo. Andou em digressão pela Europa.", imagem: "FOskk0xlUG0/hqdefault" },
  { nome: "Mabulu", categorias: ["Marrabenta", "Hip Hop"], descricao: "O nome quer dizer «à procura de diálogo». Reúne gerações diferentes e mistura a marrabenta com o rap.", imagem: "hhNPYOpXNaE/hqdefault" },
  { nome: "Banda Kakana", categorias: ["Fusão e afro-jazz", "Marrabenta"], origem: "Maputo", descricao: "Fundada por Yolanda Chicane e Azarias Arone. Parte da marrabenta e abre-a ao afro-pop, ao afro-jazz e ao rock.", imagem: "6qbbO7jvums/hqdefault" },
  { nome: "Kapa Dêch", categorias: ["Fusão e afro-jazz"], origem: "Maputo", periodo: "Desde 1996", descricao: "Afro-pop com raiz tradicional e crítica social, cantado em chope, bitonga e changana.", imagem: "rwSQMO4PLvM/maxresdefault" },
  { nome: "GranMah", categorias: ["Reggae e dub"], origem: "Maputo", periodo: "Desde 2009", descricao: "Dub e reggae com a voz de Regina dos Santos. Premiada nos Mozambique Music Awards de 2014; o segundo álbum é «Perfect Plan».", imagem: "SP2cDeL7Wdg/maxresdefault" },
  { nome: "340ml", categorias: ["Reggae e dub", "Fusão e afro-jazz"], origem: "Maputo e Joanesburgo", periodo: "2000 a 2012", descricao: "Banda nascida em Maputo e radicada em Joanesburgo, entre o dub, o jazz, o ska e o reggae.", imagem: "YssYhusEs4I/hqdefault" },
  { nome: "Timbila Muzimba", categorias: ["Tradicional e timbila"], origem: "Maputo", periodo: "Desde 1997", descricao: "Leva as timbilas dos chopes a conviver com a percussão, o baixo, a bateria e o saxofone.", imagem: "aRQJpHpdJMQ/maxresdefault" },
  { nome: "9Na Cons", categorias: ["Hip Hop"], descricao: "Colectivo de Hip-Hop, também conhecido por Nona Constelação. O segundo álbum, «Quem + Seria», saiu em 2026.", imagem: "2aowdLrKz2A/maxresdefault" },
];
