import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { CopyText } from "@/components/ui/CopyText";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const products = [
  {
    id: "pathhr",
    icon: "/brand/pathhr-icon.svg",
    accent: "bg-pathhr",
  },
  {
    id: "pathpos",
    icon: "/brand/pathpos-icon.svg",
    accent: "bg-pathpos",
  },
  {
    id: "pathcrm",
    icon: "/brand/pathcrm-icon.svg",
    accent: "bg-pathcrm",
  },
] as const;

export async function ProductsPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations("productPage");
  const names = await getTranslations("products");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")}>
        <Button href="/contact?product=pathhr" className="w-fit">
          {t("demo")}
        </Button>
      </PageHero>
      {products.map((product, index) => {
        const features = t.raw(`${product.id}Features`) as string[];
        return (
          <Section key={product.id} id={product.id} tone={index % 2 === 0 ? "mist" : "white"}>
            <article className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col gap-4">
                <Image
                  src={product.icon}
                  alt=""
                  width={88}
                  height={88}
                  className="brand-logo size-[88px]"
                />
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-black text-forest">
                  {names(`${product.id}.name`)}
                </h2>
                <p className="text-lg font-semibold text-ink">{names(`${product.id}.tagline`)}</p>
                <p className="text-content">{t(`${product.id}Intro`)}</p>
                <p className="text-content">
                  <span className="font-semibold text-forest">{t("bestFor")}: </span>
                  <CopyText text={t(`${product.id}Best`)} />
                </p>
                <span className={`h-1.5 w-16 rounded-full ${product.accent}`} aria-hidden="true" />
                <Button href={`/contact?product=${product.id}`} variant="secondary" className="w-fit">
                  {t("see", { name: names(`${product.id}.name`) })}
                </Button>
              </div>
              <ul
                className={`grid gap-3 rounded-md p-6 ${index % 2 === 0 ? "bg-white" : "bg-mist"}`}
              >
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-ink">
                    <Icon name="check" className="mt-0.5 text-forest" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Section>
        );
      })}
      <Section>
        <SectionHeader title={t("familyTitle")} intro={t("familyText")} />
        <h3 className="mb-4 text-2xl font-extrabold text-forest">{t("includesTitle")}</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {(t.raw("includes") as string[]).map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-md bg-white p-4">
              <Icon name="check" className="mt-0.5 text-forest" />
              <span>
                <CopyText text={item} />
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <CTASection
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ href: "/contact?product=pathhr", label: t("demo") }}
      />
    </>
  );
}
