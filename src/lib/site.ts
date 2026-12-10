import { siteConfig } from "@/data/siteConfig";

export const DEFAULT_SITE_URL = siteConfig.contact.domain;

export function resolveSiteUrl(rawUrl?: string): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return DEFAULT_SITE_URL.replace(/\/+$/, "");
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
    }
  } catch {
    // Fallback para o domínio institucional padrão em caso de valor inválido.
  }

  return DEFAULT_SITE_URL.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export function toCanonicalUrl(routePath = "/"): string {
  const cleaned = routePath.trim().replace(/^\/+|\/+$/g, "");
  return cleaned ? `${SITE_URL}/${cleaned}/` : `${SITE_URL}/`;
}

export function toAssetUrl(assetPath: string): string {
  const cleaned = assetPath.trim().replace(/^\/+/, "");
  return cleaned ? `${SITE_URL}/${cleaned}` : SITE_URL;
}
