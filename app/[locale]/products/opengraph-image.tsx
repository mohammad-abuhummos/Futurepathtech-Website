import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Futurepathtech";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return renderOg(locale === "ar" ? ar.productPage.title : en.productPage.title);
}
