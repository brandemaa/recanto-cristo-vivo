import type { NewsArticle } from "@/data/news";
import { siteConfig } from "@/data/siteConfig";
import { SITE_URL, toAssetUrl, toCanonicalUrl } from "@/lib/site";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildGlobalGraphJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["NGO", "Organization"],
        "@id": ORGANIZATION_ID,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: toCanonicalUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: toAssetUrl("/brand/logo-horizontal.png"),
          width: 608,
          height: 224,
        },
        image: {
          "@type": "ImageObject",
          url: toAssetUrl("/images/fotos/hero-criancas.jpg"),
          width: 1600,
          height: 1200,
        },
        description:
          "Organização da Sociedade Civil sem fins lucrativos que atua desde 1985 atendendo crianças, adolescentes e famílias em situação de vulnerabilidade em Valparaíso de Goiás.",
        foundingDate: String(siteConfig.foundedYear),
        taxID: siteConfig.cnpj,
        email: siteConfig.contact.email,
        telephone: "+55-62-99984-4541",
        contactPoint: siteConfig.contact.phones.map((phone) => ({
          "@type": "ContactPoint",
          telephone: phone.href.replace(/^tel:/, ""),
          contactType: phone.label,
          areaServed: "BR",
          availableLanguage: ["pt-BR"],
        })),
        address: {
          "@type": "PostalAddress",
          streetAddress: `${siteConfig.address.street}, ${siteConfig.address.neighborhood}`,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          addressCountry: "BR",
        },
        sameAs: [siteConfig.contact.instagramUrl],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: toCanonicalUrl("/"),
        name: siteConfig.name,
        description:
          "Portal institucional do Recanto Cristo Vivo: projetos sociais, doações via Amigo da Criança e PIX, voluntariado, notícias e transparência.",
        inLanguage: "pt-BR",
        publisher: {
          "@id": ORGANIZATION_ID,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

export function buildNewsArticleJsonLd(
  article: NewsArticle
): Record<string, unknown> {
  const articleUrl = toCanonicalUrl(`/noticias/${article.slug}`);
  const publishedIso = `${article.isoDate}T09:00:00-03:00`;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    datePublished: publishedIso,
    dateModified: publishedIso,
    inLanguage: "pt-BR",
    image: {
      "@type": "ImageObject",
      url: toAssetUrl(article.coverImage),
      width: article.coverWidth,
      height: article.coverHeight,
    },
    author: {
      "@type": "NGO",
      "@id": ORGANIZATION_ID,
      name: siteConfig.name,
      url: toCanonicalUrl("/"),
    },
    publisher: {
      "@type": "NGO",
      "@id": ORGANIZATION_ID,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: toAssetUrl("/brand/logo-horizontal.png"),
        width: 608,
        height: 224,
      },
    },
    articleBody: article.content.join("\n\n"),
  };
}
