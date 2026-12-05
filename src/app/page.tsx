import Link from "next/link";
import BannerVideo from "./BannerVideo";
import Destaques from "./Destaques";
import { FUNCIONALIDADES, Funcionalidade } from "./funcionalidades";
import { Antetitulo, BOTAO, BOTAO_GRANDE, Cabecalho, Rodape, Seta } from "./Moldura";
import Videos from "./Videos";

const NOVIDADES = [
  {
    titulo: "Direitos de autor",
    texto: "A autoria de cada obra é confirmada antes da publicação, com um processo para reclamações.",
    cor: "bg-[#007a5e]",
  },
  {
    titulo: "Eventos e bilhetes",
    texto: "Venda de bilhetes pela internet, por SMS ou USSD, com controlo das entradas.",
    cor: "bg-[#b3122e]",
  },
  {
    titulo: "Protecção do artista",
    texto: "Seguro de vida e acompanhamento dos pedidos no mesmo perfil.",
    cor: "bg-[#1f4e9c]",
  },
];

export default function Home() {
  return (
    <>
      <Cabecalho />

      <main id="inicio">
        {/* O vídeo do fundo passa por trás do destaque e dos quatro cartões. */}
        <BannerVideo
          abaixo={
            <div className="relative bg-black/50">
              <nav aria-label="Atalhos" className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-6 py-[clamp(0.75rem,3.5svh,2.5rem)] sm:gap-3 lg:grid-cols-4">
                {FUNCIONALIDADES.map((f) => (
                  <Link
                    key={f.id}
                    href={`/servicos/${f.id}`}
                    className={`${f.cor} group flex flex-col overflow-hidden rounded-lg p-3 [container-type:inline-size] sm:min-h-32 sm:px-4 sm:py-5 xl:px-5 transition-transform hover:-translate-y-1`}
                  >
                    <span className="titulo text-[15px] leading-tight sm:whitespace-nowrap sm:text-[length:min(1.25rem,8.9cqw)]">{f.atalho}</span>
                    <span className="mt-1 grid flex-1 sm:mt-2">
                      <span className="text-xs leading-snug transition duration-300 [grid-area:1/1] max-sm:[@media(max-height:799px)]:line-clamp-2 sm:text-[13px] group-hover:-translate-y-3 group-hover:opacity-0 group-focus-visible:-translate-y-3 group-focus-visible:opacity-0 motion-reduce:transition-none">
                        {f.texto}
                      </span>
                      {/* Entra de baixo para cima, no lugar da descrição. */}
                      <span className="group/botao flex h-8 translate-y-16 items-center gap-3 self-end justify-self-start rounded-full bg-white pl-4 pr-1 text-[13px] font-bold text-neutral-900 opacity-0 shadow-lg shadow-black/30 transition duration-300 ease-out [grid-area:1/1] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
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

        <section className="bg-[#181818] px-6 py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <Antetitulo>Ganhos do membro</Antetitulo>
              <h2 className="mt-3 text-3xl font-extrabold lg:text-5xl">
                Adira à AMMO e ganhe
                <br />
                com a sua arte
              </h2>
              <p className="mt-4 max-w-2xl text-neutral-300">
                Como membro, vai ganhar com cada download e cada reprodução das suas músicas, e também com assinaturas,
                publicidade e patrocínios. As receitas chegam automaticamente ao seu telemóvel, com contas transparentes,
                e conta com o benefício de um seguro de vida.
              </p>
            </div>
            <Link href="/inscricao" className={`${BOTAO_GRANDE} shrink-0 bg-[#fcd116] text-black`}>
              Quero aderir
              <Seta grande />
            </Link>
          </div>
        </section>

        <section id="funcionalidades" className="scroll-mt-28 px-6 pt-20 text-center">
          <Antetitulo centrado>Em preparação</Antetitulo>
          <h2 className="mt-3 text-3xl font-extrabold lg:text-5xl">Ferramentas para a sua música</h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
            Faça crescer a sua carreira com a música no centro: divulgar, vender, receber e acompanhar num só lugar.
          </p>
        </section>

        {FUNCIONALIDADES.map((f, i) => (
          <section key={f.id} id={f.id} className="scroll-mt-28 px-6 py-16">
            <Funcionalidade f={f} inverter={i % 2 === 1} />
          </section>
        ))}

        <section id="artistas" className="scroll-mt-28 bg-[#181818] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-extrabold lg:text-5xl">Sons de Moçambique</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-neutral-300">Vídeos de artistas nacionais.</p>
            <Videos />
            <p className="mt-10 text-center text-[13px] text-neutral-400">
              Vídeos apresentados através do YouTube. A sua presença nesta página não significa adesão dos artistas à
              plataforma.
            </p>
          </div>
        </section>

        <section id="novidades" className="scroll-mt-28 bg-white px-6 py-20 text-black">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-extrabold lg:text-5xl">Em destaque</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {NOVIDADES.map((n) => (
                <article key={n.titulo}>
                  <div aria-hidden="true" className={`${n.cor} aspect-video rounded-lg`} />
                  <h3 className="mt-4 text-2xl font-bold">{n.titulo}</h3>
                  <p className="mt-2 text-[13px] text-neutral-600">{n.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="aderir" className="scroll-mt-28 bg-[#007a5e] px-6 py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold lg:text-4xl">Pronto para criar o seu perfil de artista?</h2>
              <p className="mt-2 text-neutral-100">Preencha o formulário de inscrição.</p>
            </div>
            <Link href="/inscricao" className={`${BOTAO} shrink-0 bg-white text-black`}>
              Quero aderir
              <Seta />
            </Link>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}
