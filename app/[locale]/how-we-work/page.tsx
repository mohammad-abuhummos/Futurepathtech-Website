import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProcessPage } from "@/components/pages/ProcessPage";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/how-we-work",
    title: t("processTitle"),
    description: t("processDescription"),
  });
}

export default async function Page({ params }: Props) {
  const locale = assertLocale((await params).locale);
  return <ProcessPage locale={locale} />;
}
