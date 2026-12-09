"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, QrCode, ShieldCheck } from "lucide-react";
import { buildStaticPixPayload } from "@/lib/pix";
import { siteConfig } from "@/data/siteConfig";

const QUICK_AMOUNTS = [
  { label: "Livre", value: undefined },
  { label: "R$ 30", value: 30 },
  { label: "R$ 60", value: 60 },
  { label: "R$ 100", value: 100 },
  { label: "R$ 200", value: 200 },
];

export function PixDonationBox() {
  const [selectedAmount, setSelectedAmount] = useState<number | undefined>(undefined);
  const [qrSvg, setQrSvg] = useState<string>("");
  const [copiedType, setCopiedType] = useState<"key" | "code" | null>(null);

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
    QRCode.toString(pixPayload, {
      type: "svg",
      margin: 1,
      width: 210,
      color: {
        dark: "#1F458C",
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pixPayload]);

  const handleCopy = async (text: string, type: "key" | "code") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2600);
    } catch {
      setCopiedType(null);
    }
  };

  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-blue/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-brand-blue">
            <QrCode className="h-3.5 w-3.5" />
            Doação via PIX Oficial
          </span>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-brand-blue">
            Chave CNPJ: {siteConfig.pix.keyDisplay}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-brand-green-soft px-3 py-2 text-xs font-bold text-brand-green">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Favorecido: {siteConfig.pix.beneficiary}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="flex h-[220px] w-[220px] items-center justify-center rounded-2xl border-2 border-dashed border-brand-blue/25 bg-white p-3 shadow-inner">
            {qrSvg ? (
              <div
                className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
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
            <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Escolha um valor para o QR Code (opcional)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((item) => {
                const active = selectedAmount === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedAmount(item.value)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? "bg-brand-coral text-white shadow-sm"
                        : "border border-brand-blue/15 bg-brand-cream text-brand-blue hover:border-brand-coral"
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-blue-dark"
                >
                  {copiedType === "key" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Chave copiada!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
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
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-coral px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-coral-dark"
                >
                  {copiedType === "code" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Código copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar PIX Copia e Cola
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
