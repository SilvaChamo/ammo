// Estúdios com contactos publicados pelos próprios na internet (consultados a 6 de Dezembro de 2026; não confirmados
// por telefone). O que não foi encontrado fica «Por confirmar»: não se inventa sobre quem existe.
// As fotografias são ilustrativas (Unsplash, licença livre), não são dos estúdios.
export type Estudio = { nome: string; descricao: string; servicos: string; localizacao: string; telefones: string[]; proprietario: string; pagina: { nome: string; endereco: string }; foto: string };

export const ESTUDIOS: Estudio[] = [
  {
    nome: "Brown Studio",
    descricao: "Estúdio de gravação na cidade de Maputo, com acesso pela Avenida do Trabalho.",
    servicos: "Gravação",
    localizacao: "Avenida do Trabalho, junto ao Moza Banco, Maputo",
    telefones: ["84 077 9973"],
    proprietario: "Por confirmar",
    pagina: { nome: "Facebook", endereco: "https://www.facebook.com/Brownestu/" },
    foto: "photo-1598488035139-bdbb2231ce04",
  },
  {
    nome: "Swbstudios",
    descricao: "Estúdio de gravação e produção musical na cidade de Maputo.",
    servicos: "Gravação e produção musical",
    localizacao: "Avenida Mohamed Siad Barre, Maputo",
    telefones: ["84 501 7251", "87 974 2733"],
    proprietario: "Por confirmar",
    pagina: { nome: "Instagram", endereco: "https://www.instagram.com/swbstudios1/" },
    foto: "photo-1760780567530-389d8a3fba75",
  },
  {
    nome: "Bt-Pmusica7",
    descricao: "Estúdio na cidade de Maputo que anuncia o trabalho completo, da captação à masterização.",
    servicos: "Gravação, mistura e masterização",
    localizacao: "Maputo",
    telefones: ["82 735 9650"],
    proprietario: "Por confirmar",
    pagina: { nome: "Página do estúdio", endereco: "https://bt-pmusica7.ueniweb.com/about-us/incrivel-estudio-de-gravacao-na-cidade-de-maputo-6126138" },
    foto: "photo-1574517947730-55cb23e608c2",
  },
];
