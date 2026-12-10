export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const serviceNav: NavChild[] = [
  {
    label: "International M&A",
    href: "/services/international-ma",
    description: "End-to-end transactions, from structuring to closing.",
  },
  {
    label: "Corporate Retainers",
    href: "/services/corporate-retainers",
    description: "An ongoing legal team for day-to-day business.",
  },
  {
    label: "Other Corporate Services",
    href: "/services/other-corporate-services",
    description: "Focused support for specific corporate needs.",
  },
];

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services/international-ma", children: serviceNav },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  practice: serviceNav,
  firm: [
    { label: "About Businer", href: "/about" },
    { label: "Our Approach", href: "/approach" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const allRoutes = [
  "/",
  "/about",
  "/services/international-ma",
  "/services/corporate-retainers",
  "/services/other-corporate-services",
  "/approach",
  "/contact",
] as const;
