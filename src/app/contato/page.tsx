import type { Metadata } from "next";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { ContactAndVolunteerForm } from "@/components/ContactAndVolunteerForm";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = createPageMetadata({
  title: "Contato e Visitas",
  path: "/contato",
  description:
    "Entre em contato ou agende uma visita ao Recanto Cristo Vivo na Rua Amazonas, Qd. 02, Lt. 03, Chácaras Anhanguera C, Valparaíso de Goiás - GO.",
  keywords: [
    "contato Recanto Cristo Vivo",
    "endereço Valparaíso de Goiás",
    "telefone Recanto Cristo Vivo",
    "agendar visita ONG",
  ],
  image: {
    url: "/images/fotos/espaco-patio.jpg",
    width: 1600,
    height: 1200,
    alt: "Sede do Recanto Cristo Vivo nas Chácaras Anhanguera C em Valparaíso de Goiás",
  },
});

export default function ContatoPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Contato e Visitas", path: "/contato" },
        ])}
      />
      <section className="border-b border-brand-blue/10 bg-white py-14 sm:py-20">
        <div className="container-page max-w-4xl text-center space-y-4">
          <span className="section-badge">Venha nos Conhecer</span>
          <h1 className="font-display text-4xl font-black text-brand-blue sm:text-5xl">
            Fale com o Recanto Cristo Vivo
          </h1>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Nossas portas estão abertas em Valparaíso de Goiás para receber visitas,
            doações de alimentos e roupas, novos voluntários e empresas parceiras.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page space-y-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-warm space-y-5">
                <h2 className="font-display text-2xl font-black text-brand-blue">
                  Canais Diretos
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-coral-soft text-brand-coral-dark">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-blue">Endereço</p>
                      <p className="text-brand-muted">{siteConfig.address.full}</p>
                      <a
                        href={siteConfig.address.mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-bold text-brand-coral-dark underline"
                      >
                        Abrir rota no Google Maps
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-brand-blue">Telefones & WhatsApp</p>
                      {siteConfig.contact.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="block text-brand-muted hover:text-brand-coral-dark"
                        >
                          <strong className="text-brand-ink">{phone.display}</strong>{" "}
                          <span className="text-xs">({phone.label})</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-dark">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-blue">
                        Horário de Atendimento & Visitas
                      </p>
                      <p className="text-brand-muted">
                        {siteConfig.contact.visitingHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-brand-blue">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-blue">E-mail</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-brand-muted hover:text-brand-coral-dark break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-coral-soft text-brand-coral-dark">
                      <Instagram className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-blue">Instagram Oficial</p>
                      <a
                        href={siteConfig.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-coral-dark hover:underline"
                      >
                        {siteConfig.contact.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    "Olá! Gostaria de falar com a equipe do Recanto Cristo Vivo / agendar uma visita."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                  Chamar no WhatsApp agora
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactAndVolunteerForm defaultMode="contato" />
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-brand-blue/15 bg-white shadow-warm-lg">
            <iframe
              title="Mapa de localização do Recanto Cristo Vivo em Valparaíso de Goiás"
              src={siteConfig.address.mapsEmbedUrl}
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
