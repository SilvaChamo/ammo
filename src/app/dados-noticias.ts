// Resumos próprios de notícias publicadas por outros meios, com ligação à fonte. A imagem é a miniatura de um vídeo do
// YouTube sobre o artista ou o tema, e não uma fotografia do acontecimento: a legenda diz de onde vem.
// shortcut: notícias escritas à mão; passar para uma base de dados quando a associação as quiser publicar sozinha.
// A mais recente primeiro. imagem: «identificador do vídeo/tamanho».
export type Noticia = { id: string; data: string; titulo: string; resumo: string; texto: string[]; imagem: string; legenda: string; fonte?: { nome: string; endereco: string } };

export const NOTICIAS: Noticia[] = [
  {
    id: "aderir-ao-novo-site-da-ammo",
    data: "2026-12-06",
    titulo: "Artistas, adiram à AMMO e vejam o que o novo site faz por si",
    resumo: "Música, vídeos, bilhetes, apoio dos fãs e seguro de vida num só lugar. Saiba como aderir.",
    texto: [
      "A Associação dos Músicos Moçambicanos tem um site novo, pensado para quem vive da música. Em vez de cada artista tratar de tudo sozinho, o site junta num só lugar o que um músico precisa para ser ouvido, visto e pago pelo seu trabalho.",
      "Na Música e nos Vídeos, os ouvintes encontram as canções e os videoclipes dos associados, organizados por álbuns, singles, duetos e playlists. Quem adere ganha uma página sua, com a música, os vídeos e as ligações às redes sociais, sempre à mão de quem procura o artista.",
      "Quem gosta de uma música pode descarregá-la pagando um preço simples, com M-Pesa, e-Mola ou mKesh, e esse dinheiro chega a quem a fez. Os fãs também podem apoiar os artistas e as causas que eles defendem, directamente pelo site.",
      "Nos Eventos, o artista anuncia o concerto ou o festival, define os lugares e os preços e vende os bilhetes pela internet. Cada bilhete leva um código QR único, que se lê à porta e evita bilhetes repetidos. O público vê tudo na bilheteira: as datas, os locais, os artistas convidados e o preço de cada lugar.",
      "A AMMO pensa também em quem fica sem rendimento quando a música para. Por isso, o site apresenta o seguro de vida para os associados e as suas famílias, e mostra os saldos, as vendas e o estado do seguro num painel que cada artista consulta quando quiser.",
      "Aderir é simples: escolha «Quero aderir», preencha o formulário com o seu nome, a sua província e a sua área na música, e a equipa da associação entra em contacto. Se é cantor, instrumentista, produtor, compositor ou tem uma banda, há lugar para si.",
      "A casa dos músicos moçambicanos está aberta, na Avenida Maguiguana, em Maputo, e agora também na internet. Venha ver como fica a sua música no novo site.",
    ],
    imagem: "/destaques/proteccao-do-artista.jpg",
    legenda: "Imagem do site da AMMO",
  },
  {
    id: "liloca-mr-bow",
    data: "2026-12-02",
    titulo: "Liloca terá deixado a casa de Mr. Bow, diz apresentador",
    resumo: "Fred Jossias levantou a hipótese de separação. À data, o casal não a tinha confirmado.",
    texto: [
      "O apresentador Fred Jossias afirmou que a cantora Liloca terá saído, na semana anterior, da casa onde vivia com o músico Mr. Bow, levando os seus pertences.",
      "A afirmação lançou rumores sobre uma possível separação de um dos casais mais acompanhados da música moçambicana. À data da notícia, nenhum dos dois artistas a tinha confirmado publicamente.",
    ],
    imagem: "n_mrhtE8Gr8/maxresdefault",
    legenda: "Videoclipe «Hoyo-Hoyo Maxaka», de Liloca",
    fonte: { nome: "Vicente News", endereco: "https://www.vicentenews.com/noticias/fred-jossias-revela-que-liloca-tera-deixado-a-casa-de-mr-bow/" },
  },
  {
    id: "stewart-sukuma-embaixador",
    data: "2026-12-02",
    titulo: "Stewart Sukuma é Embaixador Cultural da Rádio Moçambique",
    resumo: "A parceria quer promover a música e a identidade cultural moçambicanas, dentro e fora do país.",
    texto: [
      "Stewart Sukuma assinou em Maputo um memorando de entendimento com a Rádio Moçambique e passa a ser o Embaixador Cultural da estação pública.",
      "A parceria pretende valorizar a música e a identidade cultural do país, em Moçambique e no estrangeiro. Para a direcção da rádio, o nome do artista dá mais credibilidade e visibilidade à Parada Musical.",
    ],
    imagem: "8wZ8YLx0vTY/maxresdefault",
    legenda: "Videoclipe «Acreditar», de Stewart Sukuma e Banda Nkhuvu",
    fonte: { nome: "Rádio Moçambique", endereco: "https://www.rm.co.mz/o-musico-stewart-sukuma-passa-a-ser-o-novo-embaixador-cultural-da-radio-mocambique/" },
  },
  {
    id: "timbila-em-portugal",
    data: "2026-12-01",
    titulo: "A timbila vai ser ensinada em Portugal a partir de 2027",
    resumo: "A Associação Kulungwana leva o instrumento a uma escola profissional da Beira Interior.",
    texto: [
      "Ao celebrar 20 anos, a Associação Cultural Kulungwana anunciou que a timbila passa a fazer parte, a partir de 2027, da classe de percussão da Escola Profissional da Beira Interior, em Portugal.",
      "As aulas ficam a cargo do professor moçambicano Aldovino Munguambe. A escola já recebe estudantes moçambicanos de música e teatro, e a timbila é reconhecida pela UNESCO como património da humanidade.",
    ],
    imagem: "IgZV9nR-m2o/hqdefault",
    legenda: "Documentário «The Chopi Timbila», da UNESCO",
    fonte: { nome: "Camaramen", endereco: "https://camaramen.co.mz/17119/associacao-cultural-kulungwana-celebra-20-anos-iniciando-o-ensino-da-timbila-em-portugal/" },
  },
  {
    id: "tamyris-moiane-magnolia",
    data: "2026-11-29",
    titulo: "Tamyris Moiane leva o Magnólia Live Show ao palco em Maputo",
    resumo: "O espectáculo de sábado valeu à cantora os parabéns públicos de Cleyton David.",
    texto: [
      "A cantora Tamyris Moiane realizou no sábado, 28 de Novembro, o Magnólia Live Show, na cidade de Maputo.",
      "Depois do espectáculo, o cantor Cleyton David deu-lhe os parabéns nas redes sociais, falou de um passo importante na carreira da artista e prometeu continuar a apoiá-la.",
    ],
    imagem: "8--1G8_vw3w/maxresdefault",
    legenda: "Videoclipe «Mina na wena», de Tamyris Moiane e Lourena Nhate",
    fonte: { nome: "Vicente News", endereco: "https://www.vicentenews.com/noticias/cleyton-david-felicita-tamyris-moiane-apos-espectaculo-em-maputo/" },
  },
  {
    id: "9na-cons-concerto",
    data: "2026-11-18",
    titulo: "9Na Cons prepara concerto de Hip-Hop em Maputo",
    resumo: "O colectivo celebra a ida a um festival na África do Sul e apresenta o segundo álbum.",
    texto: [
      "O colectivo 9Na Cons marcou para 20 de Novembro, no Espaço Galeria, em Maputo, um concerto que celebra a sua participação na 20.ª edição do festival Back to The City, na África do Sul.",
      "A noite serve também para apresentar o segundo álbum do grupo, «Quem + Seria», com 19 faixas, e para homenagear pioneiros do Hip-Hop moçambicano. Entre os convidados anunciados estão Kloro, Kapacetes Azuis e Ian Blanco.",
    ],
    imagem: "2aowdLrKz2A/maxresdefault",
    legenda: "Videoclipe «Copy & Paste», de 9Na Cons",
    fonte: { nome: "Moz24h", endereco: "https://moz24h.co.mz/9na-cons-prepara-concerto-em-maputo-apos-representar-mocambique-em-festival-de-hip-hop-na-africa-do-sul/" },
  },
  {
    id: "tiro-aonde-dois-milhoes",
    data: "2026-11-10",
    titulo: "«Tiro Aonde» chega a dois milhões de visualizações",
    resumo: "A música de Cleyton David com a angolana Kukupela alcançou a marca em mês e meio.",
    texto: [
      "«Tiro Aonde», do músico moçambicano Cleyton David com a cantora angolana Kukupela, passou os dois milhões de visualizações no YouTube cerca de um mês e meio depois do lançamento.",
      "A marca foi anunciada por Cleyton David nas redes sociais, onde agradeceu o apoio do público.",
    ],
    imagem: "Dg1cM2gLcxE/maxresdefault",
    legenda: "Videoclipe «Tiro Aonde», de Kukupela e Cleyton David",
    fonte: { nome: "Vicente News", endereco: "https://www.vicentenews.com/noticias/musica-tira-aonde-soma-dois-milhoes-de-visualizacoes-no-youtube/" },
  },
];

// Escrita pela AMMO (sem fonte): a imagem é um ficheiro do site, que começa por «/».
export const imagemDaNoticia = (n: Noticia) => (n.imagem.startsWith("/") ? n.imagem : `https://i.ytimg.com/vi/${n.imagem}.jpg`);

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export const dia = (n: Noticia) => n.data.slice(8);
export const mesEAno = (n: Noticia) => `${MESES[Number(n.data.slice(5, 7)) - 1]} ${n.data.slice(0, 4)}`;
