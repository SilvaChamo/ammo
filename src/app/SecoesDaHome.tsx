import type { CSSProperties } from "react";
import Link from "next/link";
import Apoio from "./Apoio";
import Carrossel from "./Carrossel";
import { NOVOS_TALENTOS, RECENTES } from "./catalogo";
import Depoimentos from "./Depoimentos";
import { FUNCIONALIDADES, Funcionalidade } from "./funcionalidades";
import { Antetitulo, BOTAO_GRANDE, Seta } from "./Moldura";
import CarrosselDeNoticias from "./CarrosselDeNoticias";
import Pulsar from "./Pulsar";
import Separadores from "./Separadores";

// Secções de baixo da página inicial; usadas também na Início 2, para ficarem iguais.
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

// Cartão de vidro preto, igual nos atalhos do banner e nas ferramentas.
export const CARTAO = "group relative isolate flex flex-col overflow-hidden rounded-lg p-3 shadow-lg shadow-black/30 backdrop-blur-md [container-type:inline-size] sm:min-h-32 sm:px-4 sm:py-5 xl:px-5";
export const TITULO_CARTAO = "titulo text-base leading-tight sm:whitespace-nowrap sm:text-[length:min(1.5rem,8.9cqw)]";

export function Vidro({ f, linhaFixa = false, descerLinha = false, fundo = "bg-black/60" }: { f: (typeof FUNCIONALIDADES)[number]; linhaFixa?: boolean; descerLinha?: boolean; fundo?: string }) {
  return (
    <>
      {/* Vidro: preto meio transparente sobre o vídeo; nas secções pretas, um tom acima para se destacar. */}
      <span aria-hidden="true" className={`${fundo} absolute inset-0 -z-10`} />
      {/* Contorno colorido, ligeiramente desfocado. */}
      <span aria-hidden="true" className={`${f.borda} pointer-events-none absolute inset-px rounded-[7px] border blur-[0.7px]`} />
      {/* Linha no topo do cartão, a 20px dos lados: fixa, ou a sair da esquerda para a direita com o rato. */}
      <span aria-hidden="true" className={`${f.cor} absolute inset-x-5 top-0 h-1 ${linhaFixa ? (descerLinha ? "transition-[height] duration-300 group-hover:h-16 group-hover:rounded-b-[6px] group-focus-visible:h-16 group-focus-visible:rounded-b-[6px] motion-reduce:transition-none" : "") : "origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"}`} />
    </>
  );
}

export function SecoesDaHome({ semGanhos = false }: { semGanhos?: boolean } = {}) {
  return (
    <>
        {!semGanhos && (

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
        )}

        {/*
          No computador cada bloco fixa-se um pouco abaixo da barra (81px + 32px) e o seguinte sobe por cima, como no site
          da VisualDesign. As margens fazem os fundos coincidir, para no fim subirem todos juntos; entre blocos ficam 48px.
        */}
        <div id="funcionalidades" className="flex scroll-mt-28 flex-col lg:pt-12">
          {FUNCIONALIDADES.map((f, i) => (
            <section
              key={f.id}
              id={f.id}
              style={{ "--topo": `${113 + i * 16}px`, zIndex: i + 1, marginTop: i * 16, marginBottom: (FUNCIONALIDADES.length - 1 - i) * 16 } as CSSProperties}
              className="bloco relative flex scroll-mt-28 flex-col justify-center overflow-hidden border-t border-white/20 bg-[#181818] py-12 shadow-[0_-12px_30px_rgba(0,0,0,0.7)] lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-(--topo) lg:[@media(min-height:700px)]:h-[72svh]"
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
            <CarrosselDeNoticias
              titulo={<h2 className="text-3xl font-extrabold lg:text-5xl">Em destaque</h2>}
              botao={
                <Link href="/noticias" className={`${BOTAO_GRANDE.replace("h-12", "h-[45px]")} shrink-0 bg-[#fcd116] text-black`}>
                  Ver mais notícias
                  <Seta grande />
                </Link>
              }
            />
          </div>
        </section>

        <section id="aderir" aria-labelledby="depoimentos" className="scroll-mt-28 bg-[#181818] px-6 py-20">
          <Depoimentos />
        </section>
    </>
  );
}
