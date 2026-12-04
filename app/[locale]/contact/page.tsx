import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactPage } from "@/components/pages/ContactPage";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

export default function Page({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-forest" />}>
      <ContactRoute params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ContactRoute({ params, searchParams }: Props) {
  const locale = assertLocale((await params).locale);
  const query = await searchParams;
  const product = Array.isArray(query.product) ? query.product[0] : query.product;
  return <ContactPage locale={locale} product={product} />;
}
