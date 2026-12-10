export type ContactChannel = {
  value: string;
  configured: boolean;
};

const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";

export const siteConfig = {
  name: "Businer",
  legalName: "Businer Corporate Legal Consultants",
  shortDescription:
    "Corporate legal consultants advising on international M&A, corporate retainers and cross-border business.",
  description:
    "Businer is a corporate legal consultancy advising businesses on transactions, compliance and corporate advisory with a cross-border perspective.",
  url: (rawSiteUrl || "http://localhost:3000").replace(/\/+$/, ""),
  email: {
    value: rawEmail,
    configured: rawEmail.length > 0,
  } satisfies ContactChannel,
  phone: {
    value: rawPhone,
    configured: rawPhone.length > 0,
  } satisfies ContactChannel,
  officesSummary: "Mumbai Â· New Delhi Â· Bengaluru",
} as const;

export const legalDisclaimer = {
  barCouncil:
    "As per the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. This website is provided for informational purposes only and does not constitute solicitation, advertising or legal advice. By accessing this website you acknowledge that you are seeking information about Businer voluntarily, and that no advocate–client relationship is created by its use.",
  general:
    "The content on this website is general in nature and reflects the scope of our practice areas. It is not a substitute for advice on any specific matter. Any engagement is subject to a separate written agreement.",
  offices:
    "Office locations indicate the cities in which our practice is focused. Full address and direct contact details are available on request.",
} as const;
