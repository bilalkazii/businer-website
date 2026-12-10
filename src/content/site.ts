export type Corridor = {
  title: string;
  description: string;
  index: string;
};

export const corridors: Corridor[] = [
  {
    index: "01",
    title: "Inbound into India",
    description:
      "Structuring and regulatory guidance for international businesses establishing, acquiring or investing in India.",
  },
  {
    index: "02",
    title: "Outbound from India",
    description:
      "Support for Indian businesses expanding overseas, acquiring abroad and contracting across borders.",
  },
  {
    index: "03",
    title: "Cross-border transactions",
    description:
      "Coordinated execution across jurisdictions, with one accountable team and a single commercial view.",
  },
];

export type PracticeArea = {
  index: string;
  title: string;
  description: string;
  href: string;
};

export const practiceAreas: PracticeArea[] = [
  {
    index: "01",
    title: "International M&A",
    description:
      "Acquisitions, mergers, demergers and joint ventures, from structuring through to closing.",
    href: "/services/international-ma",
  },
  {
    index: "02",
    title: "Corporate Retainers",
    description:
      "A standing legal partner for day-to-day advisory, contracts, governance and compliance.",
    href: "/services/corporate-retainers",
  },
  {
    index: "03",
    title: "Other Corporate Services",
    description:
      "Incorporation, financing, restructuring and regulatory support as specific needs arise.",
    href: "/services/other-corporate-services",
  },
];

export type ValuePoint = {
  title: string;
  description: string;
};

export const whyBusiner: ValuePoint[] = [
  {
    title: "Senior attention",
    description:
      "Partners work on your matter directly, with continuity from first call to closing.",
  },
  {
    title: "Cross-border fluency",
    description:
      "We coordinate with overseas counsel while keeping Indian regulatory clarity in view.",
  },
  {
    title: "Plain advice",
    description:
      "Clear recommendations, with the risks and trade-offs stated rather than buried.",
  },
  {
    title: "Confidential by default",
    description:
      "Strict information controls and clean conflict checks on every engagement.",
  },
];

export const consultationPoints: string[] = [
  "A partner reviews your enquiry and responds directly.",
  "We confirm scope, conflicts and next steps before any engagement.",
  "Matters are handled on defined terms, with no open-ended mandates.",
];
