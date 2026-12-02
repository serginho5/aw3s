import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ban, ClipboardList, Gauge, Hammer, LayoutTemplate, MessageCircle, MousePointerClick, Rocket, Search, Smartphone, Snail, Target } from "lucide-react";
import { criacaoDeSites as c } from "@/content/paginas";
import Reveal from "@/components/ui/Reveal";
import { BotaoContato, BotaoWhats, Etiquetas, Fechamento, JsonLdPagina, Perguntas, SecaoCartoes, Topo } from "@/components/paginas/Blocos";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: "/criacao-de-sites/" },
  openGraph: { title: `${c.seo.title} | AW3S`, description: c.seo.description, url: "/criacao-de-sites/" },
};

// Portfólio: sites reais de clientes da AW3S no ar + modelos de demonstração do acervo (nome, contatos, avaliações
// e fotos substituídos) para completar segmentos
const PORTFOLIO = [
  { img: "rio-storage", nome: "Rio Storage", segmento: "Guarda-móveis e self storage", url: "https://riostorage.com.br/" },
  { img: "transvictoria", nome: "Transvictoria", segmento: "Mudanças e guarda-móveis", url: "https://transvictoria.com.br/" },
  { img: "querido-brinco", nome: "Querido Brinco", segmento: "Furo de orelha humanizado", url: "https://queridobrinco.com.br/" },
  { img: "vera-vilarim", nome: "Vera Vilarim", segmento: "Enfermagem e acupuntura", url: "https://veravilarim.com.br/" },
  { img: "modelo-marmoraria", nome: "Modelo de demonstração", segmento: "Marmoraria", url: null },
  { img: "modelo-eventos", nome: "Modelo de demonstração", segmento: "Espaço de eventos", url: null },
];

export default function CriacaoDeSitesPage() {
  return (
    <>
      <JsonLdPagina caminho="/criacao-de-sites/" nome="Agência de criação de sites profissionais" tipo="Criação de sites" descricao={c.seo.description} faq={c.faq.itens} />

      <Topo
        kicker={c.hero.kicker}
        titulo={c.hero.titulo}
        texto={c.hero.texto}
        botoes={<><BotaoContato>{c.hero.cta}</BotaoContato><BotaoWhats href={c.hero.whats} claro>{c.hero.whatsTexto}</BotaoWhats></>}
        visual={
          <div className="relative w-full max-w-[520px]">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl">
              <div className="flex gap-1.5 bg-[#eef0f4] px-3 py-2"><span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" /></div>
              <Image src="/images/portfolio/rio-storage-pc.jpg" alt="Site da Rio Storage criado pela AW3S" width={1440} height={900} priority sizes="(min-width: 768px) 520px, 90vw" className="h-auto w-full" />
            </div>
            <div className="absolute -bottom-8 -left-6 w-[30%] overflow-hidden rounded-[1.2rem] border-[5px] border-[#0b1020] shadow-2xl">
              <Image src="/images/portfolio/rio-storage-celular.jpg" alt="Site da Rio Storage no celular" width={780} height={1688} sizes="160px" className="h-auto w-full" />
            </div>
          </div>
        }
      />

      <SecaoCartoes kicker={c.problema.kicker} titulo={c.problema.titulo} texto={c.problema.texto} itens={c.problema.itens} icones={[Ban, Snail, MousePointerClick]} cor="coral" />

      <SecaoCartoes kicker={c.entrega.kicker} titulo={c.entrega.titulo} itens={c.entrega.itens} icones={[LayoutTemplate, Smartphone, MessageCircle, Search]} colunas={4} cinza />

      {/* Vitrine de modelos (acervo) */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <Reveal direction="up" className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-indigo uppercase">Portfólio</p>
            <h2 className="mb-4 font-display text-3xl leading-tight text-navy md:text-[40px]">Sites que a AW3S colocou no ar</h2>
            <p className="text-[15px] leading-relaxed text-muted">Cada site é desenhado do zero, com um conceito próprio para o segmento e para o cliente de cada empresa.</p>
          </Reveal>
          {/* celular: carrossel horizontal (um site por vez, o próximo aparecendo na borda); computador: grade */}
          <p className="mt-6 text-[13px] font-medium text-indigo sm:hidden">Arraste para o lado para ver mais →</p>
          <div className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {PORTFOLIO.map((m, i) => (
              <Reveal key={m.img} direction="up" delay={(i % 3) * 130} className="w-[76%] shrink-0 snap-start sm:w-auto">
                <figure className="group">
                  <div className="relative overflow-hidden rounded-xl border border-surface bg-white shadow-card transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-glow-soft">
                    <div className="flex gap-1.5 bg-[#eef0f4] px-3 py-2"><span className="size-2 rounded-full bg-[#ff5f57]" /><span className="size-2 rounded-full bg-[#febc2e]" /><span className="size-2 rounded-full bg-[#28c840]" /></div>
                    <Image src={`/images/portfolio/${m.img}-pc.jpg`} alt={m.url ? `Site ${m.nome} (${m.segmento.toLowerCase()}) criado pela AW3S` : `Modelo de site para ${m.segmento.toLowerCase()} criado pela AW3S`} width={1440} height={900} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full" />
                    <div className="absolute right-3 bottom-3 w-[24%] overflow-hidden rounded-lg border-[3px] border-[#0b1020] shadow-xl">
                      <Image src={`/images/portfolio/${m.img}-celular.jpg`} alt="" width={780} height={1688} sizes="90px" className="h-auto w-full" />
                    </div>
                  </div>
                  <figcaption className="mt-3 flex items-start justify-between gap-3">
                    <span>
                      <span className="block text-sm font-semibold text-ink">{m.nome}</span>
                      <span className="block text-[13px] text-muted">{m.segmento}{m.url ? "" : " · nome e contatos substituídos"}</span>
                    </span>
                    {m.url && (
                      <a href={m.url} target="_blank" rel="noopener" className="shrink-0 text-[13px] font-semibold text-purple-dark underline-offset-4 hover:underline">
                        Ver site no ar ↗
                      </a>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Etiquetas titulo={c.tipos.titulo} grupos={c.tipos.grupos} />

      <SecaoCartoes kicker={c.processo.kicker} titulo={c.processo.titulo} texto={c.processo.texto} itens={c.processo.itens} icones={[ClipboardList, Target, Hammer, Rocket]} colunas={4} numerados cinza />

      {/* Site + Atende+ */}
      <section className="py-20 md:py-24">
        <div className="container-site">
          <Reveal direction="up">
            <div className="grid items-center gap-8 rounded-2xl bg-brand-gradient p-8 text-white shadow-glow-soft md:grid-cols-[1.5fr_1fr] md:p-12">
              <div>
                <h2 className="mb-3 font-display text-2xl leading-tight md:text-3xl">{c.atende.titulo}</h2>
                <p className="text-[15px] leading-relaxed text-white/90">{c.atende.texto}</p>
              </div>
              <div className="md:text-right">
                <Link href="/atendimento-whatsapp-ia/" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-deep transition hover:-translate-y-0.5">
                  <Gauge className="size-4" />
                  {c.atende.link}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Perguntas kicker={c.faq.kicker} titulo={c.faq.titulo} itens={c.faq.itens} />

      <Fechamento titulo={c.final.titulo} texto={c.final.texto} botoes={<><BotaoContato claro>{c.hero.cta}</BotaoContato><BotaoWhats href={c.hero.whats}>{c.hero.whatsTexto}</BotaoWhats></>} />
    </>
  );
}
