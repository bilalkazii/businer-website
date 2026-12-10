import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { PageHero } from "@/components/ui/PageHero";
import { ScopeList } from "@/components/ui/ScopeList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureImages } from "@/content/architecture";

export const metadata: Metadata = {
  title: "Other Corporate Services",
  description:
    "Focused corporate legal support — company incorporation and foreign entry, private equity and venture financing, shareholder agreements, restructuring and regulatory compliance.",
  alternates: { canonical: "/services/other-corporate-services" },
  openGraph: {
    url: "/services/other-corporate-services",
    title: "Other Corporate Services — Businer",
  },
};

const services = [
  {
    title: "Company incorporation and foreign entry setup",
    description:
      "Entity structuring, incorporation and the regulatory steps for foreign businesses establishing an Indian presence.",
  },
  {
    title: "Private equity and venture financing",
    description:
      "Term sheets, investment documentation and the corporate steps that surround a financing round.",
  },
  {
    title: "Commercial and shareholder agreements",
    description:
      "Drafting and negotiation of commercial contracts, shareholder agreements and related arrangements.",
  },
  {
    title: "Restructuring and insolvency advisory",
    description:
      "Advice on reorganisations, distress and the options available under insolvency and restructuring frameworks.",
  },
  {
    title: "Employment and regulatory compliance",
    description:
      "Employment documentation, workplace obligations and the regulatory compliance that applies to a growing business.",
  },
];

export default function OtherServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Other Corporate Services"
        title="Focused expertise when business needs arise."
        photo={architectureImages.other}
        lead="Targeted corporate support for the specific matters that fall outside a transaction or a standing retainer."
      >
        <ButtonLink href="/contact" arrow>
          Request a Consultation
        </ButtonLink>
        <ButtonLink href="/services/international-ma" variant="secondary">
          International M&A
        </ButtonLink>
      </PageHero>

      {/* INTRODUCTION ---------------------------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal variant="up">
              <span className="eyebrow">Introduction</span>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <h2 className="h3 mt-5 max-w-xs text-[1.35rem] leading-snug">
                Not every matter needs a full transaction team.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal variant="up" delay={120}>
              <p className="max-w-2xl text-[1.25rem] font-medium leading-[1.55] tracking-[-0.015em] text-navy sm:text-[1.4rem]">
                Some questions call for focused expertise and a clear, defined
                answer.
              </p>
            </Reveal>
            <div className="mt-7 grid max-w-2xl gap-6 sm:grid-cols-2">
              <Reveal variant="up" delay={160}>
                <p className="body">
                  A business may need an entity established, a financing
                  documented, a shareholder arrangement reviewed or a compliance
                  question resolved — without a broader mandate.
                </p>
              </Reveal>
              <Reveal variant="up" delay={200}>
                <p className="body">
                  These engagements are scoped around the specific requirement,
                  with the same partner-led approach we bring to transactions.
                  Where a matter broadens, we can extend into a fuller
                  engagement.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SCOPE ----------------------------------------------------------- */}
      <section className="section border-y border-line bg-mist">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Capabilities"
            title="Support for matters as they arise."
            intro="A focused scope, agreed in advance, delivered by the team best suited to the question."
          />
          <div className="mt-12">
            <ScopeList items={services} />
          </div>
        </div>
      </section>

      {/* CROSS-PRACTICE -------------------------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Cross-practice capabilities"
              title="Integrated where it matters."
              intro="Where a matter touches tax, competition or sector regulation, we bring in specialists so that advice stays joined up rather than fragmented across advisers."
            />
            <div className="mt-8">
              <ArrowLink href="/approach">How we work</ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {[
                {
                  title: "Tax",
                  description:
                    "Coordination with tax specialists on structuring and transaction consequences.",
                },
                {
                  title: "Competition",
                  description:
                    "Competition and antitrust input where an approval or assessment is required.",
                },
                {
                  title: "Sector regulation",
                  description:
                    "Regulatory input where the business operates in a regulated sector.",
                },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="font-display text-[0.72rem] font-semibold tracking-[0.12em] text-brand md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[0.95rem] font-semibold text-navy md:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-[0.875rem] leading-relaxed text-muted md:col-span-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[4px] border border-line bg-mist/60 p-5">
              <p className="text-[0.8rem] leading-relaxed text-muted">
                Specialist input is coordinated within a single engagement, with
                responsibilities and scope confirmed in advance. All engagements
                remain subject to a conflicts check.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Tell us what you need."
        body="Describe the matter and we will confirm whether we are the right team, and what a focused engagement would involve."
        secondaryLabel="Corporate retainers"
        secondaryHref="/services/corporate-retainers"
      />
    </>
  );
}
