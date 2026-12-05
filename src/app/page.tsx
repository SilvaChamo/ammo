import Image from "next/image";
import Link from "next/link";
import Aparecer from "./Aparecer";
import Apoio from "./Apoio";
import BannerVideo from "./BannerVideo";
import Carrossel from "./Carrossel";
import { NOVOS_TALENTOS, RECENTES } from "./catalogo";
import Depoimentos from "./Depoimentos";
import Destaques from "./Destaques";
import { FUNCIONALIDADES, Funcionalidade } from "./funcionalidades";
import { Antetitulo, BOTAO, BOTAO_GRANDE, Cabecalho, Rodape, Seta } from "./Moldura";
import Pulsar from "./Pulsar";
import Separadores from "./Separadores";

// Os oito módulos do plano da plataforma.
const FERRAMENTAS = [
  { titulo: "Perfil de membro", texto: "Registo com nome artístico, contacto e género musical, aprovação pela direcção e número de membro." },
  { titulo: "Pagamentos móveis", texto: "Inscrições, taxas e outros serviços por M-Pesa, e-Mola ou mKesh, com confirmação imediata." },
  { titulo: "Música online", texto: "Carregue faixas e capas, indique os co-autores e venda por faixa, álbum ou assinatura." },
  { titulo: "Eventos e bilhetes", texto: "Crie o evento, venda bilhetes pela internet, por SMS ou USSD, e controle as entradas com código QR." },
  { titulo: "Carteira do artista", texto: "Cada reprodução, download e venda entra na sua carteira, com saldo, extracto e levantamento." },
  { titulo: "Repasses automáticos", texto: "Receba de forma periódica no seu número móvel, com a parte de cada co-autor calculada." },
  { titulo: "Seguro de vida", texto: "Escolha o plano, indique os beneficiários, receba o certificado digital e acompanhe os pedidos." },
  { titulo: "Painéis e relatórios", texto: "Veja o saldo, as reproduções, as vendas, os eventos e o estado do seu seguro a qualquer momento." },
];

// Cores intercaladas nas ferramentas: nunca a ordem dos atalhos do banner nem a mesma cor em cartões vizinhos.
const CORES_FERRAMENTAS = [1, 3, 0, 2, 3, 0, 2, 1];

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

// Cartão de vidro preto, igual nos atalhos do banner e nas ferramentas.
const CARTAO = "group relative isolate flex flex-col overflow-hidden rounded-lg p-3 shadow-lg shadow-black/30 backdrop-blur-md [container-type:inline-size] sm:min-h-32 sm:px-4 sm:py-5 xl:px-5";
const TITULO_CARTAO = "titulo text-base leading-tight sm:whitespace-nowrap sm:text-[length:min(1.5rem,8.9cqw)]";

