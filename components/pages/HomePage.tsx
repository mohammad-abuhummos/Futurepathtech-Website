import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { CtaSplit } from "@/components/home/CtaSplit";
import { HeroV2 } from "@/components/home/HeroV2";
import { HomeMotion } from "@/components/home/HomeMotion";
import { LogoStrip } from "@/components/home/LogoStrip";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { ProductsShowcase } from "@/components/home/ProductsShowcase";
import { ResultsSection } from "@/components/home/ResultsSection";
import { ServicesBento } from "@/components/home/ServicesBento";
import { WhyUs } from "@/components/home/WhyUs";

export async function HomePage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);

  return (
    <HomeMotion>
      <HeroV2 />
      <LogoStrip />
      <ServicesBento />
      <ProductsShowcase />
      <WhyUs />
      <ProcessTimeline />
      <ResultsSection />
      <CtaSplit />
    </HomeMotion>
  );
}
