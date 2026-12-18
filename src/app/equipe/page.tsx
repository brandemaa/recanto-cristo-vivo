import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, Sparkles, UserRound, Users } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import {
  CouncilCategory,
  councilMembers,
  founders,
  operationalFronts,
} from "@/data/team";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Diretoria, Conselho e Equipe",
  path: "/equipe",
  description:
    "Conheça os integrantes oficiais da Diretoria Executiva, Conselho Consultivo, Conselho Fiscal e a história dos fundadores Dona Marlene e Delvany no Recanto Cristo Vivo.",
  keywords: [
    "diretoria Recanto Cristo Vivo",
    "conselho Recanto Cristo Vivo",
    "Alenio Silva Campos",
    "Fernanda Cristina Rodrigues dos Santos",
    "equipe SUAS Valparaíso de Goiás",
  ],
  image: {
    url: "/images/fotos/espaco-patio.jpg",
    width: 1600,
    height: 1200,
    alt: "Espaço de convivência do Recanto Cristo Vivo em Valparaíso de Goiás",
  },
});

const categoryToneMap: Record<CouncilCategory, string> = {
  "Diretoria Executiva": "bg-brand-blue-soft text-brand-blue",
  "Conselho Consultivo": "bg-brand-coral-soft text-brand-coral-dark",
  "Conselho Fiscal": "bg-brand-green-soft text-brand-green-dark",
};

const frontToneMap = {
  coral: "bg-brand-coral-soft text-brand-coral-dark",
  blue: "bg-brand-blue-soft text-brand-blue",
  green: "bg-brand-green-soft text-brand-green-dark",
} as const;

export default function EquipePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Diretoria, Conselho e Equipe", path: "/equipe" },
        ])}
      />

      {/* CABEÇALHO */}
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Governança & Pessoas
          </span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Diretoria, Conselho e Equipe
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Conheça os integrantes da Diretoria Executiva, do Conselho Consultivo e do
            Conselho Fiscal responsáveis pela governança, transparência e continuidade
            da obra do Recanto Cristo Vivo em Valparaíso de Goiás.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page space-y-16">
          {/* INTEGRANTES DO CONSELHO E DIRETORIA (8 CARDS DE RETRATO) */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="section-badge">Composição Oficial</span>
              <h2 className="font-display text-2xl font-black text-brand-blue sm:text-3xl">
                Integrantes da Diretoria e dos Conselhos
              </h2>
              <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
                Gestão comprometida com a ética, a prestação de contas e o cuidado
                diário das crianças, adolescentes e famílias atendidas.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {councilMembers.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-warm transition-all motion-safe:hover:-translate-y-1 hover:shadow-warm-lg"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-brand-blue-soft to-brand-cream">
                    {member.photoUrl ? (
                      <Image
                        src={member.photoUrl}
                        alt={`Foto de ${member.name} — ${member.role}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-brand-blue"
                      >
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-blue/15 bg-white shadow-sm">
                          <span className="font-display text-2xl font-black text-brand-blue">
                            {member.initials}
                          </span>
                        </div>
                        <UserRound className="h-5 w-5 text-brand-blue/35" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span
                      className={`inline-block self-start rounded-full px-3 py-1 text-[11px] font-extrabold ${
                        categoryToneMap[member.category]
                      }`}
                    >
                      {member.category}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-brand-blue">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-coral-dark">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* FRENTES DE ATENDIMENTO DIÁRIO (SCFV) */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl font-black text-brand-blue sm:text-3xl">
                Frentes de Atendimento Diário (SCFV)
              </h2>
              <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
                Além da Diretoria e dos Conselhos, o cuidado diário no contraturno
                escolar é executado por frentes multidisciplinares integradas à rede
                SUAS.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {operationalFronts.map((front) => (
                <div
                  key={front.id}
                  className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm"
                >
                  <span
                    className={`inline-block h-2.5 w-10 rounded-full ${
                      frontToneMap[front.accent].split(" ")[0]
                    }`}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-extrabold text-brand-blue">
                    {front.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {front.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* MEMÓRIA DOS FUNDADORES */}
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
