"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  COOKIE_CONSENT_KEY,
  OPEN_COOKIE_PREFERENCES_EVENT,
  readCookieConsent,
  saveCookieConsent,
  type CookieConsentChoice,
} from "@/lib/cookie-consent";

type OptionalChoices = Pick<CookieConsentChoice, "analytics" | "marketing" | "functional">;
const denied: OptionalChoices = { analytics: false, marketing: false, functional: false };

function Toggle({ id, checked, onChange }: { id: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button id={id} role="switch" type="button" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint ${checked ? "bg-mint" : "bg-white/20"}`}>
      <span className={`size-4 rounded-full bg-ink-950 transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<"banner" | "preferences" | null>(null);
  const [saved, setSaved] = useState<CookieConsentChoice | null>(null);
  const [draft, setDraft] = useState<OptionalChoices>(denied);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const consent = readCookieConsent();
    setSaved(consent);
    setDraft(consent ? { analytics: consent.analytics, marketing: consent.marketing, functional: consent.functional } : denied);
    setPanel(consent ? null : "banner");
    setReady(true);

    const reopen = () => {
      const current = readCookieConsent();
      setSaved(current);
      setDraft(current ? { analytics: current.analytics, marketing: current.marketing, functional: current.functional } : denied);
      setPanel("preferences");
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, reopen);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== COOKIE_CONSENT_KEY && event.key !== null) return;
      const current = readCookieConsent();
      setSaved(current);
      setPanel(current ? null : "banner");
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, reopen);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const commit = useCallback((choice: OptionalChoices) => {
    const next = saveCookieConsent({ necessary: true, ...choice });
    setSaved(next);
    setPanel(null);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const previousOverflow = document.documentElement.style.overflow;
    const background = Array.from(document.body.children).filter((element) => !element.contains(panelRef.current)) as HTMLElement[];
    const previousInert = background.map((element) => element.inert);
    document.documentElement.style.overflow = "hidden";
    background.forEach((element) => { element.inert = true; });
    const focusTimer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus(), 20);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [role="switch"]'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (event.key === "Escape") {
        if (saved) setPanel(null);
        else if (panel === "preferences") setPanel("banner");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      background.forEach((element, index) => { element.inert = previousInert[index]; });
    };
  }, [panel, saved]);

  if (!ready || !panel) return null;

  const closePreferences = () => setPanel(saved ? null : "banner");
  const links = <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300">
    <Link className="underline decoration-white/30 underline-offset-4 hover:text-fog" href="/privacy">Privacy Policy</Link>
    <Link className="underline decoration-white/30 underline-offset-4 hover:text-fog" href="/cookies">Cookie Policy</Link>
  </p>;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/30 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-[2px] sm:items-end sm:p-6 sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))] motion-reduce:transition-none">
      <section ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="cookie-title" className="max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1.5rem)] w-full max-w-4xl overflow-y-auto overscroll-y-contain rounded-2xl border border-white/12 bg-ink-900/95 p-5 text-fog shadow-[0_24px_100px_-20px_rgba(0,0,0,0.85)] [-webkit-overflow-scrolling:touch] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono-label text-gold-300">Your privacy choices</p>
            <h2 id="cookie-title" className="mt-2 font-mono text-xl font-medium tracking-tight sm:text-2xl">{panel === "banner" ? "Cookies on QUB AI" : "Cookie Preferences"}</h2>
          </div>
          {saved && <button type="button" onClick={closePreferences} aria-label="Close cookie preferences" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-slate-300 hover:bg-white/8 hover:text-fog"><X aria-hidden className="size-5" /></button>}
        </div>

        {panel === "banner" ? (
          <>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">We use cookies and similar technologies to improve your browsing experience, understand website usage and enhance our services. You can accept or reject non-essential cookies at any time.</p>
            {links}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
              <button type="button" onClick={() => commit({ analytics: true, marketing: true, functional: true })} className="inline-flex min-h-11 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-mint/85">Accept All</button>
              <button type="button" onClick={() => commit(denied)} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-medium text-fog transition-colors hover:bg-white/8">Deny</button>
              <button type="button" onClick={() => setPanel("preferences")} className="col-span-2 inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-medium text-fog transition-colors hover:bg-white/8 sm:col-span-1">Cookie Preferences</button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm leading-6 text-slate-300">Choose which optional cookie categories QUB AI may use. Strictly necessary cookies are always enabled.</p>
            <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
              <div className="flex min-h-16 items-center justify-between gap-4 py-3"><div><p className="font-medium">Strictly Necessary</p><p className="mt-1 text-xs text-slate-300">Required for core website functions and remembering your choice.</p></div><span className="text-xs text-mint">Always on</span></div>
              {(["analytics", "marketing", "functional"] as const).map((category) => {
                const labels = { analytics: ["Analytics", "Helps understand website usage."], marketing: ["Marketing", "Supports marketing and campaign measurement."], functional: ["Functional", "Remembers optional settings and preferences."] } as const;
                return <div key={category} className="flex min-h-16 items-center justify-between gap-4 py-3"><div><p className="font-medium">{labels[category][0]}</p><p className="mt-1 text-xs text-slate-300">{labels[category][1]}</p></div><Toggle id={`cookie-${category}`} checked={draft[category]} onChange={(checked) => setDraft((current) => ({ ...current, [category]: checked }))} /></div>;
              })}
            </div>
            {links}
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => commit(denied)} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-medium hover:bg-white/8">Deny</button>
              <button type="button" onClick={() => commit({ analytics: true, marketing: true, functional: true })} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-medium hover:bg-white/8">Accept All</button>
              <button type="button" onClick={() => commit(draft)} className="inline-flex min-h-11 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-ink-950 hover:bg-mint/85">Save Preferences</button>
            </div>
            {!saved && <button type="button" onClick={closePreferences} className="mt-2 inline-flex min-h-11 items-center text-sm text-slate-300 underline underline-offset-4 hover:text-fog">Back</button>}
          </>
        )}
      </section>
    </div>
  );
}
