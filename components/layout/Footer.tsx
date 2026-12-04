import { useLocale, useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { Link } from "@/i18n/navigation";
import { company } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="surface-forest relative bg-forest text-white">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.3fr_2fr]">
        <div className="flex max-w-sm flex-col gap-4">
          <Logo
            variant="sloganDark"
            alt={
              locale === "ar"
                ? "Futurepathtech Ltd"
                : "Futurepathtech Ltd, Build. Grow. Move forward."
            }
            className="h-auto w-[220px]"
          />
          {locale === "ar" ? <span className="sr-only">{t("slogan")}</span> : null}
          <p className="text-sm leading-6 text-lime-light">{t("line")}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title={t("servicesTitle")}>
            <FooterLink href="/services#technology">{t("customSoftware")}</FooterLink>
            <FooterLink href="/services#technology">{t("websites")}</FooterLink>
            <FooterLink href="/services#technology">{t("mobileApps")}</FooterLink>
            <FooterLink href="/services#marketing">{t("marketing")}</FooterLink>
            <FooterLink href="/services#marketing">{t("branding")}</FooterLink>
            <FooterLink href="/services#marketing">{t("seo")}</FooterLink>
          </FooterColumn>
          <FooterColumn title={t("productsTitle")}>
            <FooterLink href="/products#pathhr">PathHR</FooterLink>
            <FooterLink href="/products#pathpos">PathPOS</FooterLink>
            <FooterLink href="/products#pathcrm">PathCRM</FooterLink>
          </FooterColumn>
          <FooterColumn title={t("companyTitle")}>
            <FooterLink href="/about">{t("about")}</FooterLink>
            <FooterLink href="/how-we-work">{t("howWeWork")}</FooterLink>
            <FooterLink href="/contact">{t("contact")}</FooterLink>
          </FooterColumn>
          <FooterColumn title={t("contactTitle")}>
            <a className="min-h-11 text-sm text-lime-light hover:text-white" href={company.uk.phoneHref}>
              {t("london")} {company.uk.phone}
            </a>
            <a
              className="min-h-11 text-sm text-lime-light hover:text-white"
              href={company.jordan.phoneHref}
            >
              {t("amman")} {company.jordan.phone}
            </a>
            <a className="min-h-11 text-sm text-lime-light hover:text-white" href={company.emailHref}>
              {company.email}
            </a>
          </FooterColumn>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 pb-8 sm:px-8">
        <NewsletterForm />
        <p className="mt-8 max-w-4xl text-sm leading-6 text-lime-light">
          {t("legal")}{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            {t("privacy")}
          </Link>
          {" · "}
          <Link href="/terms" className="underline underline-offset-4">
            {t("terms")}
          </Link>
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="mb-1 text-sm font-semibold tracking-[0.08em] text-white uppercase">
        {title}
      </h2>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="min-h-11 text-sm text-lime-light hover:text-white">
      {children}
    </Link>
  );
}
