"use client";

// Checkout dos bilhetes, na estrutura do checkout da Visual Design: à esquerda o resumo, os dados e o pagamento; à direita o total,
// o método e as informações. É uma demonstração: o pagamento está simulado, nada sai do navegador e os bilhetes não são válidos.
// shortcut: ligar o M-Pesa/e-Mola/mKesh e emitir os bilhetes no servidor antes de vender a sério.
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import Icone, { type NomeDoIcone } from "../../../Icone";
import { BOTAO_MEDIO } from "../../../Janelas";
import Bilhete from "../../Bilhete";
import type { Evento } from "../../dados";
import { meticais, quando } from "../../formatos";
import { passou, useHoje } from "../../hoje";
import { type BilheteGuardado, guardarBilhetes } from "../../meus-bilhetes";

const CARTEIRAS = ["M-Pesa", "e-Mola", "mKesh"];
const MAXIMO = 10;
const TELEMOVEL = /^(258)?8[2-7]\d{7}$/;
const limpo = (n: string) => n.replace(/[\s+-]/g, "");

const CARTAO = "rounded-lg border border-white/15 bg-[#181818] p-6";
const CAMPO = "mt-2 h-10 w-full rounded border border-white/20 bg-black px-3 text-[15px] placeholder:text-neutral-500";
const AMARELO = "border-[#fcd116]! bg-[#fcd116] text-black";

// Letras e algarismos que não se confundem ao ler.
const codigo = (prefixo: string, n: number) => `${prefixo}-` + Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[x % 32]).join("");

function Titulo({ icone, children }: { icone: NomeDoIcone; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#fcd116]">
      <Icone nome={icone} className="h-4 w-4" />
      {children}
    </h2>
  );
}

