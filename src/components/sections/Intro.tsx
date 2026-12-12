import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const points = [
  { n: "01", title: "Senior-only teams", text: "Every engineer has 4+ years shipping production systems." },
  { n: "02", title: "Weekly working software", text: "Demos on staging every Friday, not slide decks." },
  { n: "03", title: "You own everything", text: "Code, infrastructure and documentation are yours from day one." },
];

export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="relative bg-ink-950 section-y">
      <div className="container-x">
        <Reveal className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20" stagger={0.1}>
          <div>
            <div data-reveal>
              <Eyebrow>The studio</Eyebrow>
            </div>
            <h2
              id="intro-heading"
              data-reveal
              className="mt-6 text-[32px] font-medium leading-[1.08] tracking-[-0.02em] text-balance md:text-5xl"
            >
              Most software projects fail in the gaps between teams. We close them.
            </h2>
            <p data-reveal className="mt-6 max-w-[560px] text-lg leading-relaxed text-slate-300">
              Strategy, design, engineering and operations sit in one room at QUB AI. That means fewer hand-offs,
              faster decisions and software that behaves the same in production as it did in the demo.
            </p>
            <div data-reveal className="mt-8">
              <Button href="#services" variant="gold" arrow>
                Explore services
              </Button>
            </div>
          </div>
          <ul className="grid gap-4">
            {points.map((p) => (
              <li key={p.n} data-reveal>
                <SpotlightCard className="p-6">
                  <div className="flex gap-5">
                    <span className="font-mono text-sm text-gold-400">{p.n}</span>
                    <div>
                      <h3 className="text-xl font-medium">{p.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{p.text}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
