import { NextResponse } from "next/server";

interface ContactPayload {
  type?: "contato" | "voluntariado" | "empresa";
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  area?: string;
  availability?: string;
  companyName?: string;
  partnershipModel?: string;
  message?: string;
  website?: string;
}

const TYPE_LABELS: Record<string, string> = {
  contato: "Contato Geral",
  voluntariado: "Inscrição de Voluntário",
  empresa: "Parceria Empresarial",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (body.website?.trim()) {
      return NextResponse.json({
        ok: true,
        emailDispatched: false,
        message:
          "Solicitação registrada! Para atendimento imediato, finalize enviando também pelo botão de WhatsApp ao lado.",
      });
    }

    const name = body.name?.trim();
    const email = body.email?.trim();
    const phone = body.phone?.trim();
    const message = body.message?.trim();
    const formType = body.type && TYPE_LABELS[body.type] ? body.type : "contato";

    if (!name || !phone || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "Preencha pelo menos seu nome, telefone/WhatsApp e mensagem.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Informe um endereço de e-mail válido.",
        },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "contato@recantocristovivo.com.br";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Recanto Cristo Vivo <onboarding@resend.dev>";

    const lines = [
      `Tipo: ${TYPE_LABELS[formType]}`,
      `Nome: ${name}`,
      `Telefone/WhatsApp: ${phone}`,
      email ? `E-mail: ${email}` : null,
      body.companyName ? `Empresa: ${body.companyName}` : null,
      body.area ? `Área de Interesse: ${body.area}` : null,
      body.availability ? `Disponibilidade: ${body.availability}` : null,
      body.partnershipModel
        ? `Modelo de Parceria: ${body.partnershipModel}`
        : null,
      body.subject ? `Assunto: ${body.subject}` : null,
      "",
      "Mensagem:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    let emailDispatched = false;

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email || undefined,
          subject: `[Site Recanto Cristo Vivo] ${TYPE_LABELS[formType]} — ${name}`,
          text: lines,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend dispatch failed:", errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Não foi possível enviar o e-mail automático no momento. Use o botão de WhatsApp abaixo para falar direto com nossa equipe.",
          },
          { status: 502 }
        );
      }

      emailDispatched = true;
    } else {
      console.info("[Recanto Contact Submission - Email env not set]\n" + lines);
    }

    return NextResponse.json({
      ok: true,
      emailDispatched,
      message: emailDispatched
        ? "Mensagem enviada para a equipe do Recanto Cristo Vivo! Em breve entraremos em contato."
        : "Solicitação registrada! Para atendimento imediato, finalize enviando também pelo botão de WhatsApp ao lado.",
    });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { ok: false, error: "Erro ao processar a solicitação." },
      { status: 500 }
    );
  }
}
