"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { footerColumns } from "@/data/footer";
import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";

function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wordmark = ref.current;
    if (!wordmark) return;

    let visible = false;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      wordmark.dataset.visible = String(visible || motionPreference.matches);
      wordmark.dataset.running = String(visible && !motionPreference.matches);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }, { threshold: 0.08 });

    syncMotion();
    observer.observe(wordmark);
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div ref={ref} className="footer-wordmark" data-visible="false" data-running="false" aria-hidden="true">
      <Image
        src="/brand/qub-ai-logo.webp"
        alt=""
        width={2172}
        height={724}
        unoptimized
        className="footer-wordmark-image"
      />
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  const linkHref = (href: string) => href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  return (
    <footer className="relative border-t border-white/8 bg-ink-950 pb-10 pt-16 text-fog">
      <div className="container-x">
        <div className="grid gap-12 xl:grid-cols-[1.2fr_2.8fr] xl:gap-14">
          <div className="max-w-[400px]">
            <Logo className="h-12 w-auto max-w-[180px]" />
            <p className="mt-5 text-[16px] leading-[1.75] text-slate-300">{site.description}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:gap-x-6 xl:gap-x-5">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[16px] font-medium uppercase leading-snug tracking-[0.1em] text-gold-300">{col.title}</p>
                <ul className="mt-4 space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <AnchorLink
                        href={linkHref(l.href)}
                        className="inline-flex min-h-11 min-w-11 items-center text-[16px] leading-[1.5] text-slate-300 transition-colors hover:text-fog"
                      >
                        {l.label}
                      </AnchorLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/8 pt-7">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-gold-300">Locations</p>
          <ul className="mt-3 flex flex-col gap-x-8 gap-y-2 text-[14px] text-slate-300 sm:flex-row">
            {site.locations.map((location) => <li key={location}>{location}</li>)}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/8 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[14px] uppercase leading-relaxed tracking-[0.08em] text-slate-300">
            Copyright {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/#contact" className="inline-flex min-h-11 items-center font-mono text-[14px] uppercase leading-snug tracking-[0.06em] text-slate-300 hover:text-gold-300">
              Contact
            </Link>
            <BackToTop />
          </div>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
