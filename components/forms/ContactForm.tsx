"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitContact, type EnquiryState } from "@/app/actions/enquiry";
import { interestValues } from "@/lib/enquiry";

const initial: EnquiryState = { status: "idle" };

export function ContactForm() {
  const t = useTranslations("contact");
  const [state, action, pending] = useActionState(submitContact, initial);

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
        id="contact-name"
        name="name"
        label={t("name")}
        placeholder={t("namePlaceholder")}
        required
        autoComplete="name"
        error={state.fieldErrors?.name}
      />
      <Field
        id="contact-email"
        name="email"
        type="email"
        label={t("email")}
        placeholder={t("emailPlaceholder")}
        required
        autoComplete="email"
        error={state.fieldErrors?.email}
      />
      <Field
        id="contact-phone"
        name="phone"
        type="tel"
        label={t("phone")}
        placeholder={t("phonePlaceholder")}
        autoComplete="tel"
      />
      <Field
        id="contact-company"
        name="company"
        label={t("company")}
        placeholder={t("companyPlaceholder")}
        autoComplete="organization"
      />
      <div>
        <label htmlFor="contact-interest" className="font-semibold text-forest">
          {t("interest")}
        </label>
        <select
          id="contact-interest"
          name="interest"
          required
          defaultValue=""
          aria-invalid={state.fieldErrors?.interest ? true : undefined}
          aria-describedby={state.fieldErrors?.interest ? "contact-interest-error" : undefined}
          className="mt-2 min-h-11 w-full rounded-md border border-line bg-white px-4 text-ink"
        >
          <option value="" disabled>
            {t("interest")}
          </option>
          {interestValues.map((value) => (
            <option key={value} value={value}>
              {t(`interests.${value}`)}
            </option>
          ))}
        </select>
        {state.fieldErrors?.interest ? (
          <p id="contact-interest-error" className="mt-2 text-sm text-forest">
            {t("required")}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor="contact-budget" className="font-semibold text-forest">
          {t("budget")}
        </label>
        <select
          id="contact-budget"
          name="budget"
          defaultValue=""
          className="mt-2 min-h-11 w-full rounded-md border border-line bg-white px-4 text-ink"
        >
          <option value="">{t("budgetPlaceholder")}</option>
          <option value="unsure">{t("notSure")}</option>
        </select>
      </div>
      <Field
        id="contact-message"
        name="message"
        label={t("message")}
        placeholder={t("messagePlaceholder")}
        required
        multiline
        error={state.fieldErrors?.message}
      />
      <Honeypot />
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-forest px-5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? t("sending") : t("send")}
      </button>
      <p className="text-sm text-content">{t("privacy")}</p>
    </form>
  );
}

export function Field({
  id,
  name,
  label,
  placeholder,
  required,
  type = "text",
  autoComplete,
  error,
  multiline = false,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  error?: "required" | "email";
  multiline?: boolean;
}) {
  const t = useTranslations("contact");
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    required,
    placeholder,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: "mt-2 min-h-11 w-full rounded-md border border-line bg-white px-4 text-ink",
  };

  return (
    <div>
      <label htmlFor={id} className="font-semibold text-forest">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} className={`${shared.className} py-3`} />
      ) : (
        <input {...shared} type={type} />
      )}
      {error ? (
        <p id={errorId} className="mt-2 text-sm text-forest">
          {error === "email" ? t("invalidEmail") : t("required")}
        </p>
      ) : null}
    </div>
  );
}

function Honeypot() {
  const t = useTranslations("contact");

  return (
    <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
      <label htmlFor="company-website">{t("honeypot")}</label>
      <input id="company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
