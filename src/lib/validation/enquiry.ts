import { serviceValues, type ServiceValue } from "@/config/enquiry";

export type EnquiryInput = {
  name: string;
  email: string;
  organization: string;
  phone: string;
  service: ServiceValue;
  message: string;
  consent: boolean;
  /** Honeypot — must remain empty. */
  website?: string;
};

export type EnquiryField = keyof Omit<EnquiryInput, "website">;

export type FieldErrors = Partial<Record<EnquiryField, string>>;

type ValidationResult =
  | { ok: true; data: EnquiryInput }
  | { ok: false; errors: FieldErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateEnquiry(raw: unknown): ValidationResult {
  const body = (raw ?? {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const name = asString(body.name);
  const email = asString(body.email);
  const organization = asString(body.organization);
  const phone = asString(body.phone);
  const service = asString(body.service);
  const message = asString(body.message);
  const consent = body.consent === true || body.consent === "true";

  if (name.length < 2) {
    errors.name = "Please enter your full name.";
  } else if (name.length > 100) {
    errors.name = "Please keep your name under 100 characters.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else if (email.length > 254) {
    errors.email = "Please enter a shorter email address.";
  }

  if (organization.length > 150) {
    errors.organization = "Please keep the organisation name under 150 characters.";
  }

  if (phone.length > 0) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 6 || digits.length > 20) {
      errors.phone = "Please enter a valid telephone number, or leave it blank.";
    }
  }

  if (!serviceValues.includes(service as ServiceValue)) {
    errors.service = "Please select the area your enquiry relates to.";
  }

  if (message.length < 20) {
    errors.message = "Please provide a little more detail (at least 20 characters).";
  } else if (message.length > 4000) {
    errors.message = "Please keep your message under 4,000 characters.";
  }

  if (!consent) {
    errors.consent = "Please confirm you understand how this enquiry is handled.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      organization,
      phone,
      service: service as ServiceValue,
      message,
      consent,
      website: asString(body.website),
    },
  };
}
