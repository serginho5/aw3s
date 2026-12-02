// Blocos comuns das páginas de serviço e de nicho (criação de sites, SEO, Atende+ por nicho).
// Mesmo visual da home e da /atendimento-whatsapp-ia/: azul da marca, ondas, cartões brancos e entrada ao rolar.
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import ContactButton from "@/components/contact/ContactButton";
import Reveal from "@/components/ui/Reveal";
import Wave from "@/components/ui/Wave";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

export type Pergunta = { p: string; r: string };
export type Item = { titulo: string; texto: string };

/** JSON-LD da página: o serviço (ligado à organização do layout) e as perguntas frequentes. */
export function JsonLdPagina({ caminho, nome, tipo, descricao, faq, cidades }: { caminho: string; nome: string; tipo: string; descricao: string; faq: Pergunta[]; cidades?: string[] }) {
  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${caminho}#servico`,
        name: nome,
        serviceType: tipo,
        description: descricao,
        provider: { "@id": `${SITE_URL}/#organizacao` },
        areaServed: cidades?.length
          ? [...cidades.map((c) => ({ "@type": "City", name: `${c}, SP` })), { "@type": "Country", name: "Brasil" }]
          : { "@type": "Country", name: "Brasil" },
        url: `${SITE_URL}${caminho}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />;
}

export function BotaoWhats({ href, claro = false, children }: { href: string; claro?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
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

export function BotaoContato({ children, claro = false }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <ContactButton
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold shadow-glow transition duration-300 hover:-translate-y-0.5 ${
        claro ? "bg-white text-brand-deep hover:bg-cyan hover:text-white" : "bg-cyan text-white hover:bg-white hover:text-brand-deep"
      }`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </ContactButton>
  );
}

export function BotaoSecundario({ children }: { children: React.ReactNode }) {
  return (
    <ContactButton className="rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-medium transition hover:bg-white hover:text-brand-deep">
      {children}
    </ContactButton>
  );
}

/** Topo azul com texto à esquerda e um visual à direita. */
export function Topo({ kicker, titulo, texto, botoes, nota, visual }: { kicker: string; titulo: string; texto: string; botoes: React.ReactNode; nota?: string; visual: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep text-white">
      <div aria-hidden className="absolute inset-0 bg-[url('/images/bg-homepage-high.png')] bg-cover bg-center opacity-[0.12]" />
      <div className="container-site relative grid items-center gap-12 pt-14 pb-28 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-36">
        <div>
          <Reveal direction="up">
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-cyan uppercase">{kicker}</p>
          </Reveal>
          <Reveal direction="up" delay={120}>
            <h1 className="mb-6 font-display text-[34px] leading-[1.18] md:text-[44px]">{titulo}</h1>
          </Reveal>
          <Reveal direction="up" delay={240}>
            <p className="mb-8 max-w-xl text-[15px] leading-relaxed font-light md:text-[17px]">{texto}</p>
          </Reveal>
          <Reveal direction="up" delay={360}>
            <div className="flex flex-wrap items-center gap-4">{botoes}</div>
            {nota && <p className="mt-4 max-w-md text-[13px] text-white/70">{nota}</p>}
          </Reveal>
        </div>
        <Reveal direction="left" delay={200} className="flex justify-center md:justify-end">
          {visual}
        </Reveal>
      </div>
      <Wave position="bottom" className="text-white" />
    </section>
  );
}

