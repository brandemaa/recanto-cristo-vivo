import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Clock, Heart, ShieldCheck, Sun, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Quem Somos",
  path: "/sobre",
  description:
    "Conheça a história do Recanto Cristo Vivo, atuando desde 1985 em Valparaíso de Goiás com missão, valores cristãos e cuidado diário de mais de 140 crianças.",
  keywords: [
    "Quem somos Recanto Cristo Vivo",
    "história Recanto Cristo Vivo",
    "OSC desde 1985",
    "Valparaíso de Goiás",
    "Chácara Anhanguera C",
  ],
  image: {
    url: "/images/fotos/convivencia-sorrisos.jpg",
    width: 1600,
    height: 1200,
    alt: "Crianças sorrindo no Recanto Cristo Vivo",
  },
});

const galleryPhotos = [
  {
    src: "/images/fotos/espaco-patio.jpg",
    alt: "Pátio amplo e arborizado do Recanto Cristo Vivo",
    caption: "Área aberta de convivência e brincadeiras",
  },
  {
    src: "/images/fotos/alimentacao-entrega.jpg",
    alt: "Distribuição das refeições preparadas no refeitório",
    caption: "Refeições diárias servidas com carinho",
  },
  {
    src: "/images/fotos/pedagogico-sala.jpg",
    alt: "Sala de orientação pedagógica com crianças e professora",
    caption: "Acompanhamento escolar no contraturno",
  },
  {
    src: "/images/fotos/esporte-futebol.jpg",
    alt: "Crianças jogando futebol no campo gramado do Recanto",
    caption: "Campo esportivo para integração e saúde",
  },
  {
    src: "/images/fotos/recreacao-brinquedo.jpg",
    alt: "Criança brincando no parquinho da instituição",
    caption: "Parquinho infantil e lazer protegido",
  },
  {
    src: "/images/fotos/convivencia-roda.jpg",
    alt: "Crianças uniformizadas reunidas frente ao mural do arco-íris",
    caption: "Amizade, acolhimento e alegria todos os dias",
  },
];

export default function SobrePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Quem Somos", path: "/sobre" },
        ])}
      />
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="section-badge">Nossa História desde 1985</span>
            <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
              Mais de 40 anos protegendo infâncias e fortalecendo famílias
            </h1>
            <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
              O <strong className="text-brand-blue">Recanto Cristo Vivo</strong> é uma
              Organização da Sociedade Civil (OSC) sem fins lucrativos sediada na
              Chácara Anhanguera C, em Valparaíso de Goiás. Desde{" "}
              <strong>1985</strong>, servimos a comunidade oferecendo um espaço seguro
              no contraturno escolar para crianças e adolescentes em situação de
              vulnerabilidade social.
            </p>
            <p className="text-base leading-relaxed text-brand-muted">
              Todos os dias, mais de <strong>140 crianças</strong> recebem café da
              manhã, almoço, lanche, orientação pedagógica, prática esportiva e ensino
              baseado em valores cristãos, enquanto mais de <strong>300 famílias</strong>{" "}
              recebem suporte contínuo.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-brand-cream bg-brand-cream-dark shadow-warm-lg">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/fotos/convivencia-sorrisos.jpg"
                  alt="Crianças sorrindo no Recanto Cristo Vivo"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-4 bg-white p-5">
                <Image
                  src="/brand/logo-vertical.png"
                  alt="Selo Recanto Cristo Vivo"
                  width={56}
                  height={76}
                  className="h-16 w-auto shrink-0 object-contain"
                />
                <div>
                  <p className="font-display text-base font-extrabold text-brand-blue">
                    {siteConfig.leaders.names}
                  </p>
                  <p className="text-xs text-brand-muted">{siteConfig.leaders.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSÃO, VISÃO E VALORES */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="section-badge">Identidade & Propósito</span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Amor, Dignidade e Compromisso
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-coral-soft text-brand-coral-dark">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                Nossa Missão
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Acolher crianças, adolescentes e famílias em vulnerabilidade social em
                Valparaíso de Goiás, garantindo alimentação digna, educação, esporte e
                cuidado integral em um ambiente de amor cristão.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-soft text-brand-blue">
                <Sun className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                Nossa Visão
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Ver cada criança atendida crescer protegida, nutrida, escolarizada e
                preparada para construir um futuro com autonomia, fé e cidadania plena.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green-dark">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                Nossos Valores
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Amor ao próximo, dignidade humana, compromisso com a infância,
                acolhimento familiar, valores cristãos e transparência na gestão de
                cada recurso doado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROTINA DO CONTRATURNO */}
      <section className="bg-brand-blue py-16 text-white sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-cream">
              <Clock className="h-3.5 w-3.5 text-brand-coral-light" aria-hidden="true" />
              Rotina no Espaço Socioassistencial
            </span>
            <h2 className="font-display text-3xl font-black text-white sm:text-4xl">
              Um dia inteiro de cuidado enquanto os pais trabalham
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Acolhida & Café da Manhã",
                text: "Recebemos as crianças do turno inverso da escola com um café da manhã nutritivo e momentos de diálogo.",
              },
              {
                step: "02",
                title: "Reforço & Oficinas",
                text: "Apoio nas tarefas escolares, alfabetização, leitura, palestras educativas e cursos para os jovens.",
              },
              {
                step: "03",
                title: "Almoço & Convivência",
                text: "Mais de 10.000 refeições mensais preparadas com carinho, garantindo energia para crescer com saúde.",
              },
              {
                step: "04",
                title: "Esportes, Lazer & Lanche",
                text: "Karatê, Jiu-Jitsu, Futebol, Capoeira e brincadeiras no pátio antes do lanche da tarde e retorno ao lar.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/15 bg-white/5 p-6"
              >
                <span className="font-display text-3xl font-black text-brand-coral-light">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-cream/85">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="below-fold-section py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <span className="section-badge">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Nossa Estrutura e Vivências
              </span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                Um olhar sobre o dia a dia no Recanto
              </h2>
            </div>
            <Link href="/contato" className="btn-outline self-start sm:self-auto">
              Agendar uma visita presencial
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-warm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-semibold text-brand-blue">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-brand-blue/15 bg-white p-8 shadow-warm sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-coral-soft text-brand-coral-dark">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-brand-blue">
                  Quer caminhar junto com essa história?
                </h3>
                <p className="text-sm text-brand-muted">
                  Veja nossos documentos oficiais no Portal da Transparência ou faça
                  parte do Amigo da Criança.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/transparencia" className="btn-outline">
                Transparência
              </Link>
              <Link href="/como-ajudar" className="btn-primary">
                Quero Ajudar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
