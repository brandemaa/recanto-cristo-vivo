import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Calculator,
  CheckCircle2,
  FileCheck2,
  Heart,
  MapPin,
  Package,
  QrCode,
  ShieldCheck,
  Users,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/siteConfig";
import { AmigoDaCriancaPlans } from "@/components/AmigoDaCriancaPlans";
import { PixDonationBox } from "@/components/PixDonationBox";
import { IncomeTaxSection } from "@/components/IncomeTaxSection";
import { ContactAndVolunteerForm } from "@/components/ContactAndVolunteerForm";
import { VideoPlayerCard } from "@/components/VideoPlayerCard";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Como Ajudar",
  path: "/como-ajudar",
  description:
    "Participe do programa Amigo da Criança (R$ 30/mês), doe via PIX (CNPJ 03.603.701/0001-03), destine seu Imposto de Renda, doe alimentos/roupas ou seja voluntário.",
  keywords: [
    "como doar Recanto Cristo Vivo",
    "Amigo da Criança",
    "doação PIX CNPJ",
    "destinar Imposto de Renda",
    "voluntariado Valparaíso de Goiás",
  ],
  image: {
    url: "/images/fotos/alimentacao-refeitorio.jpg",
    width: 1600,
    height: 1200,
    alt: "Refeitório do Recanto Cristo Vivo com alimentação diária para crianças",
  },
});

const quickNav = [
  { href: "#amigo-da-crianca", label: "Amigo da Criança", icon: Heart },
  { href: "#pix", label: "PIX & Transferência", icon: QrCode },
  { href: "#itens", label: "Doações Físicas", icon: Package },
  { href: "#empresas", label: "Empresas & Incentivo Fiscal", icon: Building2 },
  { href: "#imposto-de-renda", label: "IR Pessoa Física", icon: Calculator },
  { href: "#voluntariado", label: "Voluntariado", icon: Users },
];

