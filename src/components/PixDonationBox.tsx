"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { AlertCircle, Check, Copy, QrCode, ShieldCheck } from "lucide-react";
import { buildStaticPixPayload } from "@/lib/pix";
import { copyTextToClipboard, dedupeLiveMessage } from "@/lib/clipboard";
import { siteConfig } from "@/data/siteConfig";

const QUICK_AMOUNTS = [
  { label: "Livre", value: undefined },
  { label: "R$ 30", value: 30 },
  { label: "R$ 60", value: 60 },
  { label: "R$ 100", value: 100 },
  { label: "R$ 200", value: 200 },
];

export function PixDonationBox() {
  const amountsHeadingId = useId();
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef("");

  const [selectedAmount, setSelectedAmount] = useState<number | undefined>(undefined);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copyStatus, setCopyStatus] = useState<{
    target: "key" | "code";
    ok: boolean;
  } | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const pixPayload = useMemo(
    () =>
      buildStaticPixPayload({
        pixKey: siteConfig.pix.keyRaw,
        merchantName: siteConfig.pix.beneficiary,
        merchantCity: siteConfig.pix.city,
        txId: selectedAmount ? `RECANTO${selectedAmount}` : "RECANTOCRISTOVIVO",
        amount: selectedAmount,
      }),
    [selectedAmount]
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(pixPayload, {
      margin: 1,
      width: 220,
      color: {
        dark: "#1F458C",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pixPayload]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (text: string, target: "key" | "code") => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);

    const ok = await copyTextToClipboard(text);
    setCopyStatus({ target, ok });

    const label = target === "key" ? "Chave PIX CNPJ" : "Código PIX Copia e Cola";
    const msg = ok
      ? `${label} copiada para a área de transferência.`
      : `Falha ao copiar ${label}.`;
    setLiveAnnouncement(dedupeLiveMessage(msg, lastAnnouncementRef));

    copyTimerRef.current = setTimeout(() => {
      setCopyStatus(null);
      setLiveAnnouncement("");
    }, 2600);
  };

  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-blue/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-brand-blue">
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            Doação via PIX Oficial
          </span>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-brand-blue">
            Chave CNPJ: {siteConfig.pix.keyDisplay}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-brand-green-soft px-3 py-2 text-xs font-bold text-brand-green-dark">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          Favorecido: {siteConfig.pix.beneficiary}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="flex h-[220px] w-[220px] items-center justify-center rounded-2xl border-2 border-dashed border-brand-blue/25 bg-white p-3 shadow-inner">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt={`QR Code PIX para doação ${
                  selectedAmount ? `de R$ ${selectedAmount},00` : "de valor livre"
                } ao ${siteConfig.pix.beneficiary}`}
                width={210}
                height={210}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-xs text-brand-muted">Gerando QR Code...</span>
            )}
          </div>
          <p className="mt-3 text-center text-xs font-medium text-brand-muted">
            Aponte a câmera do app do seu banco para o QR Code{" "}
            {selectedAmount ? `(R$ ${selectedAmount},00)` : "(valor livre)"}.
          </p>
        </div>

        <div className="md:col-span-7 space-y-5">
          <div>
            <p
              id={amountsHeadingId}
              className="text-xs font-bold uppercase tracking-wider text-brand-muted"
            >
              Escolha um valor para o QR Code (opcional)
            </p>
            <div
              role="group"
              aria-labelledby={amountsHeadingId}
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {QUICK_AMOUNTS.map((item) => {
                const active = selectedAmount === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedAmount(item.value)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? "bg-brand-coral-cta text-white shadow-sm"
                        : "border border-brand-blue/20 bg-brand-cream text-brand-blue hover:border-brand-coral-cta"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-brand-blue/10 bg-brand-cream p-4">
              <p className="text-xs font-bold text-brand-muted">
                Opção 1 — Copiar Chave PIX (CNPJ)
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <code className="font-mono text-base font-bold text-brand-blue">
                  {siteConfig.pix.keyDisplay}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(siteConfig.pix.keyRaw, "key")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-blue-dark"
                >
                  {copyStatus?.target === "key" && copyStatus.ok ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Chave copiada!
                    </>
                  ) : copyStatus?.target === "key" && !copyStatus.ok ? (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Falha ao copiar
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar chave CNPJ
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-blue/10 bg-brand-cream p-4">
              <p className="text-xs font-bold text-brand-muted">
                Opção 2 — PIX Copia e Cola (BR Code)
              </p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <code className="truncate font-mono text-xs text-brand-ink/75 max-w-[260px]">
                  {pixPayload}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(pixPayload, "code")}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-brand-coral-cta px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-coral-cta-hover"
                >
                  {copyStatus?.target === "code" && copyStatus.ok ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Código copiado!
                    </>
                  ) : copyStatus?.target === "code" && !copyStatus.ok ? (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Falha ao copiar
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar PIX Copia e Cola
                    </>
                  )}
                </button>
              </div>
            </div>
            <span role="status" className="visually-hidden">
              {liveAnnouncement}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
