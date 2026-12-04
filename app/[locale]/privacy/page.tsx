import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/privacy",
    title: t("privacyTitle"),
    description: t("privacyDescription"),
  });
}

export default async function PrivacyPage({ params }: Props) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  const sections = t.raw("privacySections") as { title: string; text: string }[];

  return (
    <>
      <PageHero title={t("privacyTitle")} subtitle={t("privacyLead")} />
      <Section>
        <div className="flex max-w-3xl flex-col gap-8">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="text-2xl font-extrabold text-forest">{section.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-content">{section.text}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
