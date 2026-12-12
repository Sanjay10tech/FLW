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
      className={cn(
        "fixed inset-x-3 top-[calc(5rem+env(safe-area-inset-top))] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex min-h-0 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain rounded-2xl border border-white/12 bg-ink-950/96 px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.9)] [-webkit-overflow-scrolling:touch] [touch-action:pan-y] backdrop-blur-xl transition-[opacity,transform,visibility] duration-300 ease-out-expo motion-reduce:transition-none min-[1360px]:hidden",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 pointer-events-none",
      )}
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-glow/20 blur-[110px]" />
      <nav aria-label="Mobile" className="relative flex shrink-0 flex-col">
        <ul className="flex flex-col">
          {links.map((l) => (
            <li
              key={l.id}
              className="border-b border-white/8 transition-colors duration-200"
            >
              {l.menu ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expandedMenu === l.menu}
                    aria-controls={`mobile-menu-${l.menu}`}
                    onClick={() => setExpandedMenu((current) => current === l.menu ? null : l.menu ?? null)}
                    className={cn(
                      "flex min-h-12 w-full items-center justify-between py-2.5 text-left text-[16px] font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-mint",
                      active === l.id || expandedMenu === l.menu ? "text-gold-300" : "text-fog",
                    )}
                  >
                    {l.label}<ChevronDown aria-hidden className={cn("size-4 text-slate-300 transition-transform", expandedMenu === l.menu && "rotate-180")} />
                  </button>
                  {expandedMenu === l.menu && <div id={`mobile-menu-${l.menu}`} className="pb-4"><MegaMenuMobileLinks menu={l.menu} onNavigate={onNavigate} /></div>}
                </>
              ) : (
                <a
                  href={l.href}
                  onClick={(e) => onNavigate(e, l.href)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between py-2.5 text-[16px] font-medium tracking-tight",
                    active === l.id ? "text-gold-300" : "text-fog",
                  )}
                >
                  {l.label}<ArrowUpRight aria-hidden className="size-4 text-slate-300" />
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
