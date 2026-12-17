import type { MetadataRoute } from "next";
import { newsArticles } from "@/data/news";
import { toCanonicalUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();
  const latestArticleIso = newsArticles.reduce(
    (latest, article) => (article.isoDate > latest ? article.isoDate : latest),
    newsArticles[0]?.isoDate ?? "2026-01-01"
  );
  const latestNewsDate = new Date(`${latestArticleIso}T12:00:00.000Z`);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: toCanonicalUrl("/"),
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: toCanonicalUrl("/como-ajudar"),
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: toCanonicalUrl("/projetos"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: toCanonicalUrl("/sobre"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: toCanonicalUrl("/equipe"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: toCanonicalUrl("/transparencia"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: toCanonicalUrl("/noticias"),
      lastModified: latestNewsDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: toCanonicalUrl("/contato"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = newsArticles.map((article) => ({
    url: toCanonicalUrl(`/noticias/${article.slug}`),
    lastModified: new Date(`${article.isoDate}T12:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
