import { NextResponse } from "next/server";
import { serviceLabel } from "@/config/enquiry";
import { clientKey, rateLimit } from "@/lib/security/rateLimit";
import { validateEnquiry } from "@/lib/validation/enquiry";

export const runtime = "nodejs";

type Transport = "resend" | "webhook" | null;

function resolveTransport(): Transport {
  if (
    process.env.RESEND_API_KEY?.trim() &&
    process.env.ENQUIRY_TO_EMAIL?.trim()
  ) {
    return "resend";
  }
  if (process.env.ENQUIRY_WEBHOOK_URL?.trim()) {
    return "webhook";
  }
  return null;
}

function buildText(input: {
  name: string;
  email: string;
  organization: string;
  phone: string;
  service: string;
  message: string;
}): string {
  return [
    "New consultation enquiry",
    "",
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Organisation: ${input.organization || "—"}`,
    `Telephone: ${input.phone || "—"}`,
    `Area of interest: ${serviceLabel(input.service)}`,
    "",
    "Message:",
    input.message,
  ].join("\n");
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return NextResponse.json(
      { delivered: false, code: "payload_too_large", message: "Request too large." },
      { status: 413 },
    );
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json(
          { delivered: false, code: "forbidden", message: "Request rejected." },
          { status: 403 },
        );
      }
    } catch {
      return NextResponse.json(
        { delivered: false, code: "forbidden", message: "Request rejected." },
        { status: 403 },
      );
    }
  }

  const limit = rateLimit(`enquiry:${clientKey(request)}`);
  if (!limit.ok) {
    return NextResponse.json(
      {
        delivered: false,
        code: "rate_limited",
        message: "Too many enquiries from this address. Please try again later.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, code: "invalid_request", message: "Invalid request body." },
      { status: 400 },
    );
  }

  const result = validateEnquiry(json);
  if (!result.ok) {
    return NextResponse.json(
      {
        delivered: false,
        code: "validation_error",
        message: "Please review the highlighted fields.",
        errors: result.errors,
      },
      { status: 400 },
    );
  }

  const data = result.data;

  // Honeypot — silently reject without claiming success.
  if (data.website) {
    return NextResponse.json(
      { delivered: false, code: "invalid_request", message: "Invalid request." },
      { status: 400 },
    );
  }

  const transport = resolveTransport();

  if (!transport) {
    return NextResponse.json(
      {
        delivered: false,
        code: "not_configured",
        message:
          "Online enquiries are temporarily unavailable. No message was delivered.",
        contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
      },
      { status: 503 },
    );
  }

  const text = buildText({
    name: data.name,
    email: data.email,
    organization: data.organization,
    phone: data.phone,
    service: data.service,
    message: data.message,
  });

  // Strip CR/LF from the name before it is used in a mail subject line.
  const safeName = data.name.replace(/[\r\n]+/g, " ").trim().slice(0, 80);

  try {
    if (transport === "resend") {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.ENQUIRY_FROM_EMAIL?.trim() ||
            "Businer Website <onboarding@resend.dev>",
          to: [process.env.ENQUIRY_TO_EMAIL],
          reply_to: data.email,
          subject: `Website enquiry — ${safeName}`,
          text,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            delivered: false,
            code: "delivery_failed",
            message:
              "The enquiry could not be delivered at this time. No message was sent.",
          },
          { status: 502 },
        );
      }
    } else {
      const response = await fetch(process.env.ENQUIRY_WEBHOOK_URL as string, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.ENQUIRY_WEBHOOK_SECRET
            ? { "x-businer-secret": process.env.ENQUIRY_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          source: "businer-website",
          submittedAt: new Date().toISOString(),
          ...data,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            delivered: false,
            code: "delivery_failed",
            message:
              "The enquiry could not be delivered at this time. No message was sent.",
          },
          { status: 502 },
        );
      }
    }
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        code: "delivery_failed",
        message:
          "The enquiry could not be delivered at this time. No message was sent.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    delivered: true,
    code: "delivered",
    message: "Your enquiry has been delivered.",
  });
}
