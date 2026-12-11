export const BUDGETS = [
  "₹32,000 – ₹50,000",
  "₹50,000 – ₹1 lakh",
  "₹1 lakh – ₹3 lakh",
  "₹3 lakh – ₹5 lakh",
  "₹5 lakh – ₹10 lakh",
  "₹10 lakh – ₹20 lakh",
  "₹20 lakh+",
  "Not sure yet",
] as const;

export type ContactField = "name" | "email" | "company" | "budget" | "message";

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LINE_BREAK_RE = /[\r\n\u2028\u2029]/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function clean(value: unknown): string {
  return typeof value === "string" ? value.replace(CONTROL_RE, "").trim() : "";
}

export function validateContact(input: unknown): ValidationResult {
  const src = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const data: ContactInput = {
    name: clean(src.name),
    email: clean(src.email),
    company: clean(src.company),
    budget: clean(src.budget),
    message: clean(src.message),
  };
  const errors: ContactErrors = {};

  // Single-line fields must not carry line breaks (header injection once mail delivery exists).
  for (const field of ["name", "email", "company", "budget"] as const) {
    if (LINE_BREAK_RE.test(data[field])) errors[field] = "This field can't contain line breaks.";
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  if (data.name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  else if (data.name.length > 80) errors.name = "Name must be 80 characters or fewer.";

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email))
    errors.email = "That email address doesn't look right.";

  if (data.company.length > 100) errors.company = "Company must be 100 characters or fewer.";

  if (!(BUDGETS as readonly string[]).includes(data.budget))
    errors.budget = "Please choose a budget range.";

  if (data.message.length < 20)
    errors.message = "Tell us a little more (at least 20 characters).";
  else if (data.message.length > 3000) errors.message = "Message must be 3000 characters or fewer.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
