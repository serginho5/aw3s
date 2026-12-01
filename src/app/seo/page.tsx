import type { Metadata } from "next";
import { BarChart3, Bot, Database, FileText, Gauge, Layers, MapPin, Search, Sparkles } from "lucide-react";
import { seo as s } from "@/content/paginas";
import { BotaoContato, BotaoWhats, Comparacao, Fechamento, JsonLdPagina, Perguntas, SecaoCartoes, Topo } from "@/components/paginas/Blocos";

export const metadata: Metadata = {
  title: s.seo.title,
  description: s.seo.description,
  alternates: { canonical: "/seo/" },
  openGraph: { title: `${s.seo.title} | AW3S`, description: s.seo.description, url: "/seo/" },
};

// Visual do topo: uma busca com a "Visão geral criada por IA" no alto e os links lá embaixo (ilustrativo)
function BuscaIlustrativa({ busca }: { busca: string }) {
  return (
    <div className="w-full max-w-[460px] rounded-2xl bg-white p-5 text-ink shadow-2xl" aria-label="Ilustração de uma busca no Google">
      <div className="mb-4 flex items-center gap-3 rounded-full border border-surface px-4 py-2.5 text-sm">
        <Search className="size-4 text-muted" />
        <span>{busca}</span>
      </div>
      <div className="mb-4 rounded-xl bg-gradient-to-br from-[#eef3ff] to-[#f6f0ff] p-4">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-indigo"><Sparkles className="size-4" /> Visão geral criada por IA</p>
        <div className="space-y-1.5">
          <div className="h-2.5 w-[92%] rounded bg-[#d6ddf5]" />
          <div className="h-2.5 w-[80%] rounded bg-[#d6ddf5]" />
          <div className="h-2.5 w-[86%] rounded bg-[#d6ddf5]" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">Concorrente A</span>
          <span className="rounded-full bg-white px-2.5 py-1 shadow-sm">Concorrente B</span>
          <span className="rounded-full border border-dashed border-coral px-2.5 py-1 text-coral">E a sua empresa?</span>
        </div>
      </div>
      <div className="space-y-3 opacity-60">
        {[0, 1, 2].map((k) => (
          <div key={k}>
            <div className="mb-1 h-2.5 w-[45%] rounded bg-[#c8d1ff]" />
            <div className="h-2 w-[85%] rounded bg-surface" />
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[10px] text-muted">ilustração</p>
    </div>
  );
}

export default function SeoPage() {
  return (
    <>
      <JsonLdPagina caminho="/seo/" nome="SEO para empresas" tipo="Otimização para mecanismos de busca (SEO)" descricao={s.seo.description} faq={s.faq.itens} />

      <Topo
        kicker={s.hero.kicker}
        titulo={s.hero.titulo}
        texto={s.hero.texto}
        botoes={<><BotaoContato>{s.hero.cta}</BotaoContato><BotaoWhats href={s.hero.whats} claro>{s.hero.whatsTexto}</BotaoWhats></>}
        visual={<BuscaIlustrativa busca={s.hero.busca} />}
      />

      <SecaoCartoes kicker={s.problema.kicker} titulo={s.problema.titulo} texto={s.problema.texto} itens={s.problema.itens} icones={[Bot, Layers, Search]} cor="coral" />

      <SecaoCartoes kicker={s.frentes.kicker} titulo={s.frentes.titulo} texto={s.frentes.texto} itens={s.frentes.itens} icones={[Gauge, FileText, MapPin, Database]} colunas={4} cinza />

      <SecaoCartoes kicker={s.diagnostico.kicker} titulo={s.diagnostico.titulo} texto={s.diagnostico.texto} itens={s.diagnostico.itens} icones={[Gauge, FileText, BarChart3]} rodape={s.diagnostico.rodape} />

      <Comparacao kicker={s.honestidade.kicker} titulo={s.honestidade.titulo} ruim={s.honestidade.ruim} bom={s.honestidade.bom} />

      <Perguntas kicker={s.faq.kicker} titulo={s.faq.titulo} itens={s.faq.itens} />

      <Fechamento titulo={s.final.titulo} texto={s.final.texto} botoes={<><BotaoContato claro>{s.hero.cta}</BotaoContato><BotaoWhats href={s.hero.whats}>{s.hero.whatsTexto}</BotaoWhats></>} />
    </>
  );
}
