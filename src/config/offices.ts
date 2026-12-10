export type Office = {
  city: string;
  focus: string;
  /** Street address is intentionally null until verified production details exist. */
  address: string | null;
};

export const offices: Office[] = [
  {
    city: "Mumbai",
    focus: "Corporate and M&A",
    address: null,
  },
  {
    city: "New Delhi",
    focus: "Regulatory and competition",
    address: null,
  },
  {
    city: "Bengaluru",
    focus: "Venture, technology and retainers",
    address: null,
  },
];
