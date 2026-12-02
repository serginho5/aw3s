import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/atendimento-whatsapp-ia/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/atendimento-whatsapp-ia/clinicas-de-estetica/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/atendimento-whatsapp-ia/clinicas-odontologicas/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/agencia-de-marketing-digital/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/criacao-de-sites/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/seo/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/desenvolvimento-de-aplicativos/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/quem-somos/`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
