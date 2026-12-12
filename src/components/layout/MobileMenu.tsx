"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { navCta, navLinks } from "@/data/nav";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { MegaMenuKey, NavLink } from "@/lib/types";
import { MegaMenuMobileLinks } from "./NavMegaMenu";

type Props = {
  open: boolean;
  active: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onClose: () => void;
};

export function MobileMenu({ open, active, onNavigate, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [expandedMenu, setExpandedMenu] = useState<MegaMenuKey | null>(null);

  useEffect(() => {
    if (!open) return;
    // The panel is still `visibility: hidden` on the first frame of its transition, so focus a moment later.
    let attempts = 0;
    let focusTimer = 0;
    const focusFirst = () => {
      const first = panelRef.current?.querySelector<HTMLElement>("a");
      first?.focus();
      if (document.activeElement !== first && attempts++ < 10) focusTimer = window.setTimeout(focusFirst, 50);
    };
    focusTimer = window.setTimeout(focusFirst, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        // Everything outside the header and the panel is inert, so the cycle is header controls then menu links.
        const items = Array.from(
          document.querySelectorAll<HTMLElement>("header a[href], header button, #mobile-menu a[href], #mobile-menu button"),
        ).filter((el) => el.getClientRects().length > 0);
        const idx = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && idx === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const links: NavLink[] = [...navLinks, navCta];

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      onPointerDown={(event) => {
        const target = event.target;
        if (target instanceof Element && !target.closest("a, button")) onClose();
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex h-[100dvh] max-h-[100dvh] flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain bg-ink-950/84 px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(7rem+env(safe-area-inset-top))] [-webkit-overflow-scrolling:touch] [touch-action:pan-y] backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-out-expo min-[1360px]:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-glow/20 blur-[110px]" />
      <nav aria-label="Mobile" className="relative flex shrink-0 flex-col">
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li
              key={l.id}
              className={cn(
                "border-b border-white/8 transition-[opacity,transform] duration-500 ease-out-expo",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
            >
              {l.menu ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expandedMenu === l.menu}
                    aria-controls={`mobile-menu-${l.menu}`}
                    onClick={() => setExpandedMenu((current) => current === l.menu ? null : l.menu ?? null)}
                    className={cn(
                      "flex min-h-[64px] w-full items-center justify-between py-4 text-left text-[28px] font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-mint",
                      active === l.id || expandedMenu === l.menu ? "text-gold-300" : "text-fog",
                    )}
                  >
                    {l.label}<ChevronDown aria-hidden className={cn("size-5 text-slate-300 transition-transform", expandedMenu === l.menu && "rotate-180")} />
                  </button>
                  {expandedMenu === l.menu && <div id={`mobile-menu-${l.menu}`} className="pb-4"><MegaMenuMobileLinks menu={l.menu} onNavigate={onNavigate} /></div>}
                </>
              ) : (
                <a
                  href={l.href}
                  onClick={(e) => onNavigate(e, l.href)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 text-[28px] font-medium tracking-tight",
                    active === l.id ? "text-gold-300" : "text-fog",
                  )}
                >
                  {l.label}<ArrowUpRight aria-hidden className="size-5 text-slate-300" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <p className="relative mono-label text-slate-300">
        <Link href="/#contact" className="inline-flex min-h-11 items-center hover:text-gold-300">
          Contact QUB AI
        </Link>
      </p>
    </div>
  );
}
