import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PageHero } from "@/components/ui/PageHero";
import { ScopeList } from "@/components/ui/ScopeList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureImages } from "@/content/architecture";

export const metadata: Metadata = {
  title: "Corporate Retainers",
  description:
    "An ongoing corporate legal partner for day-to-day advisory, contract review, board and shareholder matters, secretarial and ROC compliance, and governance reviews.",
  alternates: { canonical: "/services/corporate-retainers" },
  openGraph: {
    url: "/services/corporate-retainers",
    title: "Corporate Retainers — Businer",
  },
};

const scope = [
  {
    title: "Day-to-day advisory and contract review",
    description:
      "A standing point of contact for the commercial agreements and routine legal questions that arise in the ordinary course of business.",
  },
  {
    title: "Board and shareholder matters",
    description:
      "Support for board processes, shareholder arrangements and the governance questions that sit around them.",
  },
  {
    title: "Secretarial and ROC compliance",
    description:
      "Guidance on corporate secretarial obligations and filings, coordinated with the business and its advisers.",
  },
  {
    title: "Policy, governance and risk reviews",
    description:
      "Periodic review of policies and governance arrangements, with practical recommendations that reflect how the business operates.",
  },
];

const engagement = [
  {
    title: "Scope",
    description:
      "We agree the work covered, the team involved and the reporting rhythm the business needs.",
  },
  {
    title: "Terms",
    description:
      "Engagement terms and fees are confirmed in writing before any work begins.",
  },
  {
    title: "Review",
    description:
      "The relationship is reviewed periodically so that scope keeps pace with the business.",
  },
];

export default function CorporateRetainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Retainers"
        title="Your legal team, beyond individual transactions."
        photo={architectureImages.retainers}
        lead="An ongoing corporate legal partner for the day-to-day questions, documents and governance matters that a business faces."
      >
        <ButtonLink href="/contact" arrow>
          Request a Consultation
        </ButtonLink>
        <ButtonLink href="/approach" variant="secondary">
          Our Approach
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
                Most legal work happens between transactions.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal variant="up" delay={120}>
              <p className="max-w-2xl text-[1.25rem] font-medium leading-[1.55] tracking-[-0.015em] text-navy sm:text-[1.4rem]">
                A retainer gives the business a consistent legal team — one that
                already knows the company when a question arises.
              </p>
            </Reveal>
            <div className="mt-7 grid max-w-2xl gap-6 sm:grid-cols-2">
              <Reveal variant="up" delay={160}>
                <p className="body">
                  Contracts, board matters, compliance and governance rarely
                  arrive as discrete projects. They accumulate, and they benefit
                  from continuity rather than re-learning the business on every
                  instruction.
                </p>
              </Reveal>
              <Reveal variant="up" delay={200}>
                <p className="body">
                  A retainer is structured around that reality: an agreed scope,
                  a consistent team and a partner accountable for the
                  relationship, reviewed as the business develops.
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
            eyebrow="What a retainer covers"
            title="A steady hand on the ordinary course."
            intro="Retainer scopes are tailored to the business. The areas below are the ones most commonly included."
          />
          <div className="mt-12">
            <ScopeList items={scope} />
          </div>
        </div>
      </section>

      {/* NAMED RELATIONSHIP PARTNER ------------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Continuity"
              title="A named relationship partner."
              intro="One partner is accountable for the relationship — familiar with the business, its people and its priorities, and a consistent point of contact over time."
            />
            <div className="mt-8">
              <FeatureGrid
                items={[
                  {
                    title: "Context that carries forward",
                    description:
                      "Advice informed by the business's history and arrangements, not only the current instruction.",
                  },
                  {
                    title: "A defined team",
                    description:
                      "A consistent group of lawyers, with specialists brought in where a matter requires them.",
                  },
                ]}
              />
            </div>
            <div className="mt-8">
              <ArrowLink href="/about">About the firm</ArrowLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[4px] border border-line bg-paper p-6 sm:p-8">
              <span className="eyebrow-plain">How a retainer engagement works</span>
              <ol className="mt-6">
                {engagement.map((step, i) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[auto,1fr] gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <span className="font-display text-[0.72rem] font-semibold tracking-[0.12em] text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[0.95rem] font-semibold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-line pt-5 text-[0.75rem] leading-relaxed text-muted">
                Retainers are tailored to each business. Scope, fees and terms
                are agreed in writing; we do not publish standard pricing or
                service guarantees.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Consider a retainer."
        body="Tell us about the business and the support you need. We will discuss scope, continuity and terms before any engagement."
        secondaryLabel="International M&A"
        secondaryHref="/services/international-ma"
      />
    </>
  );
}
