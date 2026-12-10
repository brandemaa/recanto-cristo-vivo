import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Heart, MapPin } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { newsArticles } from "@/data/news";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbJsonLd,
  buildNewsArticleJsonLd,
} from "@/lib/structuredData";

export const dynamicParams = false;

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) {
    return createPageMetadata({
      title: "Notícia não encontrada",
      description: "O artigo solicitado não foi encontrado.",
      path: "/noticias",
      noIndex: true,
    });
  }

  const publishedIso = `${article.isoDate}T09:00:00-03:00`;

  return createPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/noticias/${article.slug}`,
    type: "article",
    keywords: [
      article.category,
      "Recanto Cristo Vivo",
      "Recanto da Comunidade",
      "Valparaíso de Goiás",
    ],
    publishedTime: publishedIso,
    modifiedTime: publishedIso,
    section: article.category,
    authors: [siteConfig.name],
    image: {
      url: article.coverImage,
      width: article.coverWidth,
      height: article.coverHeight,
      alt: article.coverAlt,
    },
  });
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Notícias e Eventos", path: "/noticias" },
          { name: article.title, path: `/noticias/${article.slug}` },
        ])}
      />
      <JsonLd data={buildNewsArticleJsonLd(article)} />

      <div className="container-page max-w-5xl space-y-8">
        <Link
          href="/noticias"
          className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-coral-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para Notícias e Eventos
        </Link>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                <span className="rounded-full bg-brand-coral-soft px-3.5 py-1 text-brand-coral-dark">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-brand-muted">
                  <Calendar className="h-3.5 w-3.5 text-brand-coral-dark" aria-hidden="true" />
                  <time dateTime={article.isoDate}>{article.dateLabel}</time>
                </span>
              </div>

              <h1 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                {article.title}
              </h1>

              <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-muted">
                <MapPin className="h-4 w-4 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                {article.location}
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm sm:p-8">
              <p className="text-base font-semibold leading-relaxed text-brand-blue">
                {article.summary}
              </p>

              <div className="space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                {article.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="border-t border-brand-blue/10 pt-5">
                <h2 className="font-display text-lg font-extrabold text-brand-blue">
                  Destaques desta ação
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {article.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-brand-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-warm-lg">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="rounded-3xl bg-brand-blue p-6 text-white shadow-warm-lg space-y-4">
              <h2 className="font-display text-xl font-extrabold">
                Apoie as próximas ações
              </h2>
              <p className="text-sm text-brand-cream/85">
                Sua contribuição ajuda a manter o café da manhã, o almoço comunitário e
                o acolhimento diário de mais de 140 crianças.
              </p>
              <div className="flex flex-col gap-2.5">
                <Link href="/como-ajudar#amigo-da-crianca" className="btn-primary">
                  <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                  Seja um Amigo da Criança
                </Link>
                <Link
                  href="/como-ajudar#pix"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Doar via PIX (CNPJ)
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
