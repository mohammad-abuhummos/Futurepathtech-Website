import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { Icon } from "@/components/ui/Icon";
import { OfficeCard } from "@/components/ui/OfficeCard";
import { Placeholder } from "@/components/ui/Placeholder";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ProductCard } from "@/components/ui/ProductCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CTASection } from "@/components/ui/CTASection";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("styleguide");
  return {
    ...pageMetadata({
      locale,
      path: "/styleguide",
      title: t("title"),
      description: t("intro"),
    }),
    robots: { index: false, follow: false },
  };
}

export default async function StyleGuidePage({ params }: Props) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("styleguide");
  const home = await getTranslations("home");
  const products = await getTranslations("products");
  const contact = await getTranslations("contact");

  return (
    <>
      <Section tone="forest" pattern>
        <p className="text-[13px] font-semibold tracking-[0.08em] text-lime-light uppercase">
          Futurepathtech
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-lime-light">{t("intro")}</p>
        <div className="mt-8 max-w-xs">
          <Logo
            variant="sloganDark"
            alt="Futurepathtech Ltd, Build. Grow. Move forward."
            className="h-auto w-[240px]"
          />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="01" title={t("colours")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Lime", "#9FE870", "bg-lime text-forest"],
            ["Forest", "#163300", "bg-forest text-lime"],
            ["Mist", "#F2F5EE", "bg-mist text-forest"],
            ["Ink", "#0E0F0C", "bg-ink text-white"],
          ].map(([name, hex, tone]) => (
            <div key={name} className={`flex h-40 flex-col justify-end rounded-md p-5 ${tone}`}>
              <p className="font-display text-2xl font-extrabold">{name}</p>
              <p className="text-sm">{hex}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="02" title={t("type")} />
        <p className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-black text-forest">
          {home("title")}
        </p>
        <p className="mt-4 max-w-2xl text-content">{home("subtitle")}</p>
      </Section>

      <Section>
        <SectionHeader eyebrow="03" title={t("buttons")} />
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">{home("primary")}</Button>
          <Button href="/products" variant="secondary">
            {home("secondary")}
          </Button>
          <Button href="/about" variant="ghost">
            {home("processLink")}
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 rounded-lg bg-forest p-6">
          <Button href="/contact" tone="dark">
            {home("primary")}
          </Button>
          <Button href="/products" variant="ghost" tone="dark">
            {home("secondary")}
          </Button>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="04" title={t("cards")} />
        <div className="grid gap-5 lg:grid-cols-2">
          <ServiceCard
            icon="code"
            title={home("techTitle")}
            description={home("techText")}
            href="/services#technology"
            linkLabel={home("techLink")}
          />
          <ProductCard
            product="pathhr"
            name={products("pathhr.name")}
            tagline={products("pathhr.tagline")}
            summary={products("pathhr.summary")}
            href="/contact?product=pathhr"
            action={home("demo")}
          />
        </div>
        <div className="mt-5 flex gap-3 text-forest">
          <Icon name="forward" directional />
          <Icon name="check" />
          <Icon name="megaphone" />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="05" title={t("steps")} />
        <ProcessSteps
          label={home("processTitle")}
          steps={(home.raw("steps") as string[]).map((title) => ({ title }))}
        />
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="06" title={t("faq")} />
        <FAQ items={[{ question: t("sampleQuestion"), answer: t("sampleAnswer") }]} />
      </Section>

      <Section>
        <SectionHeader eyebrow="07" title={t("offices")} />
        <OfficeCard
          title={contact("ukTitle")}
          lines={[contact("ukAddress")]}
          phone={contact("ukPhone")}
          phoneHref="tel:+13024121220"
        />
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow="08" title={t("placeholder")} />
        <Placeholder>{home("resultsPlaceholder")}</Placeholder>
      </Section>

      <CTASection title={home("ctaTitle")} text={home("ctaText")} primary={{ href: "/contact", label: home("primary") }} />
    </>
  );
}
