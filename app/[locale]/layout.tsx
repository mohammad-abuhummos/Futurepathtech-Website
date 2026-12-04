import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Alexandria, IBM_Plex_Sans_Arabic, Inter, Inter_Tight } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OrganizationJsonLd } from "@/components/layout/OrganizationJsonLd";
import { SkipLink } from "@/components/layout/SkipLink";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { routing } from "@/i18n/routing";
import { assertLocale } from "@/lib/locale";
import { cn } from "@/lib/cn";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
  variable: "--font-alexandria",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = assertLocale((await params).locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: locale === "ar" ? "فيوتشر باث تك" : "Futurepathtech",
      template: "%s",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = assertLocale((await params).locale);

  setRequestLocale(locale);
  const messages = await getMessages();
  const arabic = locale === "ar";

  return (
    <html
      lang={locale}
      dir={arabic ? "rtl" : "ltr"}
      className={cn(
        inter.variable,
        interTight.variable,
        arabic && alexandria.variable,
        arabic && plexArabic.variable,
        "h-full",
      )}
    >
      <body className="flex min-h-full flex-col bg-mist text-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          <SkipLink />
          <Header />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
