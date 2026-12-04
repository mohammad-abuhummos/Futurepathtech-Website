import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { CopyText } from "@/components/ui/CopyText";
import { CTASection } from "@/components/ui/CTASection";
import { FAQ } from "@/components/ui/FAQ";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function ProcessPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations("process");
  const steps = t.raw("steps") as { title: string; text: string; get: string }[];
  const promises = t.raw("promises") as string[];
  const faq = t.raw("faq") as { question: string; answer: string }[];

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <SectionHeader title={t("stepsLabel")} />
        <ol className="grid gap-4">
          {steps.map((step, index) => (
            <li key={step.title} className="grid gap-4 rounded-md bg-white p-6 md:grid-cols-[auto_1fr]">
              <span className="flex size-12 items-center justify-center rounded-full bg-lime font-display text-lg font-black text-forest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl font-extrabold text-forest">{step.title}</h3>
                <p className="mt-2 text-content">
                  <CopyText text={step.text} />
                </p>
                <p className="mt-3 font-semibold text-forest">{step.get}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="white">
        <SectionHeader title={t("promisesTitle")} />
        <ul className="grid gap-3 md:grid-cols-2">
          {promises.map((promise) => (
            <li key={promise} className="flex items-start gap-3 rounded-md bg-mist p-5">
              <Icon name="check" className="mt-0.5 text-forest" />
              <span>{promise}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeader title={t("faqTitle")} />
        <FAQ
          items={faq.map((item) => ({
            question: item.question,
            answer: <CopyText text={item.answer} />,
          }))}
        />
      </Section>
      <CTASection
        title={t("ctaTitle")}
        text={t("ctaText")}
        primary={{ href: "/contact", label: t("ctaButton") }}
      />
    </>
  );
}