function Vidro({ f, linhaFixa = false, fundo = "bg-black/60" }: { f: (typeof FUNCIONALIDADES)[number]; linhaFixa?: boolean; fundo?: string }) {
  return (
    <>
      {/* Vidro: preto meio transparente sobre o vídeo; nas secções pretas, um tom acima para se destacar. */}
      <span aria-hidden="true" className={`${fundo} absolute inset-0 -z-10`} />
      {/* Contorno colorido, ligeiramente desfocado. */}
      <span aria-hidden="true" className={`${f.borda} pointer-events-none absolute inset-px rounded-[7px] border blur-[0.7px]`} />
      {/* Linha no topo do cartão, a 20px dos lados: fixa, ou a sair da esquerda para a direita com o rato. */}
      <span aria-hidden="true" className={`${f.cor} absolute inset-x-5 top-0 h-1 ${linhaFixa ? "" : "origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"}`} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <Cabecalho />

      <main id="inicio">
        {/* O vídeo do fundo passa por trás do destaque e dos quatro cartões. */}
        <BannerVideo
          abaixo={
            <div className="relative bg-black/50">
              <nav aria-label="Atalhos" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-[22px] gap-y-2 px-6 py-[clamp(0.75rem,3.5svh,2.5rem)] sm:gap-y-3 lg:grid-cols-4">
                {FUNCIONALIDADES.map((f) => (
                  <Link
                    key={f.id}
                    href={`/servicos/${f.id}`}
                    className={CARTAO}
                  >
                    <Vidro f={f} linhaFixa />
                    <span className={TITULO_CARTAO}>{f.atalho}</span>
                    <span className="mt-1 grid flex-1 sm:mt-2">
                      <span className="leading-snug transition duration-300 [grid-area:1/1] max-sm:[@media(max-height:799px)]:line-clamp-2 group-hover:-translate-y-3 group-hover:opacity-0 group-focus-visible:-translate-y-3 group-focus-visible:opacity-0 motion-reduce:transition-none">
                        {f.texto}
                      </span>
                      {/* Entra de baixo para cima, no lugar da descrição. */}
                      <span className="group/botao mt-[21px] flex h-8 translate-y-16 sm:mt-[17px] items-center gap-3 self-start justify-self-start rounded-full bg-white pl-4 pr-1 text-[13px] font-bold text-neutral-900 opacity-0 shadow-lg shadow-black/30 transition duration-300 ease-out [grid-area:1/1] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                        Adira a este serviço
                        <Seta cor={f.cor} />
                      </span>
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          }
        >
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-14 pt-[clamp(1rem,4svh,6rem)] [@media(max-height:700px)]:pt-2">
            <div>
              <Destaques>
                <a href="#funcionalidades" className={`${BOTAO} mt-[clamp(0.5rem,2svh,1.5rem)] bg-[#fcd116] text-black`}>
                  Ver o que vai poder fazer
                  <Seta />
                </a>
              </Destaques>
            </div>
          </div>
        </BannerVideo>

        <section className="px-6 py-20">
          <div className="mx-auto flex max-w-miolo flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <Antetitulo>Ganhos do membro</Antetitulo>
              <h2 className="mt-3 text-3xl font-extrabold lg:text-5xl">
                Adira à AMMO e ganhe
                <br />
                com a sua arte
              </h2>
              <p className="mt-4 max-w-2xl text-nota text-neutral-300">
                Como membro, ganha com cada download e cada reprodução das suas músicas, e também com assinaturas,
                publicidade e patrocínios. As receitas chegam automaticamente ao seu telemóvel, com o benefício de um
                seguro de vida.
              </p>
            </div>
            <Link href="/inscricao" className={`${BOTAO_GRANDE} shrink-0 bg-[#fcd116] text-black`}>
              Quero aderir
              <Seta grande />
            </Link>
          </div>
        </section>

        {/*
          No computador cada bloco fixa-se um pouco abaixo da barra (81px + 32px) e o seguinte sobe por cima, como no site
          da VisualDesign. As margens fazem os fundos coincidir, para no fim subirem todos juntos; entre blocos ficam 48px.
        */}
        <div id="funcionalidades" className="flex scroll-mt-28 flex-col pt-12">
          {FUNCIONALIDADES.map((f, i) => (
            <section
              key={f.id}
              id={f.id}
              style={{ top: 113 + i * 16, zIndex: i + 1, marginTop: i * 16, marginBottom: (FUNCIONALIDADES.length - 1 - i) * 16 }}
              className="bloco relative flex scroll-mt-28 flex-col justify-center overflow-hidden border-t border-white/20 bg-[#181818] py-12 shadow-[0_-12px_30px_rgba(0,0,0,0.7)] lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:h-[72svh]"
            >
              <Pulsar cor={f.cor} />
              <div className="w-full">
                <Funcionalidade f={f} inverter={i % 2 === 1} colorido />
              </div>
            </section>
          ))}
          {/* 40px de folga, da cor do cartão: o último também pára antes de subirem todos, sem se ver margem. */}
          <div aria-hidden="true" className="hidden bg-[#181818] lg:[@media(min-height:700px)]:block lg:[@media(min-height:700px)]:h-10" />
        </div>

        <Separadores
          paineis={{
            "Novos talentos": (
              <div className="mx-auto max-w-miolo">
                <h2 className="text-3xl font-extrabold lg:text-5xl">Novos talentos</h2>
                <Carrossel nome="Novos talentos" musicas={NOVOS_TALENTOS} />
              </div>
            ),
            "Vídeos recentes": (
              <div className="mx-auto max-w-miolo">
                <h2 className="text-3xl font-extrabold lg:text-5xl">Vídeos recentes</h2>
                <Carrossel nome="Vídeos recentes" musicas={RECENTES.slice(0, 8)} />
              </div>
            ),
            Ferramentas: (
              <div className="text-center">
                <Antetitulo centrado>Dê o próximo passo</Antetitulo>
                <h2 className="mt-3 text-3xl font-extrabold lg:text-5xl">Ferramentas para a sua música</h2>
                <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
                  Faça crescer a sua carreira com a música no centro: divulgue, venda, receba pela reprodução e download e acompanhe num só lugar.
                </p>
                <ul className="mx-auto mt-10 grid max-w-miolo gap-[22px] text-left sm:grid-cols-2 lg:grid-cols-4">
                  {FERRAMENTAS.map((f, i) => (
                    <li key={f.titulo} className={CARTAO}>
                      <Vidro f={FUNCIONALIDADES[CORES_FERRAMENTAS[i]]} fundo="bg-[#181818]" />
                      <h3 className={TITULO_CARTAO}>{f.titulo}</h3>
                      <p className="mt-1 leading-snug sm:mt-2">{f.texto}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          }}
        />

        <Apoio />

        <section id="novidades" className="scroll-mt-28 bg-black px-6 py-20">
          <div className="mx-auto max-w-miolo">
            <h2 className="text-3xl font-extrabold lg:text-5xl">Em destaque</h2>
            {/* Uma notícia por linha: a data em grande, o texto e a foto pequena. No telemóvel o texto passa para baixo. */}
            <div className="mt-10 border-b border-white/15">
              {NOVIDADES.map((n) => (
                <article key={n.titulo} className="grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-4 border-t border-white/15 px-4 py-6 odd:bg-white/5 md:grid-cols-[11rem_1fr_15rem] md:px-6">
                  <time dateTime={n.data} className="titulo md:col-start-1 md:row-start-1">
                    <span className="block text-7xl leading-none text-[#fcd116] lg:text-8xl">{n.dia}</span>
                    <span className="mt-2 block text-lg">{n.mes}</span>
                  </time>
                  <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
                    <h3 className="text-2xl font-bold">{n.titulo}</h3>
                    <p className="mt-2 max-w-2xl text-nota text-neutral-300">{n.texto}</p>
                  </div>
                  <Image src={n.foto} alt={n.alt} width={1200} height={750} sizes="15rem" className="col-start-2 row-start-1 aspect-[16/10] w-40 rounded-lg border border-white/20 object-cover md:col-start-3 md:w-full" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="aderir" aria-labelledby="depoimentos" className="scroll-mt-28 bg-[#181818] px-6 py-20">
          <Depoimentos />
        </section>
      </main>

      <Rodape />
      <Aparecer />
    </>
  );
}
