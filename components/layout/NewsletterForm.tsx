"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function NewsletterForm() {
  const t = useTranslations("footer");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        {t("newsletterLabel")}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("newsletterPlaceholder")}
          className="min-h-11 flex-1 rounded-full border border-white/30 bg-transparent px-4 text-white placeholder:text-lime-light"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 font-semibold text-forest"
        >
          {t("subscribe")}
        </button>
      </div>
      {submitted ? (
        <p className="mt-3 rounded-md border border-dashed border-lime/70 px-4 py-3 text-sm text-lime-light">
          {t("newsletterPending")}
        </p>
      ) : null}
    </form>
  );
}
