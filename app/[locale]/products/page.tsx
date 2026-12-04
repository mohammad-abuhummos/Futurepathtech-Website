import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductsPage } from "@/components/pages/ProductsPage";
import { assertLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/products",
    title: t("productsTitle"),
    description: t("productsDescription"),
  });
}

export default async function Page({ params }: Props) {
  const locale = assertLocale((await params).locale);
  return <ProductsPage locale={locale} />;
}
