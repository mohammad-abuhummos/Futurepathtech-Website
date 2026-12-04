import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function ServicesPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const tech = t.raw("tech") as { title: string; text: string }[];
  const marketing = t.raw("marketing") as { title: string; text: string }[];

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <Section id="technology">
        <SectionHeader title={t("techTitle")} intro={t("techIntro")} />
        <ServiceList items={tech} />
        <div className="mt-8">
          <Button href="/contact" variant="secondary">
            {t("techCta")}
          </Button>
        </div>
      </Section>
      <Section id="marketing" tone="white">
        <SectionHeader title={t("marketingTitle")} intro={t("marketingIntro")} />
        <ServiceList items={marketing} card="bg-mist" />
        <div className="mt-8">
          <Button href="/contact" variant="secondary">
            {t("marketingCta")}
          </Button>
        </div>
      </Section>
      <Section>
        <SectionHeader title={t("togetherTitle")} intro={t("togetherText")} />
      </Section>
      <Section tone="white">
        <SectionHeader title={t("whoTitle")} intro={t("whoText")} />
        <Placeholder>{t("industriesPlaceholder")}</Placeholder>
      </Section>
      <CTASection
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ href: "/contact", label: t("ctaButton") }}
      />
    </>
  );
}

function ServiceList({
  items,
  card = "bg-white",
}: {
  items: { title: string; text: string }[];
  card?: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article key={item.title} className={`rounded-md p-6 ${card}`}>
          <h3 className="text-xl font-extrabold tracking-[-0.02em] text-forest">{item.title}</h3>
          <p className="mt-2 text-content">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
