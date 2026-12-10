function legacyCopy(text: string): boolean {
  if (typeof document === "undefined" || !document.body) return false;
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API is unavailable or denied.
  }
  return legacyCopy(text);
}

export function dedupeLiveMessage(
  message: string,
  lastRef: { current: string }
): string {
  const next = message === lastRef.current ? `${message}\u00A0` : message;
  lastRef.current = next;
  return next;
}
