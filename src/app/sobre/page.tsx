import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Clock, Heart, ShieldCheck, Sun, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PartnersSection } from "@/components/PartnersSection";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Quem Somos",
  path: "/sobre",
  description:
    "Conheça a história do Recanto Cristo Vivo desde 1985 em Valparaíso de Goiás (Chácaras Anhanguera C): fundação por Dona Marlene e Delvany, atuação na rede SUAS (CRAS/CREAS), SCFV, CMDCA, CMAS, CEBAS e Utilidade Pública.",
  keywords: [
    "Quem somos Recanto Cristo Vivo",
    "história Recanto Cristo Vivo",
    "OSC desde 1985",
    "Valparaíso de Goiás",
    "Chácaras Anhanguera C",
    "Rede SUAS SCFV",
    "CMDCA CMAS CEBAS",
  ],
  image: {
    url: "/images/fotos/espaco-patio.jpg",
    width: 1600,
    height: 1200,
    alt: "Pátio amplo de convivência do Recanto Cristo Vivo em Valparaíso de Goiás",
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
              Organização da Sociedade Civil (OSC) sem fins lucrativos sediada em
              Valparaíso de Goiás, no bairro{" "}
              <strong>{siteConfig.address.neighborhood}</strong>, próximo aos bairros{" "}
              <strong>{siteConfig.address.nearbyNeighborhoods}</strong>.
            </p>
            <p className="text-base leading-relaxed text-brand-muted">
              Desde <strong>1985</strong>, atuamos como parte da rede de apoio do{" "}
              <strong>SUAS (Sistema Único de Assistência Social)</strong> em
              articulação contínua com o <strong>CRAS</strong> e o{" "}
              <strong>CREAS</strong>, prestando um trabalho de{" "}
              <strong>Convivência e Fortalecimento de Vínculos (SCFV)</strong> no
              contraturno escolar para mais de <strong>140 crianças</strong> por dia e
              mais de <strong>300 famílias</strong> acompanhadas.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-brand-cream bg-brand-cream-dark shadow-warm-lg">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/fotos/espaco-patio.jpg"
                  alt="Pátio amplo de convivência e atividades do Recanto Cristo Vivo"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 bg-white p-5">
                <div className="flex items-center gap-4">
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
                <Link
                  href="/equipe"
                  className="shrink-0 text-xs font-bold text-brand-coral-dark hover:underline"
                >
                  Ver equipe →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HISTÓRICO DA FUNDAÇÃO (1985 -> ATUAL) */}
      <section className="py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="section-badge">Nossa Trajetória</span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              De Dona Marlene e Delvany à rede socioassistencial de hoje
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              A história do Recanto Cristo Vivo nasceu da compaixão prática e evoluiu
              ao longo das décadas em sintonia com as políticas de proteção à infância
              e fortalecimento familiar.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <span className="inline-block rounded-full bg-brand-coral-soft px-3.5 py-1 text-xs font-extrabold text-brand-coral-dark">
                1985 • Fundação
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                O olhar de Dona Marlene e Delvany
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Em 1985, <strong>Dona Marlene</strong> e seu filho{" "}
                <strong>Delvany</strong>, profundamente angustiados com o cenário de
                abandono de crianças no país, decidiram agir e criar um espaço de
                acolhimento e proteção na região de Valparaíso de Goiás.
              </p>
            </article>

            <article className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <span className="inline-block rounded-full bg-brand-blue-soft px-3.5 py-1 text-xs font-extrabold text-brand-blue">
                Primeiros Anos • Orfanato
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                Acolhimento em formato de orfanato
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Em sua origem, a instituição foi idealizada e funcionou como{" "}
                <strong>orfanato</strong>, oferecendo moradia, alimentação e proteção
                integral a crianças que não tinham onde ficar ou que haviam perdido o
                vínculo familiar.
              </p>
            </article>

            <article className="rounded-3xl border border-brand-blue/10 bg-white p-7 shadow-warm">
              <span className="inline-block rounded-full bg-brand-green-soft px-3.5 py-1 text-xs font-extrabold text-brand-green-dark">
                Modelo Atual • Rede SUAS
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-brand-blue">
                Contraturno escolar e fortalecimento de vínculos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                Com as mudanças nas diretrizes legais de proteção à infância, que
                passaram a priorizar a convivência familiar e comunitária, o{" "}
                <strong>orfanato foi desativado</strong>. Hoje o Recanto integra a{" "}
                <strong>rede socioassistencial do município</strong>, oferecendo
                atividades no contraturno escolar pelo{" "}
                <strong>Serviço de Convivência e Fortalecimento de Vínculos</strong>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CERTIFICAÇÕES, CONSELHOS E REDE SUAS */}
      <section className="border-y border-brand-blue/10 bg-white py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="section-badge">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Reconhecimento Institucional
            </span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Registros no SUAS, Conselhos e Certificações Oficiais
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              Atuamos com respaldo legal e técnico diante dos órgãos públicos de
              assistência social e defesa de direitos nas esferas municipal, estadual e
              federal.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.credentials.map((cred) => (
              <div
                key={cred.id}
                className="rounded-3xl border border-brand-blue/10 bg-brand-cream/45 p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-brand-blue px-3.5 py-1 text-xs font-extrabold text-white">
                  {cred.badge}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-brand-blue">
                  {cred.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {cred.description}
                </p>
              </div>
            ))}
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

      <PartnersSection />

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
              <Link href="/equipe" className="btn-outline">
                Nossa Equipe
              </Link>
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
