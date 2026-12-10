import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { newsArticles } from "@/data/news";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Notícias e Eventos",
  path: "/noticias",
  description:
    "Acompanhe as ações do Recanto da Comunidade, palestras educativas, campanhas sazonais e o programa Amigo da Criança em Valparaíso de Goiás.",
  keywords: [
    "notícias Recanto Cristo Vivo",
    "Recanto da Comunidade",
    "eventos Valparaíso de Goiás",
    "campanha Amigo da Criança",
  ],
  image: {
    url: "/images/fotos/convivencia-roda.jpg",
    width: 1600,
    height: 1200,
    alt: "Crianças reunidas em ação comunitária no Recanto Cristo Vivo",
  },
});

export default function NoticiasPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Notícias e Eventos", path: "/noticias" },
        ])}
      />
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Mural de Ações e Campanhas
          </span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Notícias e Recanto da Comunidade
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Confira nossos mutirões sociais, palestras educativas, distribuição de
            cestas básicas e campanhas abertas à comunidade de Valparaíso de Goiás.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page grid gap-8 md:grid-cols-2">
          {newsArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/noticias/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-warm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-warm-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-cream-dark">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-brand-coral-soft px-3 py-1 text-brand-coral-dark">
                      {article.category}
                    </span>
                    <time dateTime={article.isoDate} className="text-brand-muted">
                      {article.dateLabel}
                    </time>
                  </div>

                  <h2 className="font-display text-2xl font-black text-brand-blue group-hover:text-brand-coral-dark">
                    {article.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-brand-muted">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-brand-blue/10 pt-4 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 text-brand-muted truncate max-w-[70%]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                    Valparaíso de Goiás
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand-blue">
                    Ler mais
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
