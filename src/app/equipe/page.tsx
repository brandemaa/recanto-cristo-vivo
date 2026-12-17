import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { founders, teamGroups } from "@/data/team";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Nossa Equipe",
  path: "/equipe",
  description:
    "Conheça a diretoria, equipe técnica socioassistencial (SUAS/SCFV), educadores, oficineiros e equipe de nutrição que cuidam diariamente das crianças do Recanto Cristo Vivo.",
  keywords: [
    "equipe Recanto Cristo Vivo",
    "Pr. Alenio",
    "Pra. Fernanda",
    "equipe técnica SUAS",
    "SCFV Valparaíso de Goiás",
  ],
  image: {
    url: "/images/fotos/espaco-patio.jpg",
    width: 1600,
    height: 1200,
    alt: "Espaço de convivência do Recanto Cristo Vivo em Valparaíso de Goiás",
  },
});

const badgeToneMap = {
  blue: "bg-brand-blue-soft text-brand-blue",
  coral: "bg-brand-coral-soft text-brand-coral-dark",
  green: "bg-brand-green-soft text-brand-green-dark",
} as const;

export default function EquipePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Nossa Equipe", path: "/equipe" },
        ])}
      />

      {/* CABEÇALHO */}
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Pessoas que Cuidam da Obra
          </span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Quem faz o Recanto Cristo Vivo acontecer todos os dias
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Nosso atendimento no Serviço de Convivência e Fortalecimento de Vínculos
            (SCFV) reúne diretoria, equipe técnica socioassistencial, educadores,
            oficineiros de esportes, cozinha e voluntários comprometidos com a
            proteção de crianças e famílias.
          </p>
        </div>
      </section>

      {/* LEGADO DOS FUNDADORES */}
      <section className="py-12 sm:py-16">
        <div className="container-page space-y-14">
          <div className="rounded-[2rem] border border-brand-blue/15 bg-brand-blue p-6 text-white shadow-warm-lg sm:p-10">
            <div className="max-w-3xl space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-cream">
                <Sparkles className="h-3.5 w-3.5 text-brand-coral-light" aria-hidden="true" />
                Raízes da Instituição • Desde 1985
              </span>
              <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
                Memória e Gratidão aos Fundadores
              </h2>
              <p className="text-sm leading-relaxed text-brand-cream/85 sm:text-base">
                Tudo começou com a compaixão de uma mãe e seu filho diante do abandono
                de crianças, dando origem a uma história que já ultrapassa quatro
                décadas em Valparaíso de Goiás.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {founders.map((founder) => (
                <div
                  key={founder.name}
                  className="rounded-3xl border border-white/15 bg-white/10 p-6"
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-brand-coral-light">
                    {founder.role}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-white">
                    {founder.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-cream/90">
                    {founder.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* GRUPOS DA EQUIPE */}
          {teamGroups.map((group) => (
            <div key={group.id} className="space-y-6">
              <div className="max-w-3xl space-y-2">
                <h2 className="font-display text-2xl font-black text-brand-blue sm:text-3xl">
                  {group.title}
                </h2>
                <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
                  {group.subtitle}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {group.members.map((member) => (
                  <article
                    key={member.id}
                    className={`flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-warm transition-all ${
                      member.isLeadership
                        ? "border-brand-coral-cta/40 ring-2 ring-brand-coral/10"
                        : "border-brand-blue/10"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-4">
                        {member.photoUrl ? (
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-brand-blue/15 bg-brand-cream">
                            <Image
                              src={member.photoUrl}
                              alt={member.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            aria-hidden="true"
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-black ${
                              badgeToneMap[group.badgeColor]
                            }`}
                          >
                            {member.initials}
                          </div>
                        )}

                        <div className="min-w-0">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                              badgeToneMap[group.badgeColor]
                            }`}
                          >
                            {member.area}
                          </span>
                          <h3 className="mt-1 font-display text-lg font-extrabold text-brand-blue">
                            {member.name}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-brand-coral-dark">
                        {member.role}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                        {member.bio}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}

          {/* CHAMADA DISCRETA FINAL */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-blue/15 bg-white p-8 shadow-warm sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-xl font-extrabold text-brand-blue sm:text-2xl">
                Quer caminhar junto com a nossa equipe?
              </h2>
              <p className="text-sm leading-relaxed text-brand-muted">
                Profissionais voluntários, parceiros institucionais e empresas podem
                somar forças nas oficinas, saúde, educação e gestão do Recanto.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/transparencia" className="btn-outline">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Transparência
              </Link>
              <Link href="/como-ajudar#voluntariado" className="btn-secondary">
                <Heart className="h-4 w-4" aria-hidden="true" />
                Seja Voluntário(a)
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
