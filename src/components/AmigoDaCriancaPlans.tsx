"use client";

import { useState } from "react";
import { ArrowRight, Check, Heart, MessageCircle, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig, SponsorshipPlan } from "@/data/siteConfig";

export function AmigoDaCriancaPlans() {
  const [customAmount, setCustomAmount] = useState<string>("150");
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    amountLabel: string;
  } | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);

  const handleSelectPlan = (plan: SponsorshipPlan) => {
    if (plan.gatewayUrl) {
      window.open(plan.gatewayUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setSelectedPlan({
      name: plan.name,
      amountLabel: `R$ ${plan.amount},00/mês`,
    });
  };

  const handleSelectCustom = () => {
    const clean = customAmount.replace(/[^\d.,]/g, "") || "50";
    setSelectedPlan({
      name: "Amigo da Criança (Valor Personalizado)",
      amountLabel: `R$ ${clean}/mês`,
    });
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.pix.keyRaw);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2500);
    } catch {
      setCopiedPix(false);
    }
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {siteConfig.sponsorshipPlans.map((plan) => {
          const isHighlight = Boolean(plan.badge);
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all duration-200 ${
                isHighlight
                  ? "border-2 border-brand-coral bg-white shadow-warm-lg ring-4 ring-brand-coral/10"
                  : "border border-brand-blue/15 bg-white shadow-warm hover:-translate-y-1"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full bg-brand-coral px-3.5 py-1 text-xs font-extrabold text-white shadow">
                  <Sparkles className="h-3 w-3" />
                  {plan.badge}
                </span>
              )}

              <div>
                <p className="font-display text-lg font-extrabold text-brand-blue">
                  {plan.name}
                </p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-sm font-bold text-brand-muted">R$</span>
                  <span className="font-display text-4xl font-black text-brand-ink">
                    {plan.amount}
                  </span>
                  <span className="text-sm font-semibold text-brand-muted">/mês</span>
                </div>
                <p className="mt-1 text-xs font-bold text-brand-coral">
                  {plan.dailyEquivalent}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                  {plan.impact}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPlan(plan)}
                className={`mt-6 w-full ${
                  isHighlight ? "btn-primary" : "btn-secondary"
                }`}
              >
                <Heart className="h-4 w-4 fill-current" />
                Quero apadrinhar
              </button>
            </div>
          );
        })}

        <div className="flex flex-col justify-between rounded-3xl border border-brand-blue/15 bg-brand-blue-soft/60 p-6 shadow-warm">
          <div>
            <p className="font-display text-lg font-extrabold text-brand-blue">
              Outro Valor Mensal
            </p>
            <p className="mt-1 text-xs font-semibold text-brand-muted">
              Defina quanto seu coração desejar contribuir todo mês
            </p>

            <label className="mt-4 block">
              <span className="text-xs font-bold text-brand-blue">
                Valor mensal (R$)
              </span>
              <div className="mt-1.5 flex items-center rounded-2xl border border-brand-blue/20 bg-white px-4 py-2.5 focus-within:border-brand-coral">
                <span className="mr-2 text-sm font-bold text-brand-muted">R$</span>
                <input
                  type="number"
                  min={10}
                  step={5}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-transparent font-display text-2xl font-black text-brand-blue outline-none"
                  aria-label="Valor mensal personalizado em reais"
                />
              </div>
            </label>

            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Contribuições mensais dão previsibilidade para manter alimentação, oficinas
              e atendimento social o ano inteiro.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSelectCustom}
            className="btn-outline mt-6 w-full"
          >
            Contribuir todo mês
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="amigo-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-warm-lg sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              aria-label="Fechar janela"
              className="absolute right-4 top-4 rounded-full p-2 text-brand-muted hover:bg-brand-cream hover:text-brand-blue"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="section-badge">Programa Amigo da Criança</span>
            <h3
              id="amigo-modal-title"
              className="mt-3 font-display text-2xl font-extrabold text-brand-blue"
            >
              {selectedPlan.name} — {selectedPlan.amountLabel}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              Que alegria ter você ao lado das nossas crianças! Escolha abaixo como
              prefere ativar sua contribuição mensal:
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={buildWhatsAppUrl(
                  `Olá! Quero me tornar ${selectedPlan.name} (${selectedPlan.amountLabel}) no Recanto Cristo Vivo. Como faço para ativar minha contribuição mensal?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                Ativar assinatura / carnê pelo WhatsApp
              </a>

              <div className="rounded-2xl border border-brand-blue/15 bg-brand-cream p-4">
                <p className="text-xs font-bold text-brand-blue">
                  Ou agende um PIX Mensal Automático no app do seu banco:
                </p>
                <p className="mt-1 text-xs text-brand-muted">
                  Chave PIX CNPJ:{" "}
                  <strong className="font-mono text-brand-ink">
                    {siteConfig.pix.keyDisplay}
                  </strong>{" "}
                  ({siteConfig.pix.beneficiary})
                </p>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-white px-4 py-2 text-xs font-bold text-brand-blue hover:bg-brand-blue-soft"
                >
                  {copiedPix ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brand-green" />
                      Chave PIX copiada!
                    </>
                  ) : (
                    "Copiar chave CNPJ para PIX recorrente"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
