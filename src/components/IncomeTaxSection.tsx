import { Building2, Calculator, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function IncomeTaxSection() {
  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="section-badge">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Pessoa Física • Incentivo Fiscal
          </span>
          <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
            Destine parte do seu Imposto de Renda Pessoa Física
          </h2>
          <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
            Pela legislação brasileira (ECA), quem declara o IR no{" "}
            <strong>modelo completo</strong> pode destinar parte do imposto devido
            para projetos da infância e adolescência via FIA / CMDCA, sem gastar nada a
            mais do que já pagaria à Receita Federal.
          </p>

          <a
            href="#empresas"
            className="inline-flex items-center gap-2 rounded-2xl border border-brand-blue/15 bg-brand-cream px-4 py-3 text-xs font-bold text-brand-blue transition hover:bg-brand-blue-soft"
          >
            <Building2 className="h-4 w-4 shrink-0 text-brand-coral-dark" aria-hidden="true" />
            Representa uma empresa no Lucro Real? Veja a seção exclusiva para Empresas ↑
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-brand-blue/10 bg-brand-cream p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-brand-blue">
                  Pessoa Física — Declaração Completa
                </h3>
                <span className="rounded-full bg-brand-coral-cta px-3 py-1 text-xs font-extrabold text-white">
                  Até 6% do IR devido
                </span>
              </div>
              <p className="text-sm text-brand-muted">
                Você pode destinar até <strong>6%</strong> do imposto devido durante o
                ano-calendário ou até <strong>3%</strong> diretamente no programa da
                Receita Federal na época da entrega da declaração (via Fundo da
                Infância e Adolescência — FIA / CMDCA).
              </p>
              <ul className="space-y-2.5 text-sm text-brand-ink">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                  <span>
                    Não aumenta o imposto a pagar e também soma na sua restituição caso
                    já tenha tido retenção na fonte.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                  <span>
                    Nossa equipe orienta você ou seu contador sobre o passo a passo e os
                    dados do conselho/fundo municipal vigente.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-blue/10 pt-5">
              <p className="text-xs font-medium text-brand-muted">
                Quer orientações atualizadas para destinar seu IR Pessoa Física?
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Olá! Gostaria de receber orientações sobre como destinar parte do meu Imposto de Renda Pessoa Física para o Recanto Cristo Vivo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2.5 px-5 text-xs"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Falar sobre destinação do IR
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
