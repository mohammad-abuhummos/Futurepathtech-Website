import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { CTASection } from "@/components/ui/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function AboutPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const story = t.raw("story") as string[];
  const values = t.raw("values") as { title: string; text: string }[];

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <Section>
        <SectionHeader title={t("storyTitle")} />
        <div className="flex max-w-3xl flex-col gap-4 text-content">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6">
          <Placeholder>{t("founderPlaceholder")}</Placeholder>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeader title={t("whereTitle")} intro={t("officesText")} />
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-md bg-mist p-7">
            <h3 className="text-xl font-extrabold text-forest">{t("londonTitle")}</h3>
            <p className="mt-2 text-content">{t("londonText")}</p>
          </article>
          <article className="rounded-md bg-mist p-7">
            <h3 className="text-xl font-extrabold text-forest">{t("ammanTitle")}</h3>
            <p className="mt-2 text-content">{t("ammanText")}</p>
          </article>
        </div>
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-lg bg-forest p-8 text-white">
            <h2 className="text-3xl font-black">{t("missionTitle")}</h2>
            <p className="mt-4 text-lg text-lime-light">{t("mission")}</p>
          </article>
          <article className="rounded-lg bg-lime p-8">
            <h2 className="text-3xl font-black text-forest">{t("visionTitle")}</h2>
            <p className="mt-4 text-lg text-forest">{t("vision")}</p>
          </article>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeader title={t("valuesTitle")} />
        <div className="grid gap-4 md:grid-cols-2">
          {values.map((value) => (
            <article key={value.title} className="rounded-md bg-mist p-6">
              <h3 className="text-xl font-extrabold text-forest">{value.title}</h3>
              <p className="mt-2 text-content">{value.text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeader title={t("teamTitle")} intro={t("teamText")} />
        <Placeholder>{t("teamPlaceholder")}</Placeholder>
      </Section>
      <CTASection title={t("ctaTitle")} primary={{ href: "/contact", label: t("ctaButton") }} />
    </>
  );
}
