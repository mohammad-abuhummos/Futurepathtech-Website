import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { ChevronPattern } from "@/components/ui/ChevronPattern";
import { Placeholder } from "@/components/ui/Placeholder";
import { ProductCard } from "@/components/ui/ProductCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CTASection } from "@/components/ui/CTASection";
import { company } from "@/lib/site";

export async function HomePage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const products = await getTranslations("products");
  const common = await getTranslations("common");
  const why = t.raw("why") as { title: string; text: string }[];
  const steps = t.raw("steps") as string[];

  return (
    <>
      <section className="surface-forest relative overflow-hidden bg-forest text-white">
        <ChevronPattern />
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-20 sm:px-8 sm:py-28">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-lime-light uppercase">
            {t("eyebrow")}
          </p>
          <h1 className="max-w-4xl text-[clamp(2.75rem,7vw,4.5rem)] font-black text-white">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-lime-light">{t("subtitle")}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact">{t("primary")}</Button>
            <Button href="/products" variant="ghost" tone="dark">
              {t("secondary")}
            </Button>
          </div>
          <p className="text-sm text-lime-light">{t("offices")}</p>
        </div>
      </section>

      <Section>
        <SectionHeader title={t("whatTitle")} intro={t("whatIntro")} />
        <div className="grid gap-5 md:grid-cols-2">
          <ServiceCard
            icon="code"
            tile="lime"
            title={t("techTitle")}
            description={t("techText")}
            href="/services#technology"
            linkLabel={t("techLink")}
          />
          <ServiceCard
            icon="megaphone"
            tile="forest"
            title={t("marketingTitle")}
            description={t("marketingText")}
            href="/services#marketing"
            linkLabel={t("marketingLink")}
          />
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader title={t("productsTitle")} intro={t("productsIntro")} />
        <div className="grid gap-5 lg:grid-cols-3">
          <ProductCard
            product="pathhr"
            name={products("pathhr.name")}
            tagline={products("pathhr.tagline")}
            summary={products("pathhr.summary")}
            href="/contact?product=pathhr"
            action={t("demo")}
          />
          <ProductCard
            product="pathpos"
            name={products("pathpos.name")}
            tagline={products("pathpos.tagline")}
            summary={products("pathpos.summary")}
            href="/contact?product=pathpos"
            action={t("demo")}
          />
          <ProductCard
            product="pathcrm"
            name={products("pathcrm.name")}
            tagline={products("pathcrm.tagline")}
            summary={products("pathcrm.summary")}
            href="/contact?product=pathcrm"
            action={t("demo")}
          />
        </div>
      </Section>

      <Section>
        <SectionHeader title={t("whyTitle")} />
        <div className="grid gap-5 md:grid-cols-2">
          {why.map((item) => (
            <article key={item.title} className="rounded-md bg-white p-7">
              <h3 className="text-xl font-extrabold tracking-[-0.02em] text-forest">{item.title}</h3>
              <p className="mt-3 text-content">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader title={t("processTitle")} intro={t("processLine")} />
        <ol className="grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step} className="rounded-md bg-mist p-5">
              <span className="font-display text-3xl font-black text-forest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-forest">{step}</h3>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Button href="/how-we-work" variant="ghost">
            {t("processLink")}
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHeader title={t("resultsTitle")} />
        <Placeholder>{t("resultsPlaceholder")}</Placeholder>
      </Section>

      <Section tone="white">
        <SectionHeader title={t("quotesTitle")} />
        <Placeholder>{t("quotesPlaceholder")}</Placeholder>
      </Section>

      <CTASection
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ href: "/contact", label: t("primary") }}
        secondary={{ href: company.whatsapp, label: common("whatsapp"), external: true }}
      />
    </>
  );
}
