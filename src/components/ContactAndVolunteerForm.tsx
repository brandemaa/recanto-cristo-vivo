"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";

type FormMode = "contato" | "voluntariado" | "empresa";

interface ContactAndVolunteerFormProps {
  defaultMode?: FormMode;
  allowModeSwitch?: boolean;
}

export function ContactAndVolunteerForm({
  defaultMode = "contato",
  allowModeSwitch = false,
}: ContactAndVolunteerFormProps) {
  const [mode, setMode] = useState<FormMode>(defaultMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [area, setArea] = useState("Reforço escolar / Pedagogia");
  const [availability, setAvailability] = useState("Sábados (ações comunitárias)");
  const [companyName, setCompanyName] = useState("");
  const [partnershipModel, setPartnershipModel] = useState(
    "Mantenedor mensal / Cestas básicas"
  );
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const buildWhatsAppSummary = () => {
    if (mode === "voluntariado") {
      return `Olá! Quero ser voluntário(a) no Recanto Cristo Vivo.\nNome: ${name || "-"}\nTelefone: ${phone || "-"}\nÁrea: ${area}\nDisponibilidade: ${availability}\nMensagem: ${message || "-"}`;
    }
    if (mode === "empresa") {
      return `Olá! Represento a empresa ${companyName || "-"} e gostaria de ser parceiro do Recanto Cristo Vivo.\nContato: ${name || "-"} (${phone || "-"})\nModelo: ${partnershipModel}\nMensagem: ${message || "-"}`;
    }
    return `Olá! Mensagem enviada pelo site do Recanto Cristo Vivo.\nNome: ${name || "-"}\nTelefone: ${phone || "-"}\nAssunto: ${subject || "-"}\nMensagem: ${message || "-"}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          name,
          email,
          phone,
          subject: mode === "contato" ? subject : undefined,
          area: mode === "voluntariado" ? area : undefined,
          availability: mode === "voluntariado" ? availability : undefined,
          companyName: mode === "empresa" ? companyName : undefined,
          partnershipModel: mode === "empresa" ? partnershipModel : undefined,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Não foi possível concluir o envio. Utilize o botão de WhatsApp abaixo."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message);
    } catch {
      setStatus("error");
      setFeedback(
        "Erro de conexão ao enviar. Você pode falar diretamente conosco pelo WhatsApp abaixo."
      );
    }
  };

  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-8">
      {allowModeSwitch && (
        <div className="mb-6 flex flex-wrap gap-2 border-b border-brand-blue/10 pb-5">
          <button
            type="button"
            onClick={() => {
              setMode("voluntariado");
              setStatus("idle");
            }}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              mode === "voluntariado"
                ? "bg-brand-coral text-white shadow-sm"
                : "bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
            }`}
          >
            Quero ser Voluntário(a)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("empresa");
              setStatus("idle");
            }}
            className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              mode === "empresa"
                ? "bg-brand-blue text-white shadow-sm"
                : "bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
            }`}
          >
            Empresa Parceira / Patrocínio
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-bold text-brand-blue">
              Seu nome completo *
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Maria Oliveira"
              className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-brand-blue">
              WhatsApp / Telefone *
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(62) 99999-0000"
              className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-bold text-brand-blue">E-mail</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
            />
          </label>

          {mode === "contato" && (
            <label className="block">
              <span className="text-xs font-bold text-brand-blue">Assunto</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Ex.: Agendar visita, doações, dúvidas"
                className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
              />
            </label>
          )}

          {mode === "voluntariado" && (
            <label className="block">
              <span className="text-xs font-bold text-brand-blue">
                Área onde deseja ajudar
              </span>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
              >
                <option>Reforço escolar / Pedagogia</option>
                <option>Esportes (Futebol, Karatê, Jiu-Jitsu, Capoeira)</option>
                <option>Saúde / Odontologia / Psicologia / Assistência Social</option>
                <option>Cozinha e preparo de refeições</option>
                <option>Oficinas culturais, música ou recreação</option>
                <option>Eventos do Recanto da Comunidade e logística</option>
              </select>
            </label>
          )}

          {mode === "empresa" && (
            <label className="block">
              <span className="text-xs font-bold text-brand-blue">
                Nome da empresa ou organização *
              </span>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ex.: Padaria Esperança Ltda."
                className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
              />
            </label>
          )}
        </div>

        {mode === "voluntariado" && (
          <label className="block">
            <span className="text-xs font-bold text-brand-blue">
              Disponibilidade aproximada
            </span>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
            >
              <option>Durante a semana — Manhã</option>
              <option>Durante a semana — Tarde</option>
              <option>Sábados (ações comunitárias)</option>
              <option>Pontual / Palestras e campanhas</option>
            </select>
          </label>
        )}

        {mode === "empresa" && (
          <label className="block">
            <span className="text-xs font-bold text-brand-blue">
              Como sua empresa gostaria de apoiar?
            </span>
            <select
              value={partnershipModel}
              onChange={(e) => setPartnershipModel(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
            >
              <option>Mantenedor mensal / Cestas básicas</option>
              <option>Doação de alimentos, materiais ou uniformes</option>
              <option>Incentivo fiscal / Imposto de Renda (Lucro Real)</option>
              <option>Ação social corporativa e voluntariado da equipe</option>
            </select>
          </label>
        )}

        <label className="block">
          <span className="text-xs font-bold text-brand-blue">Mensagem *</span>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              mode === "voluntariado"
                ? "Conte um pouco sobre sua experiência e como gostaria de contribuir com as crianças..."
                : mode === "empresa"
                ? "Conte como sua empresa deseja construir essa parceria com o Recanto..."
                : "Escreva sua dúvida, solicitação de visita ou mensagem para nossa equipe..."
            }
            className="mt-1.5 w-full rounded-xl border border-brand-blue/20 bg-brand-cream/40 px-4 py-3 text-sm text-brand-ink outline-none transition focus:border-brand-coral focus:bg-white"
          />
        </label>

        {status === "success" && (
          <div className="flex items-start gap-2.5 rounded-2xl bg-brand-green-soft p-4 text-sm font-medium text-brand-green">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p>{feedback}</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="rounded-2xl bg-brand-coral-soft p-4 text-sm font-medium text-brand-coral-dark">
            {feedback}
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary flex-1 justify-center disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Enviar mensagem
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(buildWhatsAppSummary())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline justify-center"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            Enviar pelo WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
