import { siteConfig } from "@/data/siteConfig";

export const DEFAULT_SITE_URL = siteConfig.contact.domain;
export const VERCEL_PREVIEW_FALLBACK = "https://recanto-cristo-vivo.vercel.app";

export function resolveSiteUrl(rawUrl?: string): string {
  const candidate =
    rawUrl?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : undefined) ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL.trim()}`
      : undefined) ||
    (process.env.VERCEL === "1" ? VERCEL_PREVIEW_FALLBACK : undefined);

  if (!candidate) {
    return DEFAULT_SITE_URL.replace(/\/+$/, "");
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    }
  } catch {
    // Fallback para o domínio institucional padrão em caso de valor inválido.
  }

  return DEFAULT_SITE_URL.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const IS_TEST_DEPLOYMENT =
  SITE_URL.toLowerCase().includes(".vercel.app") ||
  SITE_URL.toLowerCase().includes("localhost") ||
  (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production");

export function toCanonicalUrl(routePath = "/"): string {
  const cleaned = routePath.trim().replace(/^\/+|\/+$/g, "");
  return cleaned ? `${SITE_URL}/${cleaned}/` : `${SITE_URL}/`;
}

export function toAssetUrl(assetPath: string): string {
  const cleaned = assetPath.trim().replace(/^\/+/, "");
  return cleaned ? `${SITE_URL}/${cleaned}` : SITE_URL;
}
