import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { HeroCubeScene } from "@/components/sections/HeroCubeScene";
import { Terminal } from "@/components/ui/Terminal";
import { heroStats } from "@/data/stats";

/**
 * Staggered entrance driven by CSS only, so the hero never waits for JavaScript to become visible.
 * The h1 and intro paragraph only rise (`hero-rise`, no fade): they are the LCP candidates and must
 * be painted at full opacity on the first frame.
 */
const enter = (delay: number, y = 28) =>
  ({ "--hero-d": `${delay}s`, "--hero-y": `${y}px` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink-950 pt-32 text-fog"
    >
      <GlowBackground />
      <HeroCubeScene />
      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-16 pt-6 lg:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div>
            <p
              style={enter(0)}
              className="hero-in mono-label inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-slate-300"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-mint animate-pulse-dot" />
              Software engineering studio
            </p>
            <h1
              id="hero-heading"
              style={enter(0.1, 18)}
              className="hero-rise mt-8 text-balance text-[40px] font-medium leading-[1.04] tracking-[-0.03em] text-fog min-[420px]:text-[44px] sm:text-6xl lg:text-[52px] xl:text-[64px]"
            >
              <span className="xl:block">We engineer software </span>
              <span className="xl:block">
                that is <span className="text-gold-gradient">built to last.</span>
              </span>
            </h1>
            <p style={enter(0.2, 18)} className="hero-rise mt-7 max-w-[560px] text-lg leading-relaxed text-slate-300">
              QUB AI is a senior team of engineers and designers. We take web, mobile, cloud and AI products
              from first idea to production, and keep them fast, secure and boring in the best way.
            </p>
            <div style={enter(0.3)} className="hero-in mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                href="#contact"
                arrow
                className="hero-cta-primary cursor-pointer px-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
              >
                Start a Project
              </Button>
              <Button
                href="#work"
                variant="ghost"
                className="hero-cta-secondary cursor-pointer px-7 text-fog hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint"
              >
                View Our Work
              </Button>
            </div>
          </div>

          <div style={enter(0.35, 40)} className="hero-in">
            <Terminal />
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/8 bg-ink-950/40 backdrop-blur-sm">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end px-0 py-7 lg:px-8 ${i % 2 === 1 ? "pl-6 sm:pl-8" : ""} ${i > 0 ? "lg:border-l lg:border-white/8" : "lg:pl-0"} ${i === 1 ? "border-l border-white/8" : ""} ${i === 3 ? "border-l border-white/8" : ""} ${i >= 2 ? "border-t border-white/8 lg:border-t-0" : ""}`}
            >
              <dt className="mono-label mt-3 text-slate-300">{s.label}</dt>
              <dd className="font-mono text-[32px] font-medium leading-none tracking-tight text-fog md:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