export default function ComoAjudarPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Como Ajudar", path: "/como-ajudar" },
        ])}
      />
      {/* CABEÇALHO DA PÁGINA */}
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-16">
        <div className="container-page max-w-4xl text-center space-y-5">
          <span className="section-badge">
            <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            Cada gesto mantém o Recanto vivo
          </span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Escolha como transformar o presente de uma criança
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Não possuímos fins lucrativos e não contamos com verba fixa. Toda doação
            financeira, cesta básica, hora de voluntariado ou parceria empresarial
            chega diretamente às mãos de quem mais precisa.
          </p>

          <nav
            aria-label="Atalhos de formas de ajudar"
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            {quickNav.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-brand-blue/15 bg-brand-cream px-4 py-2 text-xs font-extrabold text-brand-blue transition hover:border-brand-coral-cta hover:bg-brand-coral-soft hover:text-brand-coral-dark"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 1. AMIGO DA CRIANÇA */}
      <section id="amigo-da-crianca" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="section-badge">Programa Recorrente</span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                Seja um <span className="text-brand-coral">Amigo da Criança</span>
              </h2>
              <p className="text-base leading-relaxed text-brand-muted">
                Com apenas <strong>R$ 30,00 por mês (R$ 1,00 por dia)</strong>, você
                ajuda a sustentar café da manhã, almoço, lanche, reforço escolar,
                esportes e acolhimento cristão para crianças de Valparaíso de Goiás.
              </p>
            </div>
            <div className="lg:col-span-6">
              <VideoPlayerCard
                src="/videos/amigo-da-crianca.mp4"
                poster="/images/fotos/poster-amigo.jpg"
                title="Campanha Seja um Amigo da Criança"
                caption="Entenda como a doação mensal dá previsibilidade ao nosso atendimento."
              />
            </div>
          </div>

          <AmigoDaCriancaPlans />
        </div>
      </section>

      {/* 2. PIX & DADOS BANCÁRIOS */}
      <section
        id="pix"
        className="below-fold-section scroll-mt-24 border-y border-brand-blue/10 bg-brand-cream-dark/50 py-16 sm:py-20"
      >
        <div className="container-page space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="section-badge">Doação Pontual</span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              PIX Oficial e Dados Bancários
            </h2>
            <p className="text-base text-brand-muted">
              Ideal para contribuições avulsas de qualquer valor, ofertas especiais ou
              apoio de campanhas sazonais.
            </p>
          </div>

          <PixDonationBox />

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm sm:p-8 space-y-3">
              <h3 className="font-display text-xl font-extrabold text-brand-blue">
                Outras transferências bancárias & comprovantes
              </h3>
              <p className="text-sm leading-relaxed text-brand-muted">
                {siteConfig.bankAccount.notice}
              </p>
              <p className="text-xs font-semibold text-brand-blue">
                Precisa de recibo de doação? Envie o comprovante para nosso WhatsApp{" "}
                <strong>{siteConfig.contact.whatsappDisplay}</strong> ou confira os
                documentos no{" "}
                <Link href="/transparencia" className="text-brand-coral-dark underline">
                  Portal da Transparência
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-5">
              <VideoPlayerCard
                src="/videos/doacao.mp4"
                poster="/images/fotos/poster-doacao.jpg"
                title="Doação Recanto Cristo Vivo"
                caption="Assista como cada doação se transforma em cuidado real."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. DOAÇÃO DE ITENS FÍSICOS */}
      <section id="itens" className="below-fold-section scroll-mt-24 py-16 sm:py-20">
        <div className="container-page space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="section-badge">
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                Doações Materiais
              </span>
              <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
                O que mais precisamos receber na sede
              </h2>
            </div>

            <div className="rounded-2xl border border-brand-blue/15 bg-white px-5 py-3.5 text-xs shadow-sm">
              <p className="flex items-center gap-1.5 font-extrabold text-brand-blue">
                <MapPin className="h-4 w-4 text-brand-coral-dark" aria-hidden="true" />
                Ponto de Entrega
              </p>
              <p className="mt-1 text-brand-muted">{siteConfig.address.full}</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {siteConfig.physicalDonations.map((group) => (
              <div
                key={group.category}
                className="rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm"
              >
                <h3 className="font-display text-xl font-extrabold text-brand-blue">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EMPRESAS PARCEIRAS & FINANCIAMENTO COM INCENTIVO FISCAL */}
      <section
        id="empresas"
        className="below-fold-section scroll-mt-24 border-y border-brand-blue/10 bg-brand-cream-dark/50 py-16 sm:py-20"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="section-badge">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Empresas Financiadoras • Incentivo Fiscal
            </span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Financie projetos sociais com desconto no imposto (IRPJ)
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              Empresas tributadas pelo <strong>Lucro Real</strong> podem destinar até{" "}
              <strong>1% do Imposto de Renda Pessoa Jurídica (IRPJ)</strong> devido
              para financiar projetos do Recanto Cristo Vivo via{" "}
              <strong>Fundo dos Direitos da Criança e do Adolescente (FIA / CMDCA)</strong>,
              abatendo o valor diretamente do imposto sem custo extra.
            </p>

            <div className="space-y-3 rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm text-sm">
              <p className="flex items-center gap-2 font-display font-extrabold text-brand-blue">
                <ShieldCheck className="h-4 w-4 text-brand-green-dark" aria-hidden="true" />
                Segurança Jurídica e Contábil para sua Empresa
              </p>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start gap-2">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                  <span>
                    Registro ativo no <strong>CMDCA</strong>, <strong>CMAS</strong> e
                    rede <strong>SUAS (SCFV)</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                  <span>
                    Reconhecimento pelo Ministério com <strong>CEBAS</strong>,{" "}
                    <strong>CNEAS</strong> e <strong>Utilidade Pública</strong>{" "}
                    (Municipal, Estadual e Federal).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-dark" aria-hidden="true" />
                  <span>
                    Emissão de certidões, recibos e relatórios de impacto para metas
                    ESG e auditoria contábil.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 rounded-3xl border border-brand-blue/10 bg-white/80 p-5 text-sm">
              <p className="font-display font-extrabold text-brand-blue">
                Outras modalidades corporativas:
              </p>
              <ul className="space-y-1.5 text-xs text-brand-muted">
                <li>• Patrocínio direto de oficinas esportivas, pedagógicas ou refeições</li>
                <li>• Adoção mensal de cotas do programa Amigo da Criança</li>
                <li>• Doação recorrente de alimentos, uniformes ou cestas básicas</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactAndVolunteerForm
              defaultMode="empresa"
              allowModeSwitch={false}
            />
          </div>
        </div>
      </section>

      {/* 5. IMPOSTO DE RENDA PESSOA FÍSICA */}
      <section id="imposto-de-renda" className="below-fold-section scroll-mt-24 py-16 sm:py-20">
        <div className="container-page">
          <IncomeTaxSection />
        </div>
      </section>

      {/* 6. VOLUNTARIADO (PESSOAS FÍSICAS) */}
      <section
        id="voluntariado"
        className="below-fold-section scroll-mt-24 border-t border-brand-blue/10 bg-brand-cream-dark/50 py-16 sm:py-20"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="section-badge">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Programa de Voluntariado
            </span>
            <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
              Doe seu tempo, profissão e cuidado às crianças
            </h2>
            <p className="text-base leading-relaxed text-brand-muted">
              Professores, profissionais de saúde, atletas, músicos, cozinheiros e
              moradores da região somam esforços com nossa equipe técnica no cuidado
              diário das crianças e das famílias.
            </p>
            <div className="space-y-3 rounded-3xl border border-brand-blue/10 bg-white p-6 shadow-warm text-sm">
              <p className="font-display font-extrabold text-brand-blue">
                Frentes abertas para voluntários:
              </p>
              <ul className="space-y-2 text-brand-muted">
                <li>• Reforço escolar, leitura e oficinas educativas no contraturno</li>
                <li>• Esportes (Futebol, Karatê, Jiu-Jitsu e Capoeira)</li>
                <li>• Saúde, odontologia, psicologia e orientação social</li>
                <li>• Apoio na cozinha, organização e ações do Recanto da Comunidade</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactAndVolunteerForm
              defaultMode="voluntariado"
              allowModeSwitch={false}
            />
          </div>
        </div>
      </section>
    </>
  );
}
