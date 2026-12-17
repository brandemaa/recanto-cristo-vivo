import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  HelpCircle,
  MessageCircle,
  PieChart,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import {
  governanceFAQ,
  resourceAllocation,
  transparencyDocuments,
} from "@/data/transparency";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Portal da Transparência",
  path: "/transparencia",
  description:
    "Dados oficiais da OSC Recanto Cristo Vivo (CNPJ 03.603.701/0001-03), destinação de recursos, estatuto, relatórios de atividades e prestação de contas.",
  keywords: [
    "Portal da Transparência",
    "Recanto Cristo Vivo CNPJ",
    "prestação de contas OSC",
    "governança terceiro setor",
  ],
  image: {
    url: "/images/fotos/espaco-patio.jpg",
    width: 1600,
    height: 1200,
    alt: "Pátio amplo e arborizado do Recanto Cristo Vivo em Valparaíso de Goiás",
  },
});

export default function TransparenciaPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Portal da Transparência", path: "/transparencia" },
        ])}
      />
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Governança & Prestação de Contas
          </span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Transparência em cada doação recebida
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Atuamos com seriedade desde 1985 para que cada doador pessoa física,
            empresa parceira ou conselho possa acompanhar como transformamos
            recursos em cuidado real.
          </p>
        </div>
      </section>

      {/* DADOS CADASTRAIS OFICIAIS */}
      <section className="py-12 sm:py-16">
        <div className="container-page space-y-12">
          <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10">
            <h2 className="font-display text-2xl font-black text-brand-blue">
              Identificação Institucional (OSC)
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  Nome Institucional
                </p>
                <p className="mt-1 font-display text-base font-extrabold text-brand-blue">
                  {siteConfig.legalName}
                </p>
              </div>
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  CNPJ & Chave PIX Oficial
                </p>
                <p className="mt-1 font-mono text-base font-extrabold text-brand-coral-dark">
                  {siteConfig.cnpj}
                </p>
              </div>
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  Natureza Jurídica
                </p>
                <p className="mt-1 text-sm font-bold text-brand-blue">
                  Organização da Sociedade Civil (sem fins lucrativos)
                </p>
              </div>
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  Fundação
                </p>
                <p className="mt-1 text-sm font-bold text-brand-blue">
                  Desde {siteConfig.foundedYear} (+40 anos de atuação)
                </p>
              </div>
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  Dirigentes Responsáveis
                </p>
                <p className="mt-1 text-sm font-bold text-brand-blue">
                  {siteConfig.leaders.names}
                </p>
              </div>
              <div className="rounded-2xl bg-brand-cream p-4">
                <p className="text-xs font-bold uppercase text-brand-muted">
                  Endereço da Sede
                </p>
                <p className="mt-1 text-sm font-bold text-brand-blue">
                  {siteConfig.address.full}
                </p>
              </div>
            </div>
          </div>

          {/* CERTIFICAÇÕES, CONSELHOS E REDE SUAS */}
          <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10">
            <h2 className="font-display text-2xl font-black text-brand-blue">
              Registros, Conselhos e Certificações Oficiais
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              Habilitações jurídicas e socioassistenciais que respaldam parcerias com
              o poder público e projetos incentivados para empresas e pessoas físicas.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {siteConfig.credentials.map((cred) => (
                <div
                  key={cred.id}
                  className="rounded-2xl border border-brand-blue/10 bg-brand-cream/60 p-5"
                >
                  <span className="inline-block rounded-full bg-brand-blue px-3 py-1 text-[11px] font-extrabold text-white">
                    {cred.badge}
                  </span>
                  <h3 className="mt-3 font-display text-base font-extrabold text-brand-blue">
                    {cred.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* APLICAÇÃO DOS RECURSOS */}
          <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="section-badge">
                  <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
                  Distribuição Operacional
                </span>
                <h2 className="mt-2 font-display text-2xl font-black text-brand-blue sm:text-3xl">
                  Para onde vai a sua doação
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-brand-muted">
                Estimativa operacional da aplicação dos recursos para sustentar mais de
                140 crianças/dia e +10.000 refeições mensais.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {resourceAllocation.map((item, idx) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-brand-blue/10 bg-brand-cream/50 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      id={`alloc-label-${idx}`}
                      className="font-display text-base font-extrabold text-brand-blue"
                    >
                      {item.label}
                    </h3>
                    <span className="font-display text-xl font-black text-brand-coral-dark">
                      {item.percentage}%
                    </span>
                  </div>
                  <progress
                    className="modern-progress mt-3"
                    max={100}
                    value={item.percentage}
                    aria-labelledby={`alloc-label-${idx}`}
                    style={{ "--progress-fill": item.fillColor } as CSSProperties}
                  />
                  <p className="mt-2.5 text-xs leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* DOCUMENTOS E RELATÓRIOS */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="section-badge">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Acervo Documental
                </span>
                <h2 className="mt-2 font-display text-2xl font-black text-brand-blue sm:text-3xl">
                  Documentos, Estatuto e Relatórios
                </h2>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Olá! Gostaria de solicitar a pasta completa de documentos institucionais / certidões do Recanto Cristo Vivo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline self-start sm:self-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                Solicitar pasta completa
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {transparencyDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-brand-blue">
                        {doc.category}
                      </span>
                      <span className="text-brand-coral-dark">{doc.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-extrabold text-brand-blue">
                      {doc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {doc.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-brand-blue/10 pt-4">
                    {doc.fileUrl ? (
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary w-full py-2.5 text-xs"
                      >
                        Baixar PDF Oficial
                      </a>
                    ) : (
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Gostaria de solicitar uma cópia digital do documento: ${doc.title} (${doc.year}) do Recanto Cristo Vivo.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline w-full py-2.5 text-xs"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                        Solicitar cópia via Secretaria
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ DE TRANSPARÊNCIA */}
          <section
            aria-labelledby="faq-transparencia-heading"
            className="modern-faq rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10"
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-6 w-6 text-brand-coral-dark" aria-hidden="true" />
              <h2
                id="faq-transparencia-heading"
                className="font-display text-2xl font-black text-brand-blue"
              >
                Perguntas Frequentes sobre Transparência
              </h2>
            </div>

            <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
              {governanceFAQ.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="rounded-2xl border border-brand-blue/10 bg-brand-cream/50 p-5"
                >
                  <summary className="font-display text-base font-extrabold text-brand-blue">
                    {faq.question}
                  </summary>
                  <p className="mt-3 ps-7 text-sm leading-relaxed text-brand-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-blue/10 pt-6">
              <p className="text-sm text-brand-muted">
                Quer agendar uma visita de auditoria ou parceria corporativa?
              </p>
              <Link href="/contato" className="btn-primary">
                Agendar visita presencial
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
