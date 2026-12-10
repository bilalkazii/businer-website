export type Office = {
  city: string;
  focus: string;
  /** Street address is intentionally null until verified production details exist. */
  address: string | null;
};

export const offices: Office[] = [
  {
    city: "Gulbarga",
    address: null,
  },
  {
    city: "Latur",
    address: null,
  },
  {
    city: "Hyderabad",
    address: null,
  },
  {
    city: "Bengaluru",
    address: null,
  }];