export default function Checkout({ evento }: { evento: Evento }) {
  const hoje = useHoje();
  const [quantos, setQuantos] = useState<number[]>(() => evento.precos.map((_, i) => (i === 0 ? 1 : 0)));
  const [fase, setFase] = useState<"compra" | "numero" | "a-pagar" | "concluida">("compra");
  const [comprador, setComprador] = useState({ nome: "", telefone: "" });
  const [carteira, setCarteira] = useState(CARTEIRAS[0]);
  const [numero, setNumero] = useState("");
  const [erro, setErro] = useState("");
  const [compra, setCompra] = useState<{ referencia: string; total: number; bilhetes: BilheteGuardado[] } | null>(null);

  const total = evento.precos.reduce((soma, p, i) => soma + p.valor * quantos[i], 0);
  const quantidade = quantos.reduce((a, b) => a + b, 0);
  const mudar = (i: number, n: number) => setQuantos((q) => q.map((v, j) => (j === i ? Math.min(MAXIMO, Math.max(0, v + n)) : v)));
  const voltar = `/eventos/${evento.id}`;

  // Passo «a pagar»: a espera pelo pedido no telemóvel está simulada; no fim emitem-se os bilhetes.
  useEffect(() => {
    if (fase !== "a-pagar") return;
    const t = setTimeout(() => {
      const comprado = new Date().toISOString();
      const bilhetes = evento.precos.flatMap((p, i) =>
        Array.from({ length: quantos[i] }, () => ({ codigo: codigo("DEMO", 8), evento: evento.id, titulo: evento.titulo, quando: quando(evento), hora: evento.hora, local: `${evento.local}, ${evento.cidade}`, tipo: p.nome, nome: comprador.nome.trim(), comprado })),
      );
      guardarBilhetes(bilhetes);
      setCompra({ referencia: codigo("AMMO", 6), total, bilhetes });
      setFase("concluida");
    }, 3000);
    return () => clearTimeout(t);
  }, [fase, evento, quantos, comprador.nome, total]);

  function pagar() {
    if (!comprador.nome.trim()) return setErro("Escreva o seu nome.");
    if (!TELEMOVEL.test(limpo(comprador.telefone))) return setErro("Escreva um número de telemóvel moçambicano.");
    setErro("");
    setNumero(comprador.telefone);
    setFase("numero");
  }

  function pedir() {
    if (!TELEMOVEL.test(limpo(numero))) return setErro(`Escreva o número ${carteira} que vai fazer o pagamento.`);
    setErro("");
    setFase("a-pagar");
  }

  if (passou(evento, hoje))
    return (
      <main className="min-h-[50vh] px-6 py-16">
        <div className={`${CARTAO} mx-auto max-w-lg text-center`}>
          <h2 className="text-xl">Este evento já se realizou</h2>
          <Link href={voltar} className={`${BOTAO_MEDIO} mt-4`}>
            Voltar ao evento
          </Link>
        </div>
      </main>
    );

  return (
    <main className="min-h-[60vh] px-6 py-12">
      <div className="mx-auto max-w-miolo">
        {fase === "compra" && (
          <div className="grid items-start gap-5 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-9">
              <section className={CARTAO} aria-label="Resumo da compra">
                <Titulo icone="recibo">Resumo da compra</Titulo>
                <div className="mt-4 border-t border-white/15 pt-4">
                  <p className="text-xs font-bold text-neutral-400">{evento.seccao}</p>
                  <h3 className="mt-1 text-lg">{evento.titulo}</h3>
                  <p className="mt-1 text-[13px] text-neutral-300">
                    {quando(evento)} · {evento.hora} · {evento.local}, {evento.cidade}
                  </p>
                </div>
                <ul className="mt-4 border-t border-white/15">
                  {evento.precos.map((p, i) => (
                    <li key={p.nome} className="grid items-center gap-2 px-2 py-3 odd:bg-white/5 sm:grid-cols-[1.4fr_1.2fr_auto] sm:gap-4">
                      <span>
                        <span className="block text-base font-bold">{p.nome}</span>
                        <span className="block text-[13px] text-neutral-400">{meticais(p.valor)} cada</span>
                      </span>
                      <span className="flex items-center gap-1 sm:justify-center">
                        <button type="button" onClick={() => mudar(i, -1)} disabled={quantos[i] === 0} aria-label={`Menos um bilhete ${p.nome}`} className={`${BOTAO_MEDIO} w-8 px-0!`}>
                          −
                        </button>
                        <output aria-label={`Bilhetes ${p.nome}`} className="w-10 text-center text-[13px] font-bold">
                          {quantos[i]}
                        </output>
                        <button type="button" onClick={() => mudar(i, 1)} disabled={quantos[i] === MAXIMO} aria-label={`Mais um bilhete ${p.nome}`} className={`${BOTAO_MEDIO} w-8 px-0!`}>
                          +
                        </button>
                      </span>
                      <span className="text-base font-bold sm:text-right">{meticais(p.valor * quantos[i])}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="text-base font-bold uppercase">Total</span>
                  <span className="text-2xl font-black text-[#fcd116]">{meticais(total)}</span>
                </p>
              </section>

              <section className={CARTAO} aria-label="Dados do comprador">
                <Titulo icone="bandas">Dados do comprador</Titulo>
                <div className="mt-4 grid gap-4 border-t border-white/15 pt-4 md:grid-cols-2">
                  <label className="block text-[13px] font-bold text-neutral-300">
                    Nome completo
                    <input value={comprador.nome} onChange={(e) => setComprador({ ...comprador, nome: e.target.value })} autoComplete="name" placeholder="Escreva o seu nome." className={CAMPO} />
                  </label>
                  <label className="block text-[13px] font-bold text-neutral-300">
                    Telemóvel
                    <input type="tel" value={comprador.telefone} onChange={(e) => setComprador({ ...comprador, telefone: e.target.value })} autoComplete="tel" placeholder="Por exemplo: 84 000 0000" className={CAMPO} />
                  </label>
                </div>
              </section>

              <section className={`${CARTAO} space-y-4`} aria-label="Finalizar pagamento">
                <div>
                  <h2 className="text-xl">Finalizar pagamento</h2>
                  <p className="mt-1 text-nota text-neutral-400">Escolha o método de pagamento ao lado e conclua a compra.</p>
                </div>
                <p className="rounded border border-[#fcd116]/50 p-3 text-[13px]">
                  {evento.exemplo ? "Evento de exemplo: " : "Demonstração do sistema de bilhetes da AMMO: "}não se cobra nada, nada é enviado e os bilhetes não são válidos.
                </p>
                {erro && (
                  <p role="alert" className="text-[13px] text-[#ff9aa8]">
                    {erro}
                  </p>
                )}
                <button type="button" onClick={pagar} disabled={quantidade === 0} className={`${BOTAO_MEDIO} ${AMARELO} w-full`}>
                  Pagar {meticais(total)}
                </button>
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-3">
              <div className={`${CARTAO} space-y-4 p-5`}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-neutral-300">Valor total</p>
                  <p className="mt-1 text-3xl font-black text-[#fcd116]">{meticais(total)}</p>
                  <p className="mt-1 text-xs text-neutral-400">
                    {quantidade} {quantidade === 1 ? "bilhete" : "bilhetes"}
                  </p>
                </div>
                <div>
                  <label htmlFor="metodo" className="block text-xs font-bold uppercase tracking-wide text-neutral-300">
                    Método de pagamento
                  </label>
                  <select id="metodo" value={carteira} onChange={(e) => setCarteira(e.target.value)} className={`${CAMPO} font-bold`}>
                    {CARTEIRAS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <p className="border-t border-dashed border-white/20 pt-3 text-[13px] text-neutral-300">Depois de carregar em «Pagar», indique o número {carteira} e confirme o pedido no telemóvel.</p>
              </div>

              <div className={`${CARTAO} overflow-hidden p-0`}>
                <p className="px-5 pt-4 pb-1 text-xs font-bold uppercase tracking-wide text-neutral-300">Acções rápidas</p>
                <Link href={voltar} className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-nota hover:text-[#fcd116]">
                  Voltar ao evento
                </Link>
                <Link href="/eventos#bilheteira" className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-nota hover:text-[#fcd116]">
                  Ver a bilheteira
                </Link>
              </div>

              <div className={`${CARTAO} p-5`}>
                <p className="text-xs font-bold uppercase tracking-wide text-neutral-300">Informações importantes</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] text-neutral-300">
                  <li>Cada bilhete leva um código QR único, lido à porta.</li>
                  <li>Os bilhetes ficam guardados neste navegador, em «Meus bilhetes».</li>
                  {evento.notas.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        )}

        {(fase === "numero" || fase === "a-pagar") && (
          <div className={`${CARTAO} mx-auto max-w-lg space-y-5 p-8`}>
            {fase === "numero" ? (
              <>
                <div className="space-y-1 text-center">
                  <h2 className="text-lg">Pagar com {carteira}</h2>
                  <p className="text-nota text-neutral-400">Indique o número {carteira} que vai fazer o pagamento.</p>
                </div>
                <p className="text-center text-nota">
                  Valor a pagar: <span className="font-mono font-bold">{meticais(total)}</span>
                </p>
                <input type="tel" inputMode="numeric" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="84 000 0000" aria-label={`Número ${carteira}`} className={CAMPO} />
                {erro && (
                  <p role="alert" className="text-[13px] text-[#ff9aa8]">
                    {erro}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setFase("compra")} className={BOTAO_MEDIO}>
                    Voltar
                  </button>
                  <button type="button" onClick={pedir} className={`${BOTAO_MEDIO} ${AMARELO}`}>
                    Pagar com {carteira}
                  </button>
                </div>
              </>
            ) : (
              <div role="status" className="space-y-3 py-4 text-center">
                <span className="mx-auto block h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#fcd116] motion-reduce:animate-none" />
                <p className="text-nota text-neutral-300">Pagamento simulado: aqui é onde a AMMO enviaria o pedido para o telemóvel. Vai demorar só uns segundos.</p>
              </div>
            )}
          </div>
        )}

        {fase === "concluida" && compra && (
          <div>
            <h2 className="text-3xl lg:text-5xl">Compra concluída</h2>
            <p className="mt-3 text-nota text-neutral-300">
              Referência <span className="font-mono font-bold text-white">{compra.referencia}</span> · {meticais(compra.total)} pagos com {carteira} (simulado) · {compra.bilhetes.length} {compra.bilhetes.length === 1 ? "bilhete" : "bilhetes"}
            </p>
            <p className="mt-4 rounded border border-[#fcd116]/50 p-3 text-[13px]">Demonstração: estes bilhetes não são válidos. Ficam guardados neste navegador, em «Meus bilhetes».</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {compra.bilhetes.map((b) => (
                <Bilhete key={b.codigo} b={b} />
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/eventos#meus-bilhetes" className={`${BOTAO_MEDIO} ${AMARELO}`}>
                Ver meus bilhetes
              </Link>
              <Link href="/eventos" className={BOTAO_MEDIO}>
                Voltar aos eventos
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
