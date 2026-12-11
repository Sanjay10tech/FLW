import { About } from "@/components/sections/About";
import { BreakIn } from "@/components/sections/BreakIn";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { DeliveryLoop } from "@/components/sections/DeliveryLoop";
import { EngineeringShowcase } from "@/components/sections/EngineeringShowcase";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { Research } from "@/components/sections/Research";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trace } from "@/components/sections/Trace";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <Services />
      <EngineeringShowcase />
      <Industries />
      <Work />
      <Trace />
      <BreakIn />
      <DeliveryLoop />
      <Research />
      <About />
      <Process />
      <Testimonials />
      <Contact />
      <CtaBand />
    </>
  );
}
