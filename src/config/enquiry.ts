export const serviceOptions = [
  { value: "international-ma", label: "International M&A" },
  { value: "corporate-retainers", label: "Corporate Retainers" },
  { value: "other-corporate-services", label: "Other Corporate Services" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type ServiceValue = (typeof serviceOptions)[number]["value"];

export const serviceValues = serviceOptions.map((option) => option.value);

export function serviceLabel(value: string): string {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}
