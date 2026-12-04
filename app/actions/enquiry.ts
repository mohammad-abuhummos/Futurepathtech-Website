"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { contactSchema, demoSchema, fieldErrors, type FieldErrorCode } from "@/lib/enquiry";
import { allowRequest } from "@/lib/rate-limit";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  fieldErrors?: Record<string, FieldErrorCode>;
};

async function clientKey() {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headerList.get("x-real-ip") || "local";
}

async function sendEmail(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "info@futurepathtech.dev";
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) return false;

  const resend = new Resend(apiKey);
  const result = await resend.emails.send({ from, to, subject, text });
  return !result.error;
}

export async function submitContact(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    company: formData.get("company") ?? "",
    interest: formData.get("interest"),
    budget: formData.get("budget") ?? "",
    message: formData.get("message"),
    company_website: String(formData.get("company_website") ?? ""),
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors(parsed.error) };
  }

  if (parsed.data.company_website) return { status: "success" };
  if (!(await allowRequest(`contact:${await clientKey()}`))) return { status: "error" };

  const { name, email, phone, company, interest, budget, message } = parsed.data;
  const sent = await sendEmail(
    `Project enquiry from ${name}`,
    [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "-"}`, `Company: ${company || "-"}`, `Interest: ${interest}`, `Budget: ${budget || "-"}`, "", message].join("\n"),
  );

  return sent ? { status: "success" } : { status: "error" };
}

export async function submitDemo(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const parsed = demoSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    company: formData.get("company") ?? "",
    product: formData.get("product"),
    size: formData.get("size") ?? "",
    company_website: String(formData.get("company_website") ?? ""),
  });

  if (!parsed.success) {
    return { status: "error", fieldErrors: fieldErrors(parsed.error) };
  }

  if (parsed.data.company_website) return { status: "success" };
  if (!(await allowRequest(`demo:${await clientKey()}`))) return { status: "error" };

  const { name, email, phone, company, product, size } = parsed.data;
  const sent = await sendEmail(
    `Demo request for ${product} from ${name}`,
    [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "-"}`, `Company: ${company || "-"}`, `Product: ${product}`, `Size: ${size || "-"}`].join("\n"),
  );

  return sent ? { status: "success" } : { status: "error" };
}
