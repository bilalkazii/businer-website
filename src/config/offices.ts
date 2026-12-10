export type Office = {
  city: string;
  focus: string;
  /** Street address is intentionally null until verified production details exist. */
  address: string | null;
};

export const offices: Office[] = [
  {
    city: "Gulbarga",
    focus: "Regional Operations",
    address: null,
  },
  {
    city: "Latur",
    focus: "Headquarters",
    address: null,
  },
  {
    city: "Hyderabad",
    focus: "Business Development",
    address: null,
  },
  {
    city: "Bengaluru",
    focus: "Technology & Innovation",
    address: null,
  },
];