/** Celular com uma conversa de WhatsApp (ilustrativa). */
export function CelularConversa({ nome, conversa }: { nome: string; conversa: { de: "cliente" | "ia"; hora: string; texto: string }[] }) {
  return (
    <div className="w-full max-w-[340px] rounded-[2.4rem] border-[10px] border-[#0b1020] bg-[#0b141a] shadow-2xl">
      <div className="flex items-center gap-3 rounded-t-[1.7rem] bg-[#1f2c33] px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-[#04140B]"><MessageCircle className="size-5" /></span>
        <div>
          <p className="text-sm font-semibold">{nome}</p>
          <p className="text-[11px] text-[#8696a0]">online · responde na hora</p>
        </div>
      </div>
      <ul className="space-y-2.5 px-3 py-4" aria-label="Exemplo ilustrativo de conversa no WhatsApp">
        {conversa.map((m, i) => (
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
  );
}

export function Cabecalho({ kicker, titulo, texto, centro = false, claro = false }: { kicker: string; titulo: string; texto?: string; centro?: boolean; claro?: boolean }) {
  return (
    <Reveal direction="up" className={centro ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`mb-2 text-sm font-semibold tracking-[0.18em] uppercase ${claro ? "text-white/80" : "text-indigo"}`}>{kicker}</p>
      <h2 className={`mb-4 font-display text-3xl leading-tight md:text-[40px] ${claro ? "" : "text-navy"}`}>{titulo}</h2>
      {texto && <p className={`text-[15px] leading-relaxed md:text-base ${claro ? "" : "text-muted"}`}>{texto}</p>}
    </Reveal>
  );
}

/** Seção com cabeçalho + grade de cartões com ícone. */
export function SecaoCartoes({ kicker, titulo, texto, itens, icones, cinza = false, cor = "brand", colunas = 3, numerados = false, rodape }: {
  kicker: string; titulo: string; texto?: string; itens: Item[]; icones: LucideIcon[]; cinza?: boolean; cor?: "brand" | "coral"; colunas?: 2 | 3 | 4; numerados?: boolean; rodape?: string;
}) {
  const grade = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[colunas];
  return (
    <section className={`py-20 md:py-24 ${cinza ? "bg-surface" : ""}`}>
      <div className="container-site">
        <Cabecalho kicker={kicker} titulo={titulo} texto={texto} />
        <div className={`mt-12 grid gap-5 ${grade}`}>
          {itens.map((it, i) => {
            const Icone = icones[i % icones.length];
            return (
              <Reveal key={it.titulo} direction="up" delay={i * 130}>
                <article className="relative h-full rounded-xl bg-white p-7 shadow-card md:p-8">
                  {numerados && <span className="absolute top-5 right-6 font-display text-4xl text-surface">{i + 1}</span>}
                  <span className={`mb-5 grid size-12 place-items-center rounded-full ${cor === "coral" ? "bg-coral/15 text-coral" : "bg-brand-gradient text-white"}`}>
                    <Icone className="size-6" />
                  </span>
                  <h3 className="mb-2 font-display text-lg text-ink md:text-xl">{it.titulo}</h3>
                  <p className="text-sm leading-6 text-muted">{it.texto}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        {rodape && (
          <Reveal direction="up" delay={200}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink">{rodape}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Faixa azul em degradê com título à esquerda e itens à direita (implantação, esforço zero). */
export function FaixaAzul({ kicker, titulo, texto, itens, icones }: { kicker: string; titulo: string; texto: string; itens: Item[]; icones: LucideIcon[] }) {
  return (
    <section className="bg-brand-gradient relative overflow-hidden text-white">
      <Wave position="top" className="text-white" />
      <div className="container-site relative grid gap-10 pt-32 pb-24 md:grid-cols-[1fr_1.4fr] md:pt-40">
        <Cabecalho kicker={kicker} titulo={titulo} texto={texto} claro />
        <div className="grid gap-4">
          {itens.map((it, i) => {
            const Icone = icones[i % icones.length];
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
            );
          })}
        </div>
      </div>
      <Wave position="bottom" className="text-white" />
    </section>
  );
}

/** Dois lados lado a lado (não × sim). */
export function Comparacao({ kicker, titulo, texto, ruim, bom }: { kicker: string; titulo: string; texto?: string; ruim: { titulo: string; itens: string[] }; bom: { titulo: string; itens: string[] } }) {
  return (
    <section className="bg-surface py-20 md:py-24">
      <div className="container-site">
        <Cabecalho kicker={kicker} titulo={titulo} texto={texto} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[ruim, bom].map((lado, k) => (
            <Reveal key={lado.titulo} direction="up" delay={k * 150}>
              <div className={`h-full rounded-xl p-8 ${k ? "bg-white shadow-card" : "border border-white/60 bg-white/50"}`}>
                <h3 className={`mb-5 font-display text-xl ${k ? "text-brand-deep" : "text-muted"}`}>{lado.titulo}</h3>
                <ul className="space-y-3">
                  {lado.itens.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm leading-6 text-ink">
                      {k ? <Check className="mt-0.5 size-4 shrink-0 text-[#1aa152]" /> : <X className="mt-0.5 size-4 shrink-0 text-coral" />}
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Lista de etiquetas (segmentos, tipos de site, para quem é). */
export function Etiquetas({ titulo, grupos }: { titulo: string; grupos: { nome: string; itens: string[] }[] }) {
  return (
    <section className="py-16 md:py-20">
      <div className="container-site">
        <Reveal direction="up">
          <div className="rounded-xl bg-surface p-8 md:p-10">
            <h2 className="mb-6 font-display text-2xl text-navy md:text-3xl">{titulo}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {grupos.map((g) => (
                <div key={g.nome}>
                  <p className="mb-3 text-sm font-semibold tracking-[0.15em] text-indigo uppercase">{g.nome}</p>
                  <ul className="flex flex-wrap gap-2.5">
                    {g.itens.map((t) => (
                      <li key={t} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Perguntas({ kicker, titulo, itens }: { kicker: string; titulo: string; itens: Pergunta[] }) {
  return (
    <section className="bg-surface py-20 md:py-24">
      <div className="container-site">
        <Cabecalho kicker={kicker} titulo={titulo} />
        <div className="mt-10 grid gap-3">
          {itens.map((f, i) => (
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
  );
}

export function Fechamento({ titulo, texto, botoes, extra }: { titulo: string; texto: string; botoes: React.ReactNode; extra?: React.ReactNode }) {
  return (
    <section className="bg-brand-deep relative overflow-hidden text-white">
      <Wave position="top" className="text-surface" />
      <div className="container-site relative pt-32 pb-24 text-center md:pt-40">
        <Reveal direction="up">
          <h2 className="mx-auto mb-4 max-w-2xl font-display text-3xl leading-tight md:text-[42px]">{titulo}</h2>
          <p className="mx-auto mb-9 max-w-xl text-[15px] font-light md:text-lg">{texto}</p>
          <div className="flex flex-wrap justify-center gap-4">{botoes}</div>
          {extra && <div className="mt-6 text-sm text-white/80">{extra}</div>}
        </Reveal>
      </div>
    </section>
  );
}
