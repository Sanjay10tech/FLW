export const COOKIE_CONSENT_KEY = "qub-ai-cookie-consent-v1";
export const OPEN_COOKIE_PREFERENCES_EVENT = "qub-ai:open-cookie-preferences";

export type CookieConsentChoice = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  savedAt: number;
};

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
  }
}

export function readCookieConsent(): CookieConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const choice = value as Partial<CookieConsentChoice>;
    if (choice.necessary !== true || typeof choice.analytics !== "boolean" || typeof choice.marketing !== "boolean" || typeof choice.functional !== "boolean") return null;
    return { necessary: true, analytics: choice.analytics, marketing: choice.marketing, functional: choice.functional, savedAt: typeof choice.savedAt === "number" ? choice.savedAt : 0 };
  } catch {
    return null;
  }
}

export function saveCookieConsent(choice: Omit<CookieConsentChoice, "savedAt">): CookieConsentChoice {
  const saved = { ...choice, necessary: true as const, savedAt: Date.now() };
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(saved));
  } catch {
    // Keep the current choice for this session if storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent("qub-ai:cookie-consent-changed", { detail: saved }));
  return saved;
}
