import { Hero } from "@/components/sections/hero";
import { Trusted } from "@/components/sections/trusted";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Screenshots } from "@/components/sections/screenshots";
import { WhyDueTonight } from "@/components/sections/why";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trusted />
      <Features />
      <HowItWorks />
      <Screenshots />
      <WhyDueTonight />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
