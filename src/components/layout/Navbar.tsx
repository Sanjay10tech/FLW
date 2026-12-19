"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { navCta, navLinks } from "@/data/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { getLenis, scrollToHash } from "@/lib/lenis";
import type { MegaMenuKey } from "@/lib/types";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavMegaMenu } from "./NavMegaMenu";
import { NavBackgroundOverlay } from "./NavBackgroundOverlay";

const ids = [...navLinks.map((l) => l.id), navCta.id];

export function Navbar() {
  const router = useRouter();
  const active = useActiveSection(ids);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState<MegaMenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const frame = useRef(0);
  /** Keep the header visible until this time (ms), so a nav click never hides its own target. */
  const showUntil = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const megaOpenRef = useRef(false);

  useEffect(() => {
    megaOpenRef.current = openMega !== null;
  }, [openMega]);

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const delta = y - lastY.current;
      const keepVisible =
        performance.now() < showUntil.current || megaOpenRef.current || headerRef.current?.contains(document.activeElement);
      if (y < 120 || keepVisible) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const close = useCallback(() => {
    setMobileOpen(false);
    setOpenMega(null);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    if (mobileOpen) {
      lenis?.stop();
      root.style.overflow = "hidden";
    } else {
      lenis?.start();
    }
    // Make the page behind the open menu unreachable for keyboard and assistive tech.
    const behind = ["skip-link", "main"]
      .map((id) => document.getElementById(id))
      .concat(document.querySelector<HTMLElement>("body > footer"))
      .filter((el): el is HTMLElement => el !== null);
    if (mobileOpen) behind.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      root.style.overflow = previousOverflow;
      if (mobileOpen) lenis?.start();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1360px)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
      else setOpenMega(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!openMega) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-mega-region]")) return;
      setOpenMega(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      const current = openMega;
      setOpenMega(null);
      headerRef.current?.querySelector<HTMLButtonElement>(`[data-menu-trigger="${current}"]`)?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMega]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      setMobileOpen(false);
      setOpenMega(null);
      return;
    }
    e.preventDefault();
    if (!document.querySelector(href)) {
      setMobileOpen(false);
      setOpenMega(null);
      router.push(`/${href}`);
      return;
    }
    const wasOpen = mobileOpen;
    setMobileOpen(false);
    setOpenMega(null);
    // Lenis must be running before it can scroll, so wait a tick when closing the menu.
    if (wasOpen) {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      document.querySelectorAll("#skip-link, #main, body > footer").forEach((el) => el.removeAttribute("inert"));
    }
    showUntil.current = performance.now() + 1800;
    setHidden(false);
    scrollToHash(href);
  };

  const navigateMega = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpenMega(null);
    go(e, href);
  };

  const openMenuAndFocus = (menu: MegaMenuKey) => {
    if (openMega === menu) {
      headerRef.current?.querySelector<HTMLAnchorElement>(`#menu-panel-${menu} a[href]`)?.focus();
      return;
    }
    setOpenMega(menu);
    let attempts = 0;
    const focusFirstLink = () => {
      const panel = headerRef.current?.querySelector<HTMLDivElement>(`#menu-panel-${menu}`);
      const link = panel?.querySelector<HTMLAnchorElement>("a[href]");
      if (panel && link && !panel.inert && getComputedStyle(panel).visibility === "visible") {
        link.focus();
        if (document.activeElement === link) return;
      }
      if (attempts++ < 12) window.setTimeout(focusFirstLink, 40);
    };
    window.setTimeout(focusFirstLink, 0);
  };

  return (
    <>
      <NavBackgroundOverlay
        active={mobileOpen || openMega !== null}
        onClose={() => {
          setMobileOpen(false);
          setOpenMega(null);
        }}
      />
      <header
        ref={headerRef}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-[calc(0.75rem+env(safe-area-inset-top))] z-50 flex justify-center px-4 transition-transform duration-500 ease-out-expo min-[1360px]:top-4",
          hidden && !mobileOpen && !openMega ? "-translate-y-[calc(100%+24px)]" : "translate-y-0",
        )}
      >
        <div className="relative w-full max-w-[1320px]">
        <div
          className={cn(
            "relative z-[61] flex h-14 w-full items-center justify-between rounded-full border pl-5 pr-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300",
            scrolled || openMega || mobileOpen
              ? "border-white/12 bg-ink-900/90 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]"
              : "border-white/8 bg-ink-900/55",
          )}
        >
          <a
            href="#home"
            onClick={(e) => go(e, "#home")}
            aria-label="QUBS AI, back to top"
            className="inline-flex min-h-11 items-center rounded-full"
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden min-[1360px]:block">
            <ul className="flex items-center gap-0">
              {navLinks.map((l) => (
                <li key={l.id}>
                  {l.menu ? (
                    <button
                      type="button"
                      data-mega-region
                      data-menu-trigger={l.menu}
                      id={`menu-trigger-${l.menu}`}
                      aria-expanded={openMega === l.menu}
                      aria-controls={`menu-panel-${l.menu}`}
                      onClick={() => setOpenMega((current) => current === l.menu ? null : l.menu ?? null)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          openMenuAndFocus(l.menu!);
                        }
                      }}
                      className={cn(
                        "mono-label relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-1.5 transition-colors duration-200 hover:text-fog focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint",
                        openMega === l.menu ? "bg-white/8 text-gold-300" : active === l.id ? "bg-white/8 text-gold-300" : "text-slate-300",
                      )}
                    >
                      {l.label}<ChevronDown aria-hidden className={cn("size-3 transition-transform duration-200", openMega === l.menu && "rotate-180")} />
                      <span aria-hidden className={cn("absolute bottom-1 left-1/2 h-px w-4 -translate-x-1/2 rounded-full bg-mint transition-opacity duration-200", openMega === l.menu ? "opacity-100" : "opacity-0")} />
                    </button>
                  ) : (
                    <a
                      href={l.href}
                      onClick={(e) => go(e, l.href)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={cn(
                        "mono-label relative inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-1.5 transition-colors duration-200 hover:text-fog",
                        active === l.id ? "bg-white/8 text-gold-300" : "text-slate-300",
                      )}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={navCta.href}
              onClick={(e) => go(e, navCta.href)}
              aria-current={active === navCta.id ? "true" : undefined}
              className={cn(
                "mono-label hidden h-11 items-center rounded-full border px-4 font-medium transition-colors duration-300 hover:bg-gold-400 hover:text-ink-950 sm:inline-flex",
                active === navCta.id
                  ? "border-gold-400 bg-gold-400 text-ink-950"
                  : "border-gold-400/60 text-gold-300",
              )}
            >
              {navCta.label}
            </a>
            <button
              ref={toggleRef}
              id="menu-toggle"
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => (mobileOpen ? close() : setMobileOpen(true))}
              className="inline-flex size-11 items-center justify-center rounded-full text-fog transition-colors hover:bg-white/8 min-[1360px]:hidden"
            >
              {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>
        {navLinks.filter((link) => link.menu).map((link) => (
          <NavMegaMenu key={link.menu} menu={link.menu!} open={openMega === link.menu} onNavigate={navigateMega} />
        ))}
        </div>
      </header>
      <MobileMenu key={mobileOpen ? "mobile-open" : "mobile-closed"} open={mobileOpen} active={active} onNavigate={go} onClose={close} />
    </>
  );
}
