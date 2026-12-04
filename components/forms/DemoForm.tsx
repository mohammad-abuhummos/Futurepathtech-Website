"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitDemo, type EnquiryState } from "@/app/actions/enquiry";
import { productValues } from "@/lib/enquiry";
import { Field } from "./ContactForm";

const initial: EnquiryState = { status: "idle" };

export function DemoForm({ product }: { product?: string }) {
  const t = useTranslations("contact");
  const [state, action, pending] = useActionState(submitDemo, initial);
  const selected = productValues.find((value) => value === product) ?? "";

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-md bg-lime-light px-5 py-4 font-semibold text-forest">
        {t("success")}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5" noValidate>
      {state.status === "error" && !state.fieldErrors ? (
        <p role="alert" className="rounded-md border border-dashed border-forest/40 px-4 py-3 text-forest">
          {t("error")}
        </p>
      ) : null}
      <Field
        id="demo-name"
        name="name"
        label={t("name")}
        placeholder={t("namePlaceholder")}
        required
        autoComplete="name"
        error={state.fieldErrors?.name}
      />
      <Field
        id="demo-email"
        name="email"
        type="email"
        label={t("email")}
        placeholder={t("emailPlaceholder")}
        required
        autoComplete="email"
        error={state.fieldErrors?.email}
      />
      <Field
        id="demo-phone"
        name="phone"
        type="tel"
        label={t("phone")}
        placeholder={t("phonePlaceholder")}
        autoComplete="tel"
      />
      <Field
        id="demo-company"
        name="company"
        label={t("company")}
        placeholder={t("companyPlaceholder")}
        autoComplete="organization"
      />
      <div>
        <label htmlFor="demo-product" className="font-semibold text-forest">
          {t("demoProduct")}
        </label>
        <select
          id="demo-product"
          name="product"
          required
          defaultValue={selected}
          aria-invalid={state.fieldErrors?.product ? true : undefined}
          aria-describedby={state.fieldErrors?.product ? "demo-product-error" : undefined}
          className="mt-2 min-h-11 w-full rounded-md border border-line bg-white px-4"
        >
          <option value="" disabled>
            {t("demoProduct")}
          </option>
          {productValues.map((value) => (
            <option key={value} value={value}>
              {t(`interests.${value}`)}
            </option>
          ))}
        </select>
        {state.fieldErrors?.product ? (
          <p id="demo-product-error" className="mt-2 text-sm text-forest">
            {t("required")}
          </p>
        ) : null}
      </div>
      <Field
        id="demo-size"
        name="size"
        label={t("demoSize")}
        placeholder={t("demoSizePlaceholder")}
      />
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="demo-website">{t("honeypot")}</label>
        <input id="demo-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-lime px-5 font-semibold text-forest disabled:opacity-60"
      >
        {pending ? t("sending") : t("demoButton")}
      </button>
    </form>
  );
}
