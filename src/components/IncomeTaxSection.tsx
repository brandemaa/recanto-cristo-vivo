"use client";

import { KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { Building2, Calculator, CheckCircle2, MessageCircle, User } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

export function IncomeTaxSection() {
  const pfTabId = useId();
  const pjTabId = useId();
  const pfTabRef = useRef<HTMLButtonElement | null>(null);
  const pjTabRef = useRef<HTMLButtonElement | null>(null);
  const pfPanelRef = useRef<HTMLDivElement | null>(null);
  const pjPanelRef = useRef<HTMLDivElement | null>(null);

  const [tab, setTab] = useState<"pf" | "pj">("pf");

  useEffect(() => {
    const pfPanel = pfPanelRef.current;
    const pjPanel = pjPanelRef.current;
    const onMatchPf = () => setTab("pf");
    const onMatchPj = () => setTab("pj");

    pfPanel?.addEventListener("beforematch", onMatchPf);
    pjPanel?.addEventListener("beforematch", onMatchPj);

    return () => {
      pfPanel?.removeEventListener("beforematch", onMatchPf);
      pjPanel?.removeEventListener("beforematch", onMatchPj);
    };
  }, []);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    event.preventDefault();
    const nextTab: "pf" | "pj" =
      event.key === "Home"
        ? "pf"
        : event.key === "End"
          ? "pj"
          : tab === "pf"
            ? "pj"
            : "pf";

    setTab(nextTab);
    if (nextTab === "pf") {
      pfTabRef.current?.focus();
    } else {
      pjTabRef.current?.focus();
    }
  };

  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="section-badge">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Incentivo Fiscal Legal
          </span>
          <h2 className="font-display text-3xl font-black text-brand-blue sm:text-4xl">
            Transforme parte do seu Imposto de Renda em futuro
          </h2>
          <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
            Pela legislação brasileira (ECA), cidadãos e empresas podem destinar parte
            do Imposto de Renda devido para projetos voltados à infância e adolescência
            sem gastar nada a mais do que já pagariam ao governo.
          </p>

          <div
            role="tablist"
            aria-label="Modalidade de destinação do Imposto de Renda"
            onKeyDown={handleTabKeyDown}
            className="flex flex-wrap gap-2 pt-2"
          >
            <button
              ref={pfTabRef}
              id={pfTabId}
              type="button"
              role="tab"
              aria-selected={tab === "pf"}
              tabIndex={tab === "pf" ? 0 : -1}
              onClick={() => setTab("pf")}
              className={`modern-tab inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
                tab === "pf"
                  ? "bg-brand-blue text-white shadow-warm"
                  : "border border-brand-blue/15 bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
              }`}
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Pessoa Física (até 6%)
            </button>
            <button
              ref={pjTabRef}
              id={pjTabId}
              type="button"
              role="tab"
              aria-selected={tab === "pj"}
              tabIndex={tab === "pj" ? 0 : -1}
              onClick={() => setTab("pj")}
              className={`modern-tab inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
                tab === "pj"
                  ? "bg-brand-blue text-white shadow-warm"
                  : "border border-brand-blue/15 bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
              }`}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Pessoa Jurídica (até 1%)
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-brand-blue/10 bg-brand-cream p-6 sm:p-8">
            <div className="grid">
              <div
                ref={pfPanelRef}
                role="tabpanel"
                aria-labelledby={pfTabId}
                tabIndex={tab === "pf" ? 0 : undefined}
                hidden={tab !== "pf" ? ("until-found" as unknown as boolean) : undefined}
                className="[grid-area:1/1]"
              >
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
                    Quem declara no modelo completo pode destinar até <strong>6%</strong>{" "}
                    durante o ano-calendário ou até <strong>3%</strong> diretamente no
                    programa da Receita Federal na época da entrega da declaração (via
                    Fundo da Infância e Adolescência — FIA).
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
              </div>

              <div
                ref={pjPanelRef}
                role="tabpanel"
                aria-labelledby={pjTabId}
                tabIndex={tab === "pj" ? 0 : undefined}
                hidden={tab !== "pj" ? ("until-found" as unknown as boolean) : undefined}
                className="[grid-area:1/1]"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-brand-blue">
                      Pessoa Jurídica — Lucro Real
                    </h3>
                    <span className="rounded-full bg-brand-coral-cta px-3 py-1 text-xs font-extrabold text-white">
                      Até 1% do IRPJ
                    </span>
                  </div>
                  <p className="text-sm text-brand-muted">
                    Empresas tributadas pelo <strong>Lucro Real</strong> podem destinar até{" "}
                    <strong>1% do Imposto de Renda Pessoa Jurídica (IRPJ)</strong> devido
                    (antes do adicional) para apoiar projetos infantis regularizados.
                  </p>
                  <ul className="space-y-2.5 text-sm text-brand-ink">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                      <span>
                        Impacto social real em Valparaíso de Goiás alinhado às metas ESG e
                        responsabilidade social da empresa.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-dark" aria-hidden="true" />
                      <span>
                        Fornecemos documentação institucional completa, certidões e
                        relatórios de prestação de contas para o setor contábil.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-blue/10 pt-5">
              <p className="text-xs font-medium text-brand-muted">
                Quer orientações atualizadas para destinar seu IR ou fazer uma doação
                incentivada?
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Olá! Gostaria de receber orientações sobre como destinar parte do meu Imposto de Renda para ajudar o Recanto Cristo Vivo."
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
