"use client";

import { useState } from "react";
import { ArrowUpRight, Boxes, Building2, Cloud, Code2, Database, Fingerprint, Layers3, Smartphone, Workflow } from "lucide-react";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

const capabilities = [
  { name: "Web Applications", description: "Modern, high-performance digital experiences.", icon: Code2 },
  { name: "Mobile Engineering", description: "Scalable iOS and Android applications.", icon: Smartphone },
  { name: "Cloud Infrastructure", description: "Secure, resilient and scalable cloud systems.", icon: Cloud },
  { name: "Data Engineering", description: "Reliable data pipelines and intelligent analytics.", icon: Database },
  { name: "Platform Engineering", description: "Internal platforms and developer infrastructure.", icon: Boxes },
  { name: "API & Integrations", description: "Seamless services and system connectivity.", icon: Workflow },
  { name: "AI & Automation", description: "Intelligent applications and automated workflows.", icon: Fingerprint },
  { name: "Enterprise Platforms", description: "Business-critical software built to scale.", icon: Building2 },
  { name: "Design Systems", description: "Consistent, accessible and reusable interfaces.", icon: Layers3 },
];

export function BreakIn() {
  const [activeCapability, setActiveCapability] = useState(4);
  const active = capabilities[activeCapability];

  return (
    <Section id="applications" tone="dark" labelledBy="applications-heading" className="overflow-hidden border-t border-white/[0.06]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_70%_at_20%_50%,rgba(34,197,94,0.10),transparent_70%)]" />
      <ScrollReveal className="container-x relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        <div data-motion className="relative mx-auto w-full max-w-[650px]">
          <div className="apps-grid relative grid grid-cols-3 gap-2.5 max-[359px]:grid-cols-2 sm:gap-4">
            {capabilities.map(({ name, icon: Icon }, index) => {
              const isActive = activeCapability === index;
              return (
                <button
                  key={name}
                  type="button"
                  data-motion
                  aria-pressed={isActive}
                  onClick={() => setActiveCapability(index)}
                  onPointerEnter={() => setActiveCapability(index)}
                  onFocus={() => setActiveCapability(index)}
                  className={`app-tile group relative flex aspect-[1.18] w-full cursor-pointer flex-col items-start justify-between overflow-hidden rounded-2xl border p-3 text-left transition-[transform,border-color,background-color,box-shadow,color] duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:bg-[#0b1b1a] hover:text-fog focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint sm:p-5 ${isActive ? "app-tile-active border-mint/55 bg-[#0c211b] text-fog shadow-[0_0_28px_-18px_rgba(74,222,128,.8)]" : "border-white/[0.09] bg-[#071116]/85 text-slate-300"}`}
                >
                  {isActive && <span aria-hidden className="absolute -right-8 -top-8 size-24 rounded-full bg-mint/15 blur-2xl" />}
                  <span className="relative flex w-full items-center justify-between">
                    <Icon aria-hidden className={`size-5 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 sm:size-6 ${isActive ? "text-mint" : "text-slate-300/70 group-hover:text-mint"}`} strokeWidth={1.6} />
                    <span className={`font-mono text-[8px] tabular-nums sm:text-[9px] ${isActive ? "text-mint/75" : "text-slate-300/35"}`}>{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="relative min-h-[2.5em] font-mono text-[8px] leading-tight tracking-[0.02em] sm:text-[10px] sm:tracking-[0.04em]">{name}</span>
                  {isActive && <span aria-hidden className="absolute bottom-3 right-3 size-1.5 rounded-full bg-mint shadow-[0_0_12px_#4ade80]" />}
                </button>
              );
            })}
            <div aria-hidden className="apps-radar pointer-events-none absolute inset-[-9%] rounded-full border border-mint/[0.09]" />
            <div aria-hidden className="apps-radar apps-radar-delay pointer-events-none absolute inset-[4%] rounded-full border border-mint/[0.08]" />
            <div aria-hidden className="apps-sweep pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]" />
          </div>
          <div aria-live="polite" className="mt-4 min-h-[78px] rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
            <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-mint/75">
              <span>{String(activeCapability + 1).padStart(2, "0")} / 09 · {active.name}</span>
              <span className="hidden text-slate-300/35 sm:inline">Connected capabilities</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-slate-300/75 sm:text-[13px]">{active.description}</p>
          </div>
        </div>

        <div className="max-w-[600px]">
          <div data-motion><Eyebrow>Built around your whole stack</Eyebrow></div>
          <h2 data-motion id="applications-heading" className="mt-7 font-mono text-[30px] font-medium leading-[1.04] tracking-[-0.045em] text-fog text-balance md:text-[40px] xl:text-[46px]">
            Engineering Every Layer of Your Digital Ecosystem.
          </h2>
          <p data-motion className="mt-6 text-[16px] leading-[1.75] text-slate-300 md:text-[18px]">
            From customer-facing applications to the critical systems behind them, we engineer connected, reliable and scalable software that keeps your entire business moving.
          </p>
          <AnchorLink href="#services" className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-glow/50 bg-glow/10 px-5 font-mono text-[12px] uppercase tracking-[0.08em] text-mint transition-[background-color,border-color,box-shadow] duration-300 hover:border-mint hover:bg-glow/15 hover:shadow-[0_0_28px_-12px_rgba(74,222,128,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint">
            See how we work <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </AnchorLink>
        </div>
      </ScrollReveal>
    </Section>
  );
}
