import { MapPin } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";

const details = site.locations.map((value) => ({ icon: MapPin, label: "Office", value }));

export function Contact() {
  return (
    <Section id="contact" tone="cream" rounded labelledBy="contact-heading">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal stagger={0.1}>
          <div data-reveal>
            <Eyebrow tone="cream">Contact</Eyebrow>
          </div>
          <div data-reveal className="mt-6">
            <SectionHeading id="contact-heading" tone="cream">
              Tell us what you want to build.
            </SectionHeading>
          </div>
          <p data-reveal className="mt-5 max-w-md text-[16px] leading-[1.65] text-ink-cream/70">
            {site.response}
          </p>
          <ul className="mt-10 space-y-5">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label} data-reveal className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/50 bg-cream-100 text-gold-600">
                  <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="mono-label text-ink-cream/70">{label}</p>
                  <p className="mt-0.5 max-w-xs text-[16px] font-medium">{value}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal y={48} delay={0.15}>
          <div className="relative rounded-panel border border-cream-200 bg-cream-100 p-6 shadow-cream-card sm:p-10">
            <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
