import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Handshake, Landmark, ShieldCheck } from "lucide-react";
import { institutionalNetwork, supportersAndFunders } from "@/data/partners";

interface PartnersSectionProps {
  compact?: boolean;
}

export function PartnersSection({ compact = false }: PartnersSectionProps) {
  return (
    <section className="below-fold-section border-t border-brand-blue/10 bg-brand-cream-dark/45 py-16 sm:py-20">
      <div className="container-page space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="section-badge">
              <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
              Rede de Apoio & Financiadores
            </span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Parceiros, Conselhos e Apoiadores
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
              O trabalho do Recanto Cristo Vivo é sustentado pela articulação com a
              rede pública socioassistencial (SUAS) e pela confiança de financiadores,
              empresas e profissionais parceiros.
            </p>
          </div>
          <Link
            href="/como-ajudar#empresas"
            className="btn-outline self-start sm:self-auto"
          >
            Quero tornar minha empresa parceira
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* REDE PÚBLICA E CERTIFICAÇÕES */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-blue">
            <Landmark className="h-4 w-4 text-brand-coral-dark" aria-hidden="true" />
            Rede Pública, Conselhos e Reconhecimentos Oficiais
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {institutionalNetwork.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-brand-blue/10 bg-white p-5 shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-3 py-1 text-[11px] font-extrabold text-brand-blue">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    {item.acronym}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-extrabold text-brand-blue">
                    {item.name}
                  </h3>
                  {!compact && (
                    <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                      {item.role}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FINANCIADORES E APOIADORES */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-blue">
            <Building2 className="h-4 w-4 text-brand-coral-dark" aria-hidden="true" />
            Financiadores, Empresas e Rede Apoiadora
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {supportersAndFunders.map((supporter) => (
              <div
                key={supporter.id}
                className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-brand-coral-soft px-3 py-1 text-[11px] font-extrabold text-brand-coral-dark">
                    {supporter.category}
                  </span>
                  {supporter.logoUrl && (
                    <Image
                      src={supporter.logoUrl}
                      alt={supporter.name}
                      width={80}
                      height={32}
                      className="h-8 w-auto object-contain"
                    />
                  )}
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-brand-blue">
                  {supporter.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {supporter.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
