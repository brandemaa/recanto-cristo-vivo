import type { Metadata, Viewport } from "next";
import { Nunito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/siteConfig";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_ROBOTS,
  DEFAULT_SOCIAL_TITLE,
} from "@/lib/seo";
import { SITE_URL, toAssetUrl, toCanonicalUrl } from "@/lib/site";
import { buildGlobalGraphJsonLd } from "@/lib/structuredData";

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

const defaultDescription =
  "Organização da Sociedade Civil que atua desde 1985 cuidando de mais de 140 crianças por dia em Valparaíso de Goiás com alimentação, educação, esportes e valores cristãos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_SOCIAL_TITLE,
    template: "%s | Recanto Cristo Vivo",
  },
  description: defaultDescription,
  keywords: [
    "Recanto Cristo Vivo",
    "ONG Valparaíso de Goiás",
    "doação para crianças",
    "Amigo da Criança",
    "projeto social Goiás",
    "voluntariado Valparaíso",
    "transparência OSC",
  ],
  authors: [{ name: siteConfig.name, url: toCanonicalUrl("/") }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: DEFAULT_ROBOTS,
  alternates: {
    canonical: toCanonicalUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/"),
    siteName: siteConfig.name,
    title: "Recanto Cristo Vivo | Dignidade e Amor desde 1985",
    description:
      "Mais de 140 crianças atendidas por dia e +10.000 refeições mensais em Valparaíso de Goiás. Seja um Amigo da Criança ou faça sua doação.",
    images: [
      {
        url: toAssetUrl(DEFAULT_OG_IMAGE.url),
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recanto Cristo Vivo | Dignidade e Amor desde 1985",
    description:
      "Mais de 140 crianças atendidas por dia e +10.000 refeições mensais em Valparaíso de Goiás. Seja um Amigo da Criança ou faça sua doação.",
    images: [
      {
        url: toAssetUrl(DEFAULT_OG_IMAGE.url),
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        <JsonLd data={buildGlobalGraphJsonLd()} />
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
