import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { IS_TEST_DEPLOYMENT, toAssetUrl, toCanonicalUrl } from "@/lib/site";

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const DEFAULT_SOCIAL_TITLE =
  "Recanto Cristo Vivo | Dignidade e Amor em Valparaíso de Goiás";

export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/images/fotos/espaco-patio.jpg",
  width: 1600,
  height: 1200,
  alt: "Pátio amplo de convivência e atividades do Recanto Cristo Vivo em Valparaíso de Goiás",
};

export const DEFAULT_ROBOTS: Metadata["robots"] = IS_TEST_DEPLOYMENT
  ? {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    }
  : {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    };

export interface PageMetadataOptions {
  title?: string;
  absoluteTitle?: string;
  socialTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: SeoImage;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  authors?: string[];
  noIndex?: boolean;
}

export function createPageMetadata(options: PageMetadataOptions): Metadata {
  const canonicalUrl = toCanonicalUrl(options.path);
  const resolvedImage = options.image ?? DEFAULT_OG_IMAGE;
  const absoluteImageUrl = toAssetUrl(resolvedImage.url);

  const resolvedSocialTitle =
    options.socialTitle ??
    options.absoluteTitle ??
    (options.title ? `${options.title} | ${siteConfig.name}` : DEFAULT_SOCIAL_TITLE);

  const ogType = options.type ?? "website";
  const openGraphBase = {
    title: resolvedSocialTitle,
    description: options.description,
    url: canonicalUrl,
    siteName: siteConfig.name,
    locale: "pt_BR",
    images: [
      {
        url: absoluteImageUrl,
        width: resolvedImage.width,
        height: resolvedImage.height,
        alt: resolvedImage.alt,
      },
    ],
  };

  const openGraph: Metadata["openGraph"] =
    ogType === "article"
      ? {
          ...openGraphBase,
          type: "article",
          publishedTime: options.publishedTime,
          modifiedTime: options.modifiedTime ?? options.publishedTime,
          section: options.section,
          authors: options.authors,
        }
      : {
          ...openGraphBase,
          type: "website",
        };

  return {
    ...(options.absoluteTitle
      ? { title: { absolute: options.absoluteTitle } }
      : options.title
        ? { title: options.title }
        : {}),
    description: options.description,
    ...(options.keywords ? { keywords: options.keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: options.noIndex ? { index: false, follow: false } : DEFAULT_ROBOTS,
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: resolvedSocialTitle,
      description: options.description,
      images: [
        {
          url: absoluteImageUrl,
          alt: resolvedImage.alt,
        },
      ],
    },
  };
}
