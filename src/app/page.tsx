import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { newsArticles } from "@/data/news";
import { AmigoDaCriancaPlans } from "@/components/AmigoDaCriancaPlans";
import { PixDonationBox } from "@/components/PixDonationBox";
import { VideoPlayerCard } from "@/components/VideoPlayerCard";
import { createPageMetadata, DEFAULT_SOCIAL_TITLE } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  absoluteTitle: DEFAULT_SOCIAL_TITLE,
  socialTitle: DEFAULT_SOCIAL_TITLE,
  path: "/",
  description:
    "Desde 1985 em Valparaíso de Goiás, o Recanto Cristo Vivo atende mais de 140 crianças por dia com alimentação, reforço escolar, esportes e valores cristãos. Participe do Amigo da Criança ou doe via PIX.",
  keywords: [
    "Recanto Cristo Vivo",
    "ONG Valparaíso de Goiás",
    "Amigo da Criança",
    "doação via PIX",
    "projeto social crianças",
    "Chácara Anhanguera C",
  ],
});

export default function HomePage() {
  const latestNews = newsArticles.slice(0, 3);

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-coral/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />

        <div className="container-page relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/15 bg-white px-4 py-1.5 text-xs font-extrabold text-brand-blue shadow-sm">
              <Image
                src="/brand/icone-coracao.png"
                alt="Ícone de coração do Recanto Cristo Vivo"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              Desde 1985 em Valparaíso de Goiás • +40 anos de história
            </div>

            <h1 className="font-display text-4xl font-black leading-[1.08] text-brand-blue sm:text-5xl lg:text-6xl">
              Dignidade, cuidado e{" "}
              <span className="text-brand-coral">esperança</span> para cada
              criança.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
              O <strong className="text-brand-blue">Recanto Cristo Vivo</strong>{" "}
              acolhe diariamente mais de <strong>140 crianças e adolescentes</strong>{" "}
              no contraturno escolar com alimentação completa, reforço pedagógico,
              esportes e formação com valores cristãos.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/como-ajudar#amigo-da-crianca" className="btn-primary">
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                Seja um Amigo da Criança
              </Link>
              <Link href="/como-ajudar#pix" className="btn-secondary">
                Fazer Doação via PIX
              </Link>
              <Link href="/sobre" className="btn-outline">
                Conheça nossa história
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-brand-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand-coral-dark" aria-hidden="true" />
                Chácara Anhanguera C — Valparaíso de Goiás
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-green-dark" aria-hidden="true" />
                OSC sem fins lucrativos • CNPJ {siteConfig.cnpj}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-brand-cream-dark shadow-warm-lg">
                <Image
                  src="/images/fotos/hero-criancas.jpg"
                  alt="Crianças uniformizadas sorrindo no pátio do Recanto Cristo Vivo"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-0">
                <div className="sm:absolute sm:-bottom-8 sm:-left-6 sm:w-48 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-warm-lg">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/fotos/menina-correndo.jpg"
                      alt="Aluna do Recanto Cristo Vivo correndo feliz no pátio"
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-brand-blue/10 bg-white p-4 shadow-warm-lg sm:absolute sm:-bottom-6 sm:right-4 sm:max-w-[250px]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-brand-coral-dark">
                    Campanha de 30
                  </p>
                  <p className="mt-1 font-display text-base font-extrabold text-brand-blue">
                    Com R$ 1 por dia você protege uma infância
                  </p>
                  <Link
                    href="/como-ajudar#amigo-da-crianca"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-coral-dark hover:underline"
                  >
                    Apadrinhar com R$ 30/mês
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INDICADORES DE IMPACTO */}
      <section className="relative z-10 py-6 sm:py-10">
        <div className="container-page">
          <div className="grid gap-4 rounded-3xl bg-brand-blue p-6 text-white shadow-warm-lg sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
            {siteConfig.impactMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="font-display text-3xl font-black text-brand-coral-light sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-display text-base font-extrabold text-white">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-cream/85">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. O QUE OFERECEMOS */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="section-badge">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Atendimento no Contraturno Escolar
              </span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                O que construímos todos os dias na vida das crianças
              </h2>
            </div>
            <Link href="/projetos" className="btn-outline self-start sm:self-auto">
              Ver todos os projetos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-warm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-warm-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-cream-dark">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-brand-blue shadow-sm backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-brand-blue">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-brand-coral-dark">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {project.summary}
                    </p>
                  </div>

                  <Link
                    href={`/projetos#${project.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-coral-dark"
                  >
                    Saiba como funciona
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROGRAMA AMIGO DA CRIANÇA + VÍDEO */}
      <section
        id="amigo-da-crianca"
        className="border-y border-brand-blue/10 bg-white py-16 sm:py-24"
      >
        <div className="container-page space-y-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="section-badge">
                <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Apadrinhamento Mensal
              </span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                Seja um <span className="text-brand-coral">Amigo da Criança</span>
              </h2>
              <p className="text-base leading-relaxed text-brand-muted">
                O Recanto Cristo Vivo não possui fins lucrativos e não conta com
                verba fixa. Cada prato de comida, aula de esporte e caderno escolar
                só existem graças à fidelidade de pessoas que caminham conosco todos
                os meses.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-sm">
                <div className="flex items-center gap-2.5 rounded-2xl bg-brand-cream p-3.5 font-semibold text-brand-blue">
                  <Utensils className="h-5 w-5 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                  3 refeições diárias
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-brand-cream p-3.5 font-semibold text-brand-blue">
                  <BookOpen className="h-5 w-5 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                  Reforço e oficinas
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VideoPlayerCard
                src="/videos/amigo-da-crianca.mp4"
                poster="/images/fotos/poster-amigo.jpg"
                title="Conheça o programa Amigo da Criança"
                caption="Assista ao vídeo e veja como R$ 1 por dia transforma o presente de uma criança."
              />
            </div>
          </div>

          <AmigoDaCriancaPlans />
        </div>
      </section>

      {/* 5. DOAÇÃO PONTUAL VIA PIX + OUTRAS FORMAS DE APOIAR */}
      <section className="below-fold-section py-16 sm:py-24">
        <div className="container-page space-y-10">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="section-badge">Ajuda Imediata</span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Sua generosidade mantém nossas portas abertas
            </h2>
            <p className="text-base text-brand-muted">
              Doe qualquer valor de forma instantânea pelo PIX oficial da instituição
              ou conheça outras formas de participar dessa missão.
            </p>
          </div>

          <PixDonationBox />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm">
              <h3 className="font-display text-lg font-extrabold text-brand-blue">
                Doação de Alimentos e Roupas
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Recebemos cestas básicas, itens não perecíveis, roupas, calçados,
                brinquedos e material escolar diretamente em nossa sede.
              </p>
              <Link
                href="/como-ajudar#itens"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-coral-dark hover:underline"
              >
                Ver lista de necessidades
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm">
              <h3 className="font-display text-lg font-extrabold text-brand-blue">
                Destine seu Imposto de Renda
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Pessoas físicas (até 6%) e empresas no Lucro Real (até 1%) podem
                direcionar parte do IR sem nenhum custo adicional.
              </p>
              <Link
                href="/como-ajudar#imposto-de-renda"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-coral-dark hover:underline"
              >
                Entender como funciona
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm">
              <h3 className="font-display text-lg font-extrabold text-brand-blue">
                Voluntariado e Empresas Parceiras
              </h3>
              <p className="mt-2 text-sm text-brand-muted">
                Doe seu tempo em oficinas, saúde, esportes ou torne sua empresa uma
                mantenedora das ações em Valparaíso de Goiás.
              </p>
              <Link
                href="/como-ajudar#voluntariado-empresas"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-coral-dark hover:underline"
              >
                Cadastrar interesse
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIDERANÇA, PROPÓSITO E TRANSPARÊNCIA */}
      <section className="below-fold-section bg-brand-cream-dark/60 py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <VideoPlayerCard
              src="/videos/doacao.mp4"
              poster="/images/fotos/poster-doacao.jpg"
              title="Por que sua doação faz diferença no Recanto"
              caption="Conheça de perto a rotina das nossas crianças e o impacto de cada gesto de amor."
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="section-badge">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Quem Cuida da Obra
            </span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Amor, dignidade e compromisso conduzidos com seriedade
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              À frente do Recanto Cristo Vivo estão o{" "}
              <strong className="text-brand-blue">{siteConfig.leaders.names}</strong>,
              dando continuidade a uma obra iniciada em{" "}
              <strong>{siteConfig.foundedYear}</strong> para acolher famílias em
              vulnerabilidade com portas abertas e prestação de contas transparente.
            </p>
            <figure className="rounded-2xl border-l-4 border-brand-coral-cta bg-white p-5 text-sm italic text-brand-ink shadow-sm">
              <blockquote>&ldquo;{siteConfig.verses.isaiah.text}&rdquo;</blockquote>
              <figcaption className="mt-1.5 font-bold not-italic text-brand-blue">
                — <cite className="not-italic">{siteConfig.verses.isaiah.reference}</cite>
              </figcaption>
            </figure>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/sobre" className="btn-secondary">
                Conhecer nossa história
              </Link>
              <Link href="/transparencia" className="btn-outline">
                Portal da Transparência
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ÚLTIMAS NOTÍCIAS E EVENTOS */}
      <section className="below-fold-section py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <span className="section-badge">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Recanto da Comunidade
              </span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                Ações recentes e campanhas
              </h2>
            </div>
            <Link href="/noticias" className="btn-outline self-start sm:self-auto">
              Ver todas as notícias
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestNews.map((item) => (
              <Link
                key={item.slug}
                href={`/noticias/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-warm transition-all motion-safe:hover:-translate-y-1 hover:shadow-warm-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-cream-dark">
                  <Image
                    src={item.coverImage}
                    alt={item.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-brand-coral-dark">{item.category}</span>
                      <time dateTime={item.isoDate} className="text-brand-muted">
                        {item.dateLabel}
                      </time>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-brand-blue group-hover:text-brand-coral-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-brand-muted">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-brand-blue">
                    Ler detalhes
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
