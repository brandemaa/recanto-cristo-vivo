import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Projetos e Oficinas",
  path: "/projetos",
  description:
    "Alimentação diária, reforço escolar, cursos profissionalizantes, Karatê, Jiu-Jitsu, Futebol, Capoeira, recreação e ações comunitárias do Recanto Cristo Vivo.",
  keywords: [
    "projetos sociais Valparaíso",
    "oficinas esportivas crianças",
    "reforço escolar ONG",
    "alimentação infantil gratuita",
    "Recanto da Comunidade",
  ],
  image: {
    url: "/images/fotos/pedagogico-sala.jpg",
    width: 1600,
    height: 1200,
    alt: "Sala de orientação pedagógica com crianças e professora no Recanto Cristo Vivo",
  },
});

export default function ProjetosPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Projetos e Oficinas", path: "/projetos" },
        ])}
      />
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">Nossas Frentes de Atuação</span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Cuidado integral para o corpo, a mente e o futuro
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Cada projeto do Recanto Cristo Vivo responde às necessidades reais das
            crianças e famílias de Valparaíso de Goiás — da segurança alimentar no
            prato à formação cidadã e profissional.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page space-y-14">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                id={project.slug}
                key={project.id}
                className={`scroll-mt-24 overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-6 shadow-warm-lg sm:p-10 ${
                  idx > 1 ? "below-fold-section" : ""
                }`}
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-cream-dark shadow-warm">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand-coral-soft px-3.5 py-1 text-xs font-extrabold text-brand-coral-dark">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-cream px-3.5 py-1 text-xs font-semibold text-brand-blue">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.schedule}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-3.5 py-1 text-xs font-semibold text-brand-blue">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.ageRange}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-black text-brand-blue sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="text-sm font-bold text-brand-coral-dark">
                      {project.subtitle}
                    </p>

                    <div className="space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                      {project.description.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-xl bg-brand-cream/70 p-3 text-xs font-semibold text-brand-ink"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3">
                      <Link
                        href="/como-ajudar#voluntariado-empresas"
                        className="btn-outline py-2.5 px-5 text-xs"
                      >
                        Quero ser voluntário aqui
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="container-page mt-14">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-blue/15 bg-white p-8 shadow-warm sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-xl font-extrabold text-brand-blue sm:text-2xl">
                Quer conhecer nossos projetos de perto?
              </h2>
              <p className="text-sm leading-relaxed text-brand-muted">
                Recebemos visitas agendadas em nossa sede na Chácara Anhanguera C e também
                contamos com uma página dedicada a quem deseja colaborar ou ser voluntário.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contato" className="btn-outline">
                Agendar uma visita
              </Link>
              <Link href="/como-ajudar" className="btn-secondary">
                Como colaborar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
