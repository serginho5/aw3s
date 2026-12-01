import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList, Cloud, EyeOff, Hammer, KeyRound, MessagesSquare, PencilRuler, Rocket, Smartphone, Sparkles } from "lucide-react";
import { aplicativos as a } from "@/content/paginas";
import Reveal from "@/components/ui/Reveal";
import { BotaoContato, BotaoWhats, Fechamento, JsonLdPagina, Perguntas, SecaoCartoes, Topo } from "@/components/paginas/Blocos";

export const metadata: Metadata = {
  title: a.seo.title,
  description: a.seo.description,
  alternates: { canonical: "/desenvolvimento-de-aplicativos/" },
  openGraph: { title: `${a.seo.title} | AW3S`, description: a.seo.description, url: "/desenvolvimento-de-aplicativos/" },
};

export default function AplicativosPage() {
  return (
    <>
      <JsonLdPagina caminho="/desenvolvimento-de-aplicativos/" nome="Desenvolvimento de aplicativos sob medida" tipo="Desenvolvimento de aplicativos" descricao={a.seo.description} faq={a.faq.itens} />

      <Topo
        kicker={a.hero.kicker}
        titulo={a.hero.titulo}
        texto={a.hero.texto}
        botoes={<><BotaoContato>{a.hero.cta}</BotaoContato><BotaoWhats href={a.hero.whats} claro>{a.hero.whatsTexto}</BotaoWhats></>}
        visual={
          <Image
            src="/images/apps/manias-agenda.jpg"
            alt="Telas do aplicativo Manias de Mulher, criado pela AW3S: agenda da colaboradora, novo agendamento e detalhe do atendimento"
            width={1200}
            height={828}
            priority
            sizes="(min-width: 768px) 560px, 95vw"
            className="h-auto w-full max-w-[560px] rounded-2xl shadow-2xl"
          />
        }
      />

      <SecaoCartoes kicker={a.problema.kicker} titulo={a.problema.titulo} texto={a.problema.texto} itens={a.problema.itens} icones={[BookOpen, MessagesSquare, EyeOff]} cor="coral" />

      {/* Portfólio de apps no ar (celular: carrossel horizontal; computador: grade de 2 colunas) */}
      <section className="bg-surface py-20 md:py-24">
        <div className="container-site">
          <Reveal direction="up" className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-indigo uppercase">{a.portfolio.kicker}</p>
            <h2 className="mb-4 font-display text-3xl leading-tight text-navy md:text-[40px]">{a.portfolio.titulo}</h2>
            <p className="text-[15px] leading-relaxed text-muted">{a.portfolio.texto}</p>
          </Reveal>
          <p className="mt-6 text-[13px] font-medium text-indigo sm:hidden">Arraste para o lado para ver mais →</p>
          <div className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto overscroll-x-contain px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
            {a.portfolio.itens.map((app, i) => (
              <Reveal key={app.nome} direction="up" delay={(i % 2) * 140} className="w-[82%] shrink-0 snap-start sm:w-auto">
                <article className="group h-full overflow-hidden rounded-xl bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-glow-soft">
                  <div className="overflow-hidden bg-[#f4f1fb]">
                    <Image src={`/images/apps/${app.img}.jpg`} alt={`Telas do aplicativo ${app.nome}, criado pela AW3S`} width={1600} height={900} sizes="(min-width: 640px) 45vw, 85vw" className="h-auto w-full transition duration-500 group-hover:scale-[1.02]" />
                  </div>
                  <div className="p-6 md:p-7">
                    <p className="mb-1 text-xs font-semibold tracking-[0.15em] text-indigo uppercase">{app.tipo}</p>
                    <h3 className="mb-2 font-display text-xl text-ink">{app.nome}</h3>
                    <p className="text-sm leading-6 text-muted">{app.texto}</p>
                    {"link" in app && app.link && (
                      <Link href={app.link} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-dark underline-offset-4 hover:underline">
                        Conheça o Atende+ <ArrowRight className="size-4" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SecaoCartoes kicker={a.entrega.kicker} titulo={a.entrega.titulo} itens={a.entrega.itens} icones={[Smartphone, KeyRound, Cloud, Sparkles]} colunas={4} />

      <SecaoCartoes kicker={a.processo.kicker} titulo={a.processo.titulo} texto={a.processo.texto} itens={a.processo.itens} icones={[ClipboardList, PencilRuler, Hammer, Rocket]} colunas={4} numerados cinza />

      <Perguntas kicker={a.faq.kicker} titulo={a.faq.titulo} itens={a.faq.itens} />

      <Fechamento titulo={a.final.titulo} texto={a.final.texto} botoes={<><BotaoContato claro>{a.hero.cta}</BotaoContato><BotaoWhats href={a.hero.whats}>{a.hero.whatsTexto}</BotaoWhats></>} />
    </>
  );
}
