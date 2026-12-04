import { z } from "zod";

export const interestValues = [
  "software",
  "website",
  "app",
  "marketing",
  "pathhr",
  "pathpos",
  "pathcrm",
  "unsure",
] as const;

export const productValues = ["pathhr", "pathpos", "pathcrm"] as const;

const optionalText = z.string().trim().max(200);

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: optionalText,
  company: optionalText,
  interest: z.enum(interestValues),
  budget: optionalText,
  message: z.string().trim().min(1).max(4000),
  company_website: z.string().optional(),
});

export const demoSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: optionalText,
  company: optionalText,
  product: z.enum(productValues),
  size: optionalText,
  company_website: z.string().optional(),
});

export type FieldErrorCode = "required" | "email";

export function fieldErrors(error: z.ZodError): Record<string, FieldErrorCode> {
  const errors: Record<string, FieldErrorCode> = {};

  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (!key || errors[key]) continue;
    const input = "input" in issue ? issue.input : undefined;
    const hasValue = typeof input === "string" && input.trim().length > 0;
    errors[key] = key === "email" && hasValue ? "email" : "required";
  }

  return errors;
}
