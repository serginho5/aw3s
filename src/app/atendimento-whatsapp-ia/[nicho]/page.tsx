import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Check, Clock, HeartHandshake, ListChecks, MessageCircle, Settings2, Stethoscope, Users } from "lucide-react";
import { nichos } from "@/content/paginas";
import { BotaoSecundario, BotaoWhats, CelularConversa, FaixaAzul, Fechamento, JsonLdPagina, Perguntas, SecaoCartoes, Topo } from "@/components/paginas/Blocos";

type Nicho = keyof typeof nichos;

// Só os nichos com texto aprovado viram página (o resto dá 404)
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(nichos).map((nicho) => ({ nicho }));
}

export async function generateMetadata({ params }: { params: Promise<{ nicho: string }> }): Promise<Metadata> {
  const { nicho } = await params;
  const n = nichos[nicho as Nicho];
  if (!n) return {};
  const url = `/atendimento-whatsapp-ia/${nicho}/`;
  return { title: n.seo.title, description: n.seo.description, alternates: { canonical: url }, openGraph: { title: `${n.seo.title} | AW3S`, description: n.seo.description, url } };
}

export default async function NichoPage({ params }: { params: Promise<{ nicho: string }> }) {
  const { nicho } = await params;
  const n = nichos[nicho as Nicho];
  if (!n) notFound();

  return (
    <>
      <JsonLdPagina caminho={`/atendimento-whatsapp-ia/${nicho}/`} nome={n.seo.title} tipo="Atendimento automatizado no WhatsApp com inteligência artificial" descricao={n.seo.description} faq={n.faq.itens} />

      <Topo
        kicker={n.hero.kicker}
        titulo={n.hero.titulo}
        texto={n.hero.texto}
        nota={n.hero.nota}
        botoes={<><BotaoWhats href={n.hero.whats}>{n.hero.whatsTexto}</BotaoWhats><BotaoSecundario>Fale com um especialista</BotaoSecundario></>}
        visual={<CelularConversa nome={n.hero.nomeChat} conversa={n.hero.conversa} />}
      />

      <SecaoCartoes kicker={n.dor.kicker} titulo={n.dor.titulo} texto={n.dor.texto} itens={n.dor.itens} icones={[Users, MessageCircle, Clock]} cor="coral" />

      <SecaoCartoes kicker={n.como.kicker} titulo={n.como.titulo} itens={n.como.itens} icones={[ListChecks, HeartHandshake, CalendarCheck, Check]} colunas={4} numerados cinza rodape={n.como.rodape} />

      <FaixaAzul kicker={n.implantacao.kicker} titulo={n.implantacao.titulo} texto={n.implantacao.texto} itens={n.implantacao.itens} icones={[Stethoscope, Settings2, HeartHandshake]} />

      <Perguntas kicker={n.faq.kicker} titulo={n.faq.titulo} itens={n.faq.itens} />

      <Fechamento
        titulo={n.final.titulo}
        texto={n.final.texto}
        botoes={<><BotaoWhats href={n.hero.whats} claro>{n.hero.whatsTexto}</BotaoWhats><BotaoSecundario>Fale com um especialista</BotaoSecundario></>}
        extra={
          <Link href="/atendimento-whatsapp-ia/" className="group inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
            Conheça tudo o que o Atende+ faz <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />
    </>
  );
}
