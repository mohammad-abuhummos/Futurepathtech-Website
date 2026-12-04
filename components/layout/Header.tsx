"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Link, usePathname } from "@/i18n/navigation";

const links = [
  { href: "/services", key: "services" },
  { href: "/products", key: "products" },
  { href: "/how-we-work", key: "howWeWork" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!panel) return;

    const previous = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

    focusable()[0]?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = originalOverflow;
      (previous === toggle ? toggle : previous)?.focus();
    };
  }, [open]);

  const logoAlt = locale === "ar" ? "Futurepathtech Ltd" : "Futurepathtech Ltd";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex min-h-16 w-full max-w-[1200px] items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0 py-3" aria-label={logoAlt}>
          <Logo
            variant="horizontalLight"
            alt=""
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <nav aria-label={t("primary")} className="ms-auto hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="min-h-11 py-3 text-sm font-medium text-content hover:text-forest"
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <LanguageSwitch className="hidden lg:flex" />

        <Button href="/contact" className="hidden lg:inline-flex">
          {t("startProject")}
        </Button>

        <button
          ref={toggleRef}
          type="button"
          className="ms-auto inline-flex size-11 items-center justify-center rounded-full text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      {open ? (
        <div
          ref={panelRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex min-h-16 items-center justify-between px-5">
            <p id={titleId} className="font-display text-lg font-extrabold text-forest">
              {t("menu")}
            </p>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-forest"
              onClick={() => setOpen(false)}
            >
              <span className="sr-only">{t("closeMenu")}</span>
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label={t("primary")} className="flex flex-col px-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-11 border-b border-line py-3 text-lg font-semibold text-forest"
                onClick={() => setOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-4 px-5">
            <LanguageSwitch className="flex" />
            <Button href="/contact" onClick={() => setOpen(false)}>
              {t("startProject")}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <div
      role="group"
      className={`items-center gap-2 text-sm font-semibold ${className}`}
      aria-label={t("language")}
    >
      <Link
        href={pathname}
        locale="en"
        hrefLang="en"
        className={`min-h-11 py-3 ${locale === "en" ? "text-forest" : "text-content"}`}
        aria-current={locale === "en" ? "true" : undefined}
      >
        EN
      </Link>
      <span aria-hidden="true" className="text-content">
        |
      </span>
      <Link
        href={pathname}
        locale="ar"
        hrefLang="ar"
        className={`min-h-11 py-3 ${locale === "ar" ? "text-forest" : "text-content"}`}
        aria-current={locale === "ar" ? "true" : undefined}
      >
        عربي
      </Link>
    </div>
  );
}
