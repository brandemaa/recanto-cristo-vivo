import type { Metadata, Viewport } from "next";
import { Nunito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/data/siteConfig";

const fontDisplay = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFBEE",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.contact.domain),
  title: {
    default: "Recanto Cristo Vivo | Dignidade e Amor em Valparaíso de Goiás",
    template: "%s | Recanto Cristo Vivo",
  },
  description:
    "Organização da Sociedade Civil que atua desde 1985 cuidando de mais de 140 crianças por dia em Valparaíso de Goiás com alimentação, educação, esportes e valores cristãos.",
  keywords: [
    "Recanto Cristo Vivo",
    "ONG Valparaíso de Goiás",
    "doação para crianças",
    "Amigo da Criança",
    "projeto social Goiás",
    "voluntariado Valparaíso",
    "transparência OSC",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.contact.domain,
    siteName: siteConfig.name,
    title: "Recanto Cristo Vivo | Dignidade e Amor desde 1985",
    description:
      "Mais de 140 crianças atendidas por dia e +10.000 refeições mensais em Valparaíso de Goiás. Seja um Amigo da Criança ou faça sua doação.",
    images: [
      {
        url: "/images/fotos/hero-criancas.jpg",
        width: 1200,
        height: 900,
        alt: "Crianças do Recanto Cristo Vivo em Valparaíso de Goiás",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.name,
    url: siteConfig.contact.domain,
    foundingDate: "1985",
    taxID: siteConfig.cnpj,
    description:
      "Espaço socioassistencial sem fins lucrativos que atende crianças, adolescentes e famílias em situação de vulnerabilidade em Valparaíso de Goiás.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Amazonas, Qd. 02, Lt. 03, Chácara Anhanguera C",
      addressLocality: "Valparaíso de Goiás",
      addressRegion: "GO",
      addressCountry: "BR",
    },
    telephone: "+55-62-99984-4541",
    sameAs: [siteConfig.contact.instagramUrl],
  };

  return (
    <html
      lang="pt-BR"
      className={`${fontDisplay.variable} ${fontSans.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans text-brand-ink">
        <a
          href="#conteudo-principal"
          className="visually-hidden skip-link"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="conteudo-principal" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
