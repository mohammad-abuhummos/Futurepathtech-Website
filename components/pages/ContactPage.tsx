import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ContactForm } from "@/components/forms/ContactForm";
import { DemoForm } from "@/components/forms/DemoForm";
import { OfficeCard } from "@/components/ui/OfficeCard";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { company } from "@/lib/site";

export async function ContactPage({
  locale,
  product,
}: {
  locale: Locale;
  product?: string;
}) {
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-black text-forest">{t("officesTitle")}</h2>
            <OfficeCard
              title={t("ukTitle")}
              lines={[t("ukAddress")]}
              phone={t("ukPhone")}
              phoneHref={company.uk.phoneHref}
            />
            <OfficeCard
              title={t("joTitle")}
              lines={[t("joAddress")]}
              phone={company.jordan.phone}
              phoneHref={company.jordan.phoneHref}
              note={t("joPhone")}
            />
            <p className="text-content">
              <span className="font-semibold text-forest">{t("emailLabel")}: </span>
              <a href={company.emailHref} className="font-semibold text-forest">
                {company.email}
              </a>
            </p>
            <p className="text-content">
              <span className="font-semibold text-forest">{t("websiteLabel")}: </span>
              <a href="https://futurepathtech.dev" className="font-semibold text-forest">
                {t("website")}
              </a>
            </p>
            <div>
              <p className="font-semibold text-forest">{t("hoursLabel")}</p>
              <p className="mt-1 text-content">{t("hoursUk")}</p>
              <p className="text-content">{t("hoursJordan")}</p>
            </div>
          </div>
        </div>
      </Section>
      <Section id="demo" tone="white">
        <SectionHeader title={t("demoTitle")} intro={t("demoText")} />
        <div className="max-w-xl">
          <DemoForm product={product} />
        </div>
      </Section>
    </>
  );
}
