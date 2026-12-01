// Dados estruturados (JSON-LD) da AW3S: dizem ao Google e às respostas de IA quem é a empresa, como falar com ela
// e do que ela entende. Renderizado no layout, vale para todas as páginas (guia do Next.js: app/02-guides/json-ld).
// Endereço e CNPJ entram aqui quando forem definidos (aí o tipo pode virar LocalBusiness/ProfessionalService).
import { site } from "@/content/site";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

const dados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacao`,
      name: "AW3S",
      alternateName: "AW3S Agência Digital",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo_aw3s.png`,
      email: site.email,
      telephone: `+${site.whatsapp}`,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${site.whatsapp}`,
          email: site.email,
          availableLanguage: ["pt-BR"],
          areaServed: "BR",
        },
      ],
      areaServed: { "@type": "Country", name: "Brasil" },
      knowsAbout: [
        "Criação de sites",
        "SEO",
        "Atendimento no WhatsApp com inteligência artificial",
        "Agentes de IA para atendimento",
        "Automação de marketing",
      ],
      sameAs: Object.values(site.social),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: "AW3S",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // escapa "<" para não abrir brecha de XSS (recomendação do guia do Next.js)
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\u003c") }}
    />
  );
}
