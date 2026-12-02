import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ban, ClipboardList, Compass, Hammer, LayoutTemplate, LineChart, MapPin, MessageCircle, MessageSquareOff, Megaphone, Search, SearchX, Smartphone, UserCheck } from "lucide-react";
import { agenciaMarketing as a, cidadesAtendidas } from "@/content/paginas";
import Reveal from "@/components/ui/Reveal";
import { BotaoContato, BotaoWhats, Cabecalho, Fechamento, JsonLdPagina, Perguntas, SecaoCartoes, Topo } from "@/components/paginas/Blocos";

export const metadata: Metadata = {
  title: a.seo.title,
  description: a.seo.description,
  alternates: { canonical: "/agencia-de-marketing-digital/" },
  openGraph: { title: `${a.seo.title} | AW3S`, description: a.seo.description, url: "/agencia-de-marketing-digital/" },
};

const ICONES_CAMINHO = [Search, LayoutTemplate, MessageCircle, UserCheck];
const ICONES_FRENTES = [LayoutTemplate, Search, Megaphone, MessageCircle, Smartphone];

// Visual do topo: o caminho do cliente, da pesquisa até virar cliente (ilustrativo)
function CaminhoDoCliente() {
  return (
    <ol className="relative w-full max-w-[420px] space-y-3" aria-label="O caminho do cliente até a sua empresa">
      <span aria-hidden className="absolute top-6 bottom-6 left-[27px] w-px bg-gradient-to-b from-cyan via-white/40 to-[#25D366]" />
      {a.hero.caminho.map((p, i) => {
        const Icone = ICONES_CAMINHO[i];
        const ultimo = i === a.hero.caminho.length - 1;
        return (
          <li key={p.titulo} className="relative flex items-center gap-4 rounded-2xl bg-white/10 p-3 pr-5 backdrop-blur">
            <span className={`relative grid size-[38px] shrink-0 place-items-center rounded-full ${ultimo ? "bg-[#25D366] text-[#04140B]" : "bg-white text-brand-deep"}`}>
              <Icone className="size-[18px]" />
            </span>
            <span>
              <span className="block text-[15px] font-semibold">{p.titulo}</span>
              <span className="block text-[13px] text-white/70">{p.texto}</span>
            </span>
            <span className="ml-auto font-display text-2xl text-white/25">{i + 1}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function AgenciaMarketingPage() {
  return (
    <>
      <JsonLdPagina
        caminho="/agencia-de-marketing-digital/"
        nome="Agência de marketing digital"
        tipo="Marketing digital"
        descricao={a.seo.description}
        faq={a.faq.itens}
        cidades={cidadesAtendidas}
      />

      <Topo
        kicker={a.hero.kicker}
        titulo={a.hero.titulo}
        texto={a.hero.texto}
        botoes={<><BotaoContato>{a.hero.cta}</BotaoContato><BotaoWhats href={a.hero.whats} claro>{a.hero.whatsTexto}</BotaoWhats></>}
        visual={<CaminhoDoCliente />}
      />

      <SecaoCartoes kicker={a.problema.kicker} titulo={a.problema.titulo} texto={a.problema.texto} itens={a.problema.itens} icones={[Ban, SearchX, MessageSquareOff]} cor="coral" />

      {/* Frentes: cada cartão leva à página do serviço, quando existe */}
      <section className="bg-surface py-20 md:py-24">
        <div className="container-site">
          <Cabecalho kicker={a.frentes.kicker} titulo={a.frentes.titulo} texto={a.frentes.texto} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {a.frentes.itens.map((it, i) => {
              const Icone = ICONES_FRENTES[i];
              const corpo = (
                <article className="group relative h-full rounded-xl bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow-soft md:p-8">
                  <span className="mb-5 grid size-12 place-items-center rounded-full bg-brand-gradient text-white"><Icone className="size-6" /></span>
                  <h3 className="mb-2 font-display text-lg text-ink md:text-xl">{it.titulo}</h3>
                  <p className="text-sm leading-6 text-muted">{it.texto}</p>
                  {it.href && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo">
                      Saiba mais <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </article>
              );
              return (
                <Reveal key={it.titulo} direction="up" delay={(i % 3) * 130}>
                  {it.href ? <Link href={it.href} className="block h-full">{corpo}</Link> : corpo}
                </Reveal>
              );
            })}
            <Reveal direction="up" delay={260} className="sm:col-span-2 lg:col-span-1">
              <div className="flex h-full flex-col justify-center rounded-xl bg-brand-gradient p-7 text-white shadow-card md:p-8">
                <h3 className="mb-2 font-display text-xl">Não sabe por onde começar?</h3>
                <p className="mb-6 text-sm leading-6 text-white/85">O diagnóstico mostra onde a sua empresa está perdendo cliente hoje e o que fazer primeiro.</p>
                <div><BotaoContato claro>Peça um diagnóstico</BotaoContato></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Onde atendemos: as cidades da área de cobertura do Perfil da Empresa no Google */}
      <section className="py-20 md:py-24">
        <div className="container-site grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-start">
          <Cabecalho kicker={a.regiao.kicker} titulo={a.regiao.titulo} texto={a.regiao.texto} />
          <Reveal direction="up" delay={150}>
            <div className="rounded-xl bg-surface p-7 md:p-8">
              <ul className="flex flex-wrap gap-2.5" aria-label="Cidades atendidas">
                {cidadesAtendidas.map((c) => (
                  <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">
                    <MapPin className="size-3.5 text-indigo" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">{a.regiao.nota}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <SecaoCartoes kicker={a.processo.kicker} titulo={a.processo.titulo} texto={a.processo.texto} itens={a.processo.itens} icones={[Compass, ClipboardList, Hammer, LineChart]} colunas={4} numerados />

      <Perguntas kicker={a.faq.kicker} titulo={a.faq.titulo} itens={a.faq.itens} />

      <Fechamento titulo={a.final.titulo} texto={a.final.texto} botoes={<><BotaoContato claro>{a.hero.cta}</BotaoContato><BotaoWhats href={a.hero.whats}>{a.hero.whatsTexto}</BotaoWhats></>} />
    </>
  );
}
