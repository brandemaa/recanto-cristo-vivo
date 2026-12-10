import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-blue text-brand-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-coral/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo-horizontal-negativa.png"
                alt="Recanto Cristo Vivo"
                width={190}
                height={70}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-brand-cream/85">
              Organização da Sociedade Civil (OSC) sem fins lucrativos que atua desde{" "}
              <strong className="text-white">{siteConfig.foundedYear}</strong> em
              Valparaíso de Goiás, levando dignidade, alimento, educação e amor a mais de
              140 crianças todos os dias.
            </p>
            <figure className="rounded-2xl border border-white/15 bg-white/5 p-4 text-xs italic leading-relaxed text-brand-cream/90">
              <blockquote>&ldquo;{siteConfig.verses.matthew.text}&rdquo;</blockquote>
              <figcaption className="mt-1.5 font-semibold not-italic text-brand-coral-light">
                — <cite className="not-italic">{siteConfig.verses.matthew.reference}</cite>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-base font-extrabold text-white">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm text-brand-cream/85">
              <li>
                <Link href="/" className="hover:text-brand-coral-light transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-brand-coral-light transition-colors">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/projetos" className="hover:text-brand-coral-light transition-colors">
                  Projetos e Oficinas
                </Link>
              </li>
              <li>
                <Link href="/noticias" className="hover:text-brand-coral-light transition-colors">
                  Notícias e Eventos
                </Link>
              </li>
              <li>
                <Link
                  href="/transparencia"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Transparência
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-brand-coral-light transition-colors">
                  Contato e Visitas
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-base font-extrabold text-white">
              Como Ajudar
            </h2>
            <ul className="space-y-2.5 text-sm text-brand-cream/85">
              <li>
                <Link
                  href="/como-ajudar#amigo-da-crianca"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Programa Amigo da Criança
                </Link>
              </li>
              <li>
                <Link
                  href="/como-ajudar#pix"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Doação via PIX (CNPJ)
                </Link>
              </li>
              <li>
                <Link
                  href="/como-ajudar#itens"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Alimentos, Roupas e Materiais
                </Link>
              </li>
              <li>
                <Link
                  href="/como-ajudar#imposto-de-renda"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Destinar Imposto de Renda
                </Link>
              </li>
              <li>
                <Link
                  href="/como-ajudar#voluntariado-empresas"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  Voluntariado e Empresas
                </Link>
              </li>
            </ul>

            <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-brand-coral-light" aria-hidden="true" />
                Dados Oficiais & Chave PIX
              </div>
              <p className="mt-1 text-brand-cream/90">
                CNPJ:{" "}
                <strong className="font-mono text-white">
                  {siteConfig.cnpj}
                </strong>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-base font-extrabold text-white">
              Atendimento e Sede
            </h2>
            <ul className="space-y-3 text-sm text-brand-cream/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-light" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral-light" aria-hidden="true" />
                <div className="space-y-1">
                  <a
                    href={buildWhatsAppUrl(
                      "Olá! Gostaria de saber mais sobre o Recanto Cristo Vivo."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-semibold text-white hover:text-brand-coral-light"
                  >
                    {siteConfig.contact.whatsappDisplay} (WhatsApp)
                  </a>
                  <span className="block text-xs text-brand-cream/80">
                    (61) 3771-5888 • (62) 98591-5442
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-coral-light" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand-coral-light transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-brand-coral-light" aria-hidden="true" />
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-coral-light transition-colors"
                >
                  {siteConfig.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-brand-cream/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} — Organização da Sociedade
            Civil (CNPJ {siteConfig.cnpj}). Todos os direitos reservados.
          </p>
          <p>Valparaíso de Goiás - GO • Dignidade, Amor e Compromisso</p>
        </div>
      </div>
    </footer>
  );
}
