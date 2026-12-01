import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, CalendarCheck, Check, Clock, Hand, LayoutDashboard, MessageCircle, MessagesSquare, Settings2, Sparkles, Users, X } from "lucide-react";
import { atende, atendeWhatsapp } from "@/content/atende";
import ContactButton from "@/components/contact/ContactButton";
import Reveal from "@/components/ui/Reveal";
import Wave from "@/components/ui/Wave";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: atende.seo.title,
  description: atende.seo.description,
  alternates: { canonical: "/atendimento-whatsapp-ia/" },
  openGraph: { title: `${atende.seo.title} | AW3S`, description: atende.seo.description, url: "/atendimento-whatsapp-ia/" },
};

// Dados estruturados da página: o serviço (ligado à organização do layout) e as perguntas frequentes
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/atendimento-whatsapp-ia/#servico`,
      name: "Atende+ · Atendimento no WhatsApp com inteligência artificial",
      serviceType: "Atendimento automatizado no WhatsApp com inteligência artificial",
      description: atende.seo.description,
      provider: { "@id": `${SITE_URL}/#organizacao` },
      areaServed: { "@type": "Country", name: "Brasil" },
      url: `${SITE_URL}/atendimento-whatsapp-ia/`,
    },
    {
      "@type": "FAQPage",
      mainEntity: atende.faq.itens.map((f) => ({
        "@type": "Question",
        name: f.p,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    },
  ],
};

const ICONES_PROBLEMA = [Clock, Users, Bot];
const ICONES_PASSOS = [MessageCircle, Sparkles, CalendarCheck, Check];
const ICONES_IMPLANTACAO = [MessagesSquare, Settings2, Hand];
const ICONES_RECURSOS = [LayoutDashboard, Users, Hand, Sparkles];

function BotaoWhats({ claro = false, children }: { claro?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={atendeWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold shadow-glow transition duration-300 hover:-translate-y-0.5 ${
        claro ? "bg-white text-brand-deep hover:bg-cyan hover:text-white" : "bg-[#25D366] text-[#04140B] hover:bg-white"
      }`}
    >
      <MessageCircle className="size-5" />
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Cabecalho({ kicker, title, text, centro = false }: { kicker: string; title: string; text?: string; centro?: boolean }) {
  return (
    <Reveal direction="up" className={centro ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-indigo uppercase">{kicker}</p>
      <h2 className="mb-4 font-display text-3xl leading-tight text-navy md:text-[40px]">{title}</h2>
      {text && <p className="text-[15px] leading-relaxed text-muted md:text-base">{text}</p>}
    </Reveal>
  );
}

export default function AtendimentoWhatsappIaPage() {
  const { hero, chat, problema, comparativo, comoFunciona, implantacao, recursos, faq, final } = atende;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Topo: espelho da dor + conversa respondida na hora */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div aria-hidden className="absolute inset-0 bg-[url('/images/bg-homepage-high.png')] bg-cover bg-center opacity-[0.12]" />
        <div className="container-site relative grid items-center gap-12 pt-14 pb-28 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-36">
          <div>
            <Reveal direction="up">
              <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-cyan uppercase">{hero.kicker}</p>
            </Reveal>
            <Reveal direction="up" delay={120}>
              <h1 className="mb-6 font-display text-[34px] leading-[1.18] md:text-[44px]">{hero.title}</h1>
            </Reveal>
            <Reveal direction="up" delay={240}>
              <p className="mb-8 max-w-xl text-[15px] leading-relaxed font-light md:text-[17px]">{hero.text}</p>
            </Reveal>
            <Reveal direction="up" delay={360}>
              <div className="flex flex-wrap items-center gap-4">
                <BotaoWhats>{hero.ctaWhats}</BotaoWhats>
                <ContactButton className="rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-medium transition hover:bg-white hover:text-brand-deep">
                  {hero.ctaContato}
                </ContactButton>
              </div>
              <p className="mt-4 max-w-md text-[13px] text-white/70">{hero.nota}</p>
            </Reveal>
          </div>

          <Reveal direction="left" delay={200} className="flex justify-center md:justify-end">
            <div className="w-full max-w-[340px] rounded-[2.4rem] border-[10px] border-[#0b1020] bg-[#0b141a] shadow-2xl">
              <div className="flex items-center gap-3 rounded-t-[1.7rem] bg-[#1f2c33] px-4 py-3">
                <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-[#04140B]"><MessageCircle className="size-5" /></span>
                <div>
                  <p className="text-sm font-semibold">Sua clínica</p>
                  <p className="text-[11px] text-[#8696a0]">online · responde na hora</p>
                </div>
              </div>
              <ul className="space-y-2.5 px-3 py-4" aria-label="Exemplo ilustrativo de conversa no WhatsApp">
                {chat.map((m, i) => (
                  <li key={i} className={`flex ${m.de === "cliente" ? "justify-start" : "justify-end"}`}>
                    <p className={`max-w-[82%] rounded-xl px-3 py-2 text-[13px] leading-snug ${m.de === "cliente" ? "rounded-tl-none bg-[#202c33]" : "rounded-tr-none bg-[#005c4b]"}`}>
                      {m.texto}
                      <span className="mt-1 block text-right text-[10px] text-white/55">{m.hora}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <p className="pb-4 text-center text-[10px] text-white/40">conversa ilustrativa</p>
            </div>
          </Reveal>
        </div>
        <Wave position="bottom" className="text-white" />
      </section>

      {/* Problema: aversão à perda */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={problema.kicker} title={problema.title} text={problema.text} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {problema.itens.map((it, i) => {
              const Icone = ICONES_PROBLEMA[i]
              return (
                <Reveal key={it.titulo} direction="up" delay={i * 150}>
                  <article className="h-full rounded-xl border border-surface bg-white p-8 shadow-card">
                    <span className="mb-5 grid size-12 place-items-center rounded-full bg-coral/15 text-coral"><Icone className="size-6" /></span>
                    <h3 className="mb-2 font-display text-xl text-ink">{it.titulo}</h3>
                    <p className="text-sm leading-6 text-muted">{it.texto}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Comparativo: contraste */}
      <section className="bg-surface py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={comparativo.kicker} title={comparativo.title} text={comparativo.text} />
          <Reveal direction="up" delay={150}>
            <div className="mt-10 overflow-x-auto rounded-xl bg-white shadow-card">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-surface">
                    <th className="p-5 font-semibold text-muted"> </th>
                    <th className="p-5 font-semibold text-muted">Robô de menu</th>
                    <th className="p-5 font-semibold text-brand-deep">Atende+</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativo.linhas.map((l) => (
                    <tr key={l.item} className="border-b border-surface last:border-0">
                      <th className="p-5 font-semibold text-ink">{l.item}</th>
                      <td className="p-5 text-muted"><span className="inline-flex items-start gap-2"><X className="mt-0.5 size-4 shrink-0 text-coral" />{l.robo}</span></td>
                      <td className="p-5 text-ink"><span className="inline-flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[#1aa152]" />{l.atende}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Como funciona: demonstração */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={comoFunciona.kicker} title={comoFunciona.title} text={comoFunciona.text} centro />
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {comoFunciona.passos.map((p, i) => {
              const Icone = ICONES_PASSOS[i]
              return (
                <Reveal key={p.titulo} direction="up" delay={i * 130}>
                  <li className="relative h-full rounded-xl bg-white p-7 shadow-card">
                    <span className="absolute top-5 right-6 font-display text-4xl text-surface">{i + 1}</span>
                    <span className="mb-5 grid size-12 place-items-center rounded-full bg-brand-gradient text-white"><Icone className="size-6" /></span>
                    <h3 className="mb-2 font-display text-lg text-ink">{p.titulo}</h3>
                    <p className="text-sm leading-6 text-muted">{p.texto}</p>
                  </li>
                </Reveal>
              )
            })}
          </ol>
          <Reveal direction="up" delay={200}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink">{comoFunciona.nota}</p>
          </Reveal>
        </div>
      </section>

      {/* Implantação: esforço zero */}
      <section className="bg-brand-gradient relative overflow-hidden text-white">
        <Wave position="top" className="text-white" />
        <div className="container-site relative grid gap-10 pt-32 pb-24 md:grid-cols-[1fr_1.4fr] md:pt-40">
          <Reveal direction="up">
            <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">{implantacao.kicker}</p>
            <h2 className="mb-4 font-display text-3xl leading-tight md:text-[40px]">{implantacao.title}</h2>
            <p className="text-[15px] leading-relaxed md:text-base">{implantacao.text}</p>
          </Reveal>
          <div className="grid gap-4">
            {implantacao.itens.map((it, i) => {
              const Icone = ICONES_IMPLANTACAO[i]
              return (
                <Reveal key={it.titulo} direction="left" delay={i * 140}>
                  <div className="flex gap-4 rounded-xl bg-white/10 p-5 backdrop-blur">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand-deep"><Icone className="size-5" /></span>
                    <div>
                      <h3 className="font-display text-lg">{it.titulo}</h3>
                      <p className="text-sm leading-6 text-white/85">{it.texto}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
        <Wave position="bottom" className="text-white" />
      </section>

      {/* Recursos + para quem: humanização */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={recursos.kicker} title={recursos.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recursos.itens.map((it, i) => {
              const Icone = ICONES_RECURSOS[i]
              return (
                <Reveal key={it.titulo} direction="up" delay={i * 120}>
                  <article className="h-full rounded-xl bg-white p-7 shadow-card">
                    <Icone className="mb-4 size-7 text-purple-dark" />
                    <h3 className="mb-2 font-display text-lg text-ink">{it.titulo}</h3>
                    <p className="text-sm leading-6 text-muted">{it.texto}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
          <Reveal direction="up" delay={150}>
            <div className="mt-12 rounded-xl bg-surface p-8">
              <h3 className="mb-4 font-display text-2xl text-navy">{recursos.paraQuem.title}</h3>
              <ul className="flex flex-wrap gap-3">
                {recursos.paraQuem.itens.map((p) => {
                  const href = { "Clínicas de estética": "/atendimento-whatsapp-ia/clinicas-de-estetica/", "Clínicas odontológicas": "/atendimento-whatsapp-ia/clinicas-odontologicas/" }[p];
                  return (
                    <li key={p} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">
                      {href ? <Link href={href} className="text-brand-deep underline-offset-4 hover:underline">{p} →</Link> : p}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="bg-surface py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={faq.kicker} title={faq.title} />
          <div className="mt-10 grid gap-3">
            {faq.itens.map((f, i) => (
              <Reveal key={f.p} direction="up" delay={i * 80}>
                <details className="group rounded-xl bg-white p-6 shadow-card open:shadow-glow-soft">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-ink">
                    {f.p}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-brand-deep transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.r}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fechamento: recompensa imediata */}
      <section className="bg-brand-deep relative overflow-hidden text-white">
        <Wave position="top" className="text-surface" />
        <div className="container-site relative pt-32 pb-24 text-center md:pt-40">
          <Reveal direction="up">
            <h2 className="mx-auto mb-4 max-w-2xl font-display text-3xl leading-tight md:text-[42px]">{final.title}</h2>
            <p className="mx-auto mb-9 max-w-xl text-[15px] font-light md:text-lg">{final.text}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <BotaoWhats claro>{hero.ctaWhats}</BotaoWhats>
              <ContactButton className="rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-medium transition hover:bg-white hover:text-brand-deep">
                {hero.ctaContato}
              </ContactButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
