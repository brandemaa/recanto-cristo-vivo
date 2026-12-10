"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Heart,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig, SponsorshipPlan } from "@/data/siteConfig";
import { copyTextToClipboard, dedupeLiveMessage } from "@/lib/clipboard";
import {
  attachClosedByFallback,
  closeTopLayerDialog,
  supportsTopLayerExit,
} from "@/lib/dialog";

export function AmigoDaCriancaPlans() {
  const customAmountId = useId();
  const modalTitleId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef("");

  const [customAmount, setCustomAmount] = useState<string>("150");
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    amountLabel: string;
  } | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [copyAnnouncement, setCopyAnnouncement] = useState("");

  const closeModal = useCallback(() => {
    void closeTopLayerDialog(dialogRef.current);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedPlan(null);
      setCopyState("idle");
      setCopyAnnouncement("");
    };

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeTopLayerDialog(dialog);
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);
    const cleanupFallback = attachClosedByFallback(dialog, () => {
      void closeTopLayerDialog(dialog);
    });

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      cleanupFallback();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedPlan && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedPlan]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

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
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    const ok = await copyTextToClipboard(siteConfig.pix.keyRaw);
    setCopyState(ok ? "copied" : "error");
    const msg = ok
      ? "Chave PIX CNPJ copiada para a área de transferência."
      : "Não foi possível copiar a chave PIX automaticamente.";
    setCopyAnnouncement(dedupeLiveMessage(msg, lastAnnouncementRef));

    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      setCopyAnnouncement("");
    }, 2600);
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
                  ? "border-2 border-brand-coral-cta bg-white shadow-warm-lg ring-4 ring-brand-coral/10"
                  : "border border-brand-blue/15 bg-white shadow-warm motion-safe:hover:-translate-y-1"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full bg-brand-coral-cta px-3.5 py-1 text-xs font-extrabold text-white shadow">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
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
                <p className="mt-1 text-xs font-bold text-brand-coral-dark">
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
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                Quero apadrinhar
                <span className="visually-hidden">
                  {" "}
                  no plano {plan.name}, R$ {plan.amount} por mês
                </span>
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

            <div className="mt-4">
              <label
                htmlFor={customAmountId}
                className="block text-xs font-bold text-brand-blue"
              >
                Valor mensal (R$)
              </label>
              <div className="mt-1.5 flex items-center rounded-2xl border border-brand-blue/25 bg-white px-4 py-2.5 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/25">
                <span className="mr-2 text-sm font-bold text-brand-muted" aria-hidden="true">
                  R$
                </span>
                <input
                  id={customAmountId}
                  name="customAmount"
                  type="number"
                  inputMode="numeric"
                  min={10}
                  step={5}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-transparent font-display text-2xl font-black text-brand-blue focus:outline-none"
                />
              </div>
            </div>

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
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={modalTitleId}
        className="modern-dialog m-auto w-[min(calc(100dvw-2rem),32rem)] rounded-3xl border-0 bg-white p-6 text-brand-ink shadow-warm-lg sm:p-8"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selectedPlan && (
          <div className="relative">
            <button
              type="button"
              autoFocus
              onClick={closeModal}
              aria-label="Fechar janela"
              className="absolute -right-2 -top-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-brand-muted hover:bg-brand-cream hover:text-brand-blue"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="section-badge">Programa Amigo da Criança</span>
            <h2
              id={modalTitleId}
              className="mt-3 pr-10 font-display text-2xl font-extrabold text-brand-blue"
            >
              {selectedPlan.name} — {selectedPlan.amountLabel}
            </h2>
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
                <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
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
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-blue/25 bg-white px-4 py-2 text-xs font-bold text-brand-blue hover:bg-brand-blue-soft"
                  >
                    {copyState === "copied" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand-green-dark" aria-hidden="true" />
                        Chave PIX copiada!
                      </>
                    ) : copyState === "error" ? (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 text-brand-coral-dark" aria-hidden="true" />
                        Falha ao copiar — selecione o CNPJ acima
                      </>
                    ) : (
                      "Copiar chave CNPJ para PIX recorrente"
                    )}
                  </button>
                  <span role="status" className="visually-hidden">
                    {copyAnnouncement}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
