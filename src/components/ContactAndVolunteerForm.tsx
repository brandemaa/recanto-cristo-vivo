"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteConfig";
import { dedupeLiveMessage } from "@/lib/clipboard";

type FormMode = "contato" | "voluntariado" | "empresa";

interface ContactAndVolunteerFormProps {
  defaultMode?: FormMode;
  allowModeSwitch?: boolean;
}

const MODE_LABELS: Record<FormMode, string> = {
  contato: "Formulário de contato",
  voluntariado: "Formulário de inscrição de voluntariado",
  empresa: "Formulário de parceria empresarial",
};

const FIELD_ERROR_MESSAGES: Record<string, string> = {
  name: "Informe seu nome completo (pelo menos 2 caracteres).",
  phone: "Informe um número de telefone ou WhatsApp válido.",
  email: "Informe um e-mail no formato voce@exemplo.com.",
  companyName: "Informe o nome da empresa ou organização.",
  message: "Escreva uma mensagem com pelo menos 5 caracteres.",
};

function isValidatableField(
  el: EventTarget | null
): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement {
  return (
    el instanceof HTMLElement &&
    el.matches("input, select, textarea") &&
    Boolean(el.dataset.error)
  );
}

export function ContactAndVolunteerForm({
  defaultMode = "contato",
  allowModeSwitch = false,
}: ContactAndVolunteerFormProps) {
  const baseId = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const announcedFieldRef = useRef<HTMLElement | null>(null);
  const lastAnnouncementRef = useRef("");
  const announcedSetRef = useRef(new WeakSet<Element>());
  const dirtyMapRef = useRef(
    new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>()
  );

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
  const [website, setWebsite] = useState("");

  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});
  const [fallbackInvalidFields, setFallbackInvalidFields] = useState<
    Record<string, boolean>
  >({});
  const [fieldErrorAnnouncement, setFieldErrorAnnouncement] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof window !== "undefined" &&
      Boolean(window.CSS?.supports?.("selector(:user-invalid)"));

    const announceFieldError = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    ) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorText = FIELD_ERROR_MESSAGES[el.name] || "Campo inválido.";
      const labelEl = el.labels?.[0];
      const rawLabel = labelEl
        ? labelEl.textContent?.replace("*", "").replace(/\s+/g, " ").trim()
        : "";
      const prefix = rawLabel ? `${rawLabel}: ` : "";
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
      setFieldErrorAnnouncement("");
      announcedFieldRef.current = el;
      announceTimerRef.current = setTimeout(() => {
        setFieldErrorAnnouncement(
          dedupeLiveMessage(`${prefix}${errorText}`, lastAnnouncementRef)
        );
      }, 500);
    };

    const syncField = (
      el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
      announce = false
    ) => {
      const fieldName = el.name;
      if (!fieldName) return;

      let invalid = false;
      if (supportsUserInvalid) {
        invalid = el.matches(":user-invalid");
      } else {
        const state = dirtyMapRef.current.get(el);
        invalid = Boolean(state?.hasBlurred && !el.validity.valid);
        setFallbackInvalidFields((prev) =>
          prev[fieldName] === invalid ? prev : { ...prev, [fieldName]: invalid }
        );
      }

      setInvalidFields((prev) =>
        prev[fieldName] === invalid ? prev : { ...prev, [fieldName]: invalid }
      );

      if (invalid) {
        if (announce && !announcedSetRef.current.has(el)) {
          announceFieldError(el);
          announcedSetRef.current.add(el);
        }
      } else {
        announcedSetRef.current.delete(el);
        if (announcedFieldRef.current === el) {
          if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
          setFieldErrorAnnouncement("");
        }
      }
    };

    const handleBlur = (event: FocusEvent) => {
      if (!isValidatableField(event.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyMapRef.current.get(event.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyMapRef.current.set(event.target, state);
      }
      syncField(event.target, true);
    };

    const handleChange = (event: Event) => {
      if (!isValidatableField(event.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyMapRef.current.get(event.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyMapRef.current.set(event.target, state);
      }
      syncField(event.target, true);
    };

    const handleInput = (event: Event) => {
      if (!isValidatableField(event.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyMapRef.current.get(event.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyMapRef.current.set(event.target, state);
      }
      if (event.target.getAttribute("aria-invalid") === "true") {
        syncField(event.target, false);
      }
    };

    const handleInvalid = (event: Event) => {
      if (!isValidatableField(event.target)) return;
      if (!supportsUserInvalid) {
        dirtyMapRef.current.set(event.target, {
          hasInteracted: true,
          hasBlurred: true,
        });
      }
      announcedSetRef.current.add(event.target);
      syncField(event.target, false);
    };

    const handleReset = () => {
      setInvalidFields({});
      setFallbackInvalidFields({});
      setFieldErrorAnnouncement("");
    };

    form.addEventListener("blur", handleBlur, true);
    form.addEventListener("change", handleChange, true);
    form.addEventListener("input", handleInput);
    form.addEventListener("invalid", handleInvalid, true);
    form.addEventListener("reset", handleReset, true);

    return () => {
      form.removeEventListener("blur", handleBlur, true);
      form.removeEventListener("change", handleChange, true);
      form.removeEventListener("input", handleInput);
      form.removeEventListener("invalid", handleInvalid, true);
      form.removeEventListener("reset", handleReset, true);
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, [mode]);

  const switchMode = (nextMode: FormMode) => {
    setMode(nextMode);
    setStatus("idle");
    setFeedback("");
    setInvalidFields({});
    setFallbackInvalidFields({});
    setFieldErrorAnnouncement("");
  };

  const buildWhatsAppSummary = () => {
    if (mode === "voluntariado") {
      return `Olá! Quero ser voluntário(a) no Recanto Cristo Vivo.\nNome: ${name || "-"}\nTelefone: ${phone || "-"}\nÁrea: ${area}\nDisponibilidade: ${availability}\nMensagem: ${message || "-"}`;
    }
    if (mode === "empresa") {
      return `Olá! Represento a empresa ${companyName || "-"} e gostaria de ser parceiro do Recanto Cristo Vivo.\nContato: ${name || "-"} (${phone || "-"})\nModelo: ${partnershipModel}\nMensagem: ${message || "-"}`;
    }
    return `Olá! Mensagem enviada pelo site do Recanto Cristo Vivo.\nNome: ${name || "-"}\nTelefone: ${phone || "-"}\nAssunto: ${subject || "-"}\nMensagem: ${message || "-"}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const endpoint =
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact.php";
      const res = await fetch(endpoint, {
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
          website,
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setStatus("error");
        setFeedback(
          "O envio automático por e-mail está disponível no servidor publicado. Utilize o botão de WhatsApp abaixo para falar direto com nossa equipe."
        );
        return;
      }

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

  const nameId = `${baseId}-name`;
  const nameErrId = `${baseId}-name-error`;
  const phoneId = `${baseId}-phone`;
  const phoneErrId = `${baseId}-phone-error`;
  const emailId = `${baseId}-email`;
  const emailErrId = `${baseId}-email-error`;
  const subjectId = `${baseId}-subject`;
  const areaId = `${baseId}-area`;
  const companyId = `${baseId}-company`;
  const companyErrId = `${baseId}-company-error`;
  const availabilityId = `${baseId}-availability`;
  const partnershipId = `${baseId}-partnership`;
  const messageId = `${baseId}-message`;
  const messageErrId = `${baseId}-message-error`;
  const websiteId = `${baseId}-website`;

  return (
    <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm-lg sm:p-8">
      {allowModeSwitch && (
        <div
          role="group"
          aria-label="Tipo de participação"
          className="mb-6 flex flex-wrap gap-2 border-b border-brand-blue/10 pb-5"
        >
          <button
            type="button"
            aria-pressed={mode === "voluntariado"}
            onClick={() => switchMode("voluntariado")}
            className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              mode === "voluntariado"
                ? "bg-brand-coral-cta text-white shadow-sm"
                : "border border-brand-blue/15 bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
            }`}
          >
            Quero ser Voluntário(a)
          </button>
          <button
            type="button"
            aria-pressed={mode === "empresa"}
            onClick={() => switchMode("empresa")}
            className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              mode === "empresa"
                ? "bg-brand-blue text-white shadow-sm"
                : "border border-brand-blue/15 bg-brand-cream text-brand-blue hover:bg-brand-blue-soft"
            }`}
          >
            Empresa Parceira / Patrocínio
          </button>
        </div>
      )}

      <form
        ref={formRef}
        aria-label={MODE_LABELS[mode]}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div aria-hidden="true" className="visually-hidden">
          <label htmlFor={websiteId}>Deixe este campo em branco</label>
          <input
            id={websiteId}
            name="website"
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="block text-xs font-bold text-brand-blue"
            >
              Seu nome completo <span aria-hidden="true" className="text-brand-coral-dark">*</span>
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              enterKeyHint="next"
              aria-invalid={invalidFields.name ? "true" : "false"}
              aria-describedby={invalidFields.name ? nameErrId : undefined}
              data-error={nameErrId}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Maria Oliveira"
              className={`modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white ${
                fallbackInvalidFields.name ? "user-invalid-fallback" : ""
              }`}
            />
            <p
              id={nameErrId}
              className="field-error mt-1.5 items-center gap-1.5 text-xs font-semibold text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{FIELD_ERROR_MESSAGES.name}</span>
            </p>
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="block text-xs font-bold text-brand-blue"
            >
              WhatsApp / Telefone <span aria-hidden="true" className="text-brand-coral-dark">*</span>
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              required
              minLength={8}
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              aria-invalid={invalidFields.phone ? "true" : "false"}
              aria-describedby={invalidFields.phone ? phoneErrId : undefined}
              data-error={phoneErrId}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(62) 99999-0000"
              className={`modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white ${
                fallbackInvalidFields.phone ? "user-invalid-fallback" : ""
              }`}
            />
            <p
              id={phoneErrId}
              className="field-error mt-1.5 items-center gap-1.5 text-xs font-semibold text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{FIELD_ERROR_MESSAGES.phone}</span>
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={emailId}
              className="block text-xs font-bold text-brand-blue"
            >
              E-mail
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              aria-invalid={invalidFields.email ? "true" : "false"}
              aria-describedby={invalidFields.email ? emailErrId : undefined}
              data-error={emailErrId}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              className={`modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white ${
                fallbackInvalidFields.email ? "user-invalid-fallback" : ""
              }`}
            />
            <p
              id={emailErrId}
              className="field-error mt-1.5 items-center gap-1.5 text-xs font-semibold text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{FIELD_ERROR_MESSAGES.email}</span>
            </p>
          </div>

          {mode === "contato" && (
            <div>
              <label
                htmlFor={subjectId}
                className="block text-xs font-bold text-brand-blue"
              >
                Assunto
              </label>
              <input
                id={subjectId}
                name="subject"
                type="text"
                enterKeyHint="next"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Ex.: Agendar visita, doações, dúvidas"
                className="modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white"
              />
            </div>
          )}

          {mode === "voluntariado" && (
            <div>
              <label
                htmlFor={areaId}
                className="block text-xs font-bold text-brand-blue"
              >
                Área onde deseja ajudar
              </label>
              <select
                id={areaId}
                name="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white"
              >
                <option>Reforço escolar / Pedagogia</option>
                <option>Esportes (Futebol, Karatê, Jiu-Jitsu, Capoeira)</option>
                <option>Saúde / Odontologia / Psicologia / Assistência Social</option>
                <option>Cozinha e preparo de refeições</option>
                <option>Oficinas culturais, música ou recreação</option>
                <option>Eventos do Recanto da Comunidade e logística</option>
              </select>
            </div>
          )}

          {mode === "empresa" && (
            <div>
              <label
                htmlFor={companyId}
                className="block text-xs font-bold text-brand-blue"
              >
                Nome da empresa ou organização{" "}
                <span aria-hidden="true" className="text-brand-coral-dark">*</span>
              </label>
              <input
                id={companyId}
                name="companyName"
                type="text"
                required
                minLength={2}
                autoComplete="organization"
                enterKeyHint="next"
                aria-invalid={invalidFields.companyName ? "true" : "false"}
                aria-describedby={invalidFields.companyName ? companyErrId : undefined}
                data-error={companyErrId}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ex.: Padaria Esperança Ltda."
                className={`modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white ${
                  fallbackInvalidFields.companyName ? "user-invalid-fallback" : ""
                }`}
              />
              <p
                id={companyErrId}
                className="field-error mt-1.5 items-center gap-1.5 text-xs font-semibold text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{FIELD_ERROR_MESSAGES.companyName}</span>
              </p>
            </div>
          )}
        </div>

        {mode === "voluntariado" && (
          <div>
            <label
              htmlFor={availabilityId}
              className="block text-xs font-bold text-brand-blue"
            >
              Disponibilidade aproximada
            </label>
            <select
              id={availabilityId}
              name="availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white"
            >
              <option>Durante a semana — Manhã</option>
              <option>Durante a semana — Tarde</option>
              <option>Sábados (ações comunitárias)</option>
              <option>Pontual / Palestras e campanhas</option>
            </select>
          </div>
        )}

        {mode === "empresa" && (
          <div>
            <label
              htmlFor={partnershipId}
              className="block text-xs font-bold text-brand-blue"
            >
              Como sua empresa gostaria de apoiar?
            </label>
            <select
              id={partnershipId}
              name="partnershipModel"
              value={partnershipModel}
              onChange={(e) => setPartnershipModel(e.target.value)}
              className="modern-input mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white"
            >
              <option>Mantenedor mensal / Cestas básicas</option>
              <option>Doação de alimentos, materiais ou uniformes</option>
              <option>Incentivo fiscal / Imposto de Renda (Lucro Real)</option>
              <option>Ação social corporativa e voluntariado da equipe</option>
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor={messageId}
            className="block text-xs font-bold text-brand-blue"
          >
            Mensagem <span aria-hidden="true" className="text-brand-coral-dark">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            minLength={5}
            rows={4}
            aria-invalid={invalidFields.message ? "true" : "false"}
            aria-describedby={invalidFields.message ? messageErrId : undefined}
            data-error={messageErrId}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              mode === "voluntariado"
                ? "Conte um pouco sobre sua experiência e como gostaria de contribuir com as crianças..."
                : mode === "empresa"
                ? "Conte como sua empresa deseja construir essa parceria com o Recanto..."
                : "Escreva sua dúvida, solicitação de visita ou mensagem para nossa equipe..."
            }
            className={`modern-textarea mt-1.5 w-full rounded-xl border bg-brand-cream/40 px-4 py-3 text-brand-ink transition focus:border-brand-blue focus:bg-white ${
              fallbackInvalidFields.message ? "user-invalid-fallback" : ""
            }`}
          />
          <p
            id={messageErrId}
            className="field-error mt-1.5 items-center gap-1.5 text-xs font-semibold text-red-700"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{FIELD_ERROR_MESSAGES.message}</span>
          </p>
        </div>

        <div role="status" aria-live="polite" className="visually-hidden">
          {fieldErrorAnnouncement}
        </div>

        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-2xl bg-brand-green-soft p-4 text-sm font-medium text-brand-green-dark"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p>{feedback}</p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl bg-brand-coral-soft p-4 text-sm font-medium text-brand-coral-dark"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{feedback}</p>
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
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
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
            <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
            Enviar pelo WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
