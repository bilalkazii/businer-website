"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { serviceOptions } from "@/config/enquiry";
import {
  validateEnquiry,
  type FieldErrors,
} from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "unconfigured" | "error";

type ApiResponse = {
  delivered?: boolean;
  code?: string;
  message?: string;
  errors?: FieldErrors;
  contactEmail?: string | null;
};

const initialValues = {
  name: "",
  email: "",
  organization: "",
  phone: "",
  service: "",
  message: "",
  consent: false,
  website: "",
};

type Values = typeof initialValues;

const inputClass =
  "h-11 w-full rounded-[3px] border border-line bg-paper px-3.5 text-[0.9rem] text-navy placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";

const errorClass = "border-red-400 focus:border-red-500 focus:ring-red-500/15";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[0.72rem] text-red-600">
      {message}
    </p>
  );
}

export function EnquiryForm() {
  const uid = useId().replace(/[:]/g, "");
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState<ApiResponse | null>(null);

  const errorCount = Object.keys(errors).length;

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key as keyof FieldErrors]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const result = validateEnquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      setFeedback(null);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const payload = (await response.json().catch(() => ({}))) as ApiResponse;

      if (response.ok && payload.delivered === true) {
        setStatus("success");
        setValues(initialValues);
        return;
      }

      if (payload.code === "validation_error" && payload.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        return;
      }

      if (payload.code === "not_configured") {
        setFeedback(payload);
        setStatus("unconfigured");
        return;
      }

      setFeedback(payload);
      setStatus("error");
    } catch {
      setFeedback({
        message:
          "A network error prevented the enquiry from being sent. Your message was not delivered.",
      });
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col justify-center rounded-[4px] border border-line bg-paper p-8"
      >
        <span className="eyebrow">Enquiry received</span>
        <h2 className="h3 mt-4 text-[1.5rem]">Thank you — your enquiry was delivered.</h2>
        <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-muted">
          A partner will review your enquiry and respond directly. If your
          matter is time-sensitive, please indicate this in any follow-up.
        </p>
        <div className="mt-8">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus("idle");
              setFeedback(null);
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const notConfiguredEmail =
    status === "unconfigured" && feedback?.contactEmail
      ? feedback.contactEmail
      : null;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-[4px] border border-line bg-paper p-6 sm:p-8"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span className="eyebrow">Consultation enquiry</span>
        <span className="text-[0.68rem] uppercase tracking-[0.12em] text-muted">
          Confidential
        </span>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mt-5 rounded-[3px] border border-red-200 bg-red-50 px-4 py-3 text-[0.8rem] text-red-700"
        >
          Please review the highlighted fields before submitting.
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            Full name <span className="text-brand">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={cn(inputClass, errors.name && errorClass)}
            placeholder="Your name"
          />
          <FieldError id={`${uid}-name-error`} message={errors.name} />
        </div>

        <div>
          <label
            htmlFor={`${uid}-org`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            Organisation
          </label>
          <input
            id={`${uid}-org`}
            name="organization"
            autoComplete="organization"
            value={values.organization}
            onChange={(e) => set("organization", e.target.value)}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={
              errors.organization ? `${uid}-org-error` : undefined
            }
            className={cn(inputClass, errors.organization && errorClass)}
            placeholder="Company name"
          />
          <FieldError id={`${uid}-org-error`} message={errors.organization} />
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            Email <span className="text-brand">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            className={cn(inputClass, errors.email && errorClass)}
            placeholder="you@company.com"
          />
          <FieldError id={`${uid}-email-error`} message={errors.email} />
        </div>

        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            Telephone
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            className={cn(inputClass, errors.phone && errorClass)}
            placeholder="Optional"
          />
          <FieldError id={`${uid}-phone-error`} message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${uid}-service`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            Area of interest <span className="text-brand">*</span>
          </label>
          <select
            id={`${uid}-service`}
            name="service"
            required
            value={values.service}
            onChange={(e) => set("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${uid}-service-error` : undefined}
            className={cn(
              inputClass,
              "appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10",
              !values.service && "text-muted",
              errors.service && errorClass,
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none'%3E%3Cpath d='M4 6l4 4 4-4' stroke='%2358697c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Select a practice area</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError id={`${uid}-service-error`} message={errors.service} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${uid}-message`}
            className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy"
          >
            How can we help? <span className="text-brand">*</span>
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? `${uid}-message-error` : `${uid}-message-hint`
            }
            className={cn(
              inputClass,
              "h-auto min-h-[132px] resize-y py-3 leading-relaxed",
              errors.message && errorClass,
            )}
            placeholder="Outline the matter, the jurisdictions involved and the timeframe."
          />
          <div className="mt-1.5 flex items-center justify-between gap-4">
            <FieldError id={`${uid}-message-error`} message={errors.message} />
            <span
              id={`${uid}-message-hint`}
              className="ml-auto text-[0.68rem] text-muted"
            >
              {values.message.length}/4000
            </span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-line-strong text-brand accent-[#2156e8] focus:ring-brand/30"
            />
            <span className="text-[0.78rem] leading-relaxed text-muted">
              I understand that submitting this form does not create an
              advocate–client relationship, and I consent to Businer contacting
              me about this enquiry.
            </span>
          </label>
          <FieldError id={`${uid}-consent-error`} message={errors.consent} />
        </div>
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      {status === "unconfigured" && (
        <div
          role="status"
          className="mt-6 rounded-[3px] border border-amber-200 bg-amber-50 px-4 py-3 text-[0.8rem] leading-relaxed text-amber-900"
        >
          <strong className="font-semibold">
            Online enquiries are temporarily unavailable.
          </strong>{" "}
          {notConfiguredEmail ? (
            <>
              Please email{" "}
              <a
                className="underline underline-offset-2"
                href={`mailto:${notConfiguredEmail}`}
              >
                {notConfiguredEmail}
              </a>{" "}
              and a member of the team will respond.
            </>
          ) : (
            "Please try again later."
          )}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-[3px] border border-red-200 bg-red-50 px-4 py-3 text-[0.8rem] leading-relaxed text-red-700"
        >
          {feedback?.message ??
            "The enquiry could not be sent. No message was delivered."}
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[0.7rem] leading-relaxed text-muted">
          Your details are used only to respond to this enquiry.
        </p>
        <Button
          type="submit"
          size="lg"
          arrow
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Submit Enquiry"}
        </Button>
      </div>
    </form>
  );
}
