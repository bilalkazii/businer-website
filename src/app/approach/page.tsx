import type { Metadata } from "next";
import { TransactionJourney } from "@/components/journey/TransactionJourney";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "The Businer transaction journey — scope and structure, diligence, negotiation and documentation, approvals and closing, and integration support.",
  alternates: { canonical: "/approach" },
  openGraph: { url: "/approach", title: "Our Approach — Businer" },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        title="A clear sequence, with one team accountable at every stage."
        lead="Transactions are complex, but they need not be opaque. We make the journey visible — the stages, the approvals and the decisions — so that progress is always clear."
      >
        <ButtonLink href="/contact" arrow>
          Request a Consultation
        </ButtonLink>
        <ButtonLink href="/services/international-ma" variant="secondary">
          International M&A
        </ButtonLink>
      </PageHero>

      {/* INTRO ----------------------------------------------------------- */}
      <section className="section-tight">
        <div className="container-wide grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <p className="max-w-2xl text-[1.2rem] font-medium leading-[1.55] tracking-[-0.015em] text-navy sm:text-[1.35rem]">
                Five stages structure every transaction we run. They are not
                rigid steps to be ticked off, but a consistent way of keeping
                commercial priorities, regulatory requirements and timelines in
                view at once.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal variant="up" delay={120}>
              <p className="body">
                As you move through the journey below, the progress indicator
                tracks the active stage. Each stage sets out what happens, and
                what the client can expect to have decided before the next
                begins.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* IMMERSIVE JOURNEY ---------------------------------------------- */}
      <section className="section border-y border-line bg-mist">
        <div className="container-wide">
          <SectionHeading
            align="split"
            eyebrow="The transaction journey"
            title="From first scope to post-closing support."
            intro="Scroll through the five stages, or select a stage from the progress panel."
            action={
              <ArrowLink href="/services/international-ma">
                M&A capabilities
              </ArrowLink>
            }
          />
        </div>
        <div className="mt-12">
          <TransactionJourney />
        </div>
      </section>

      {/* WHAT REMAINS CONSTANT ------------------------------------------ */}
      <section className="section">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Throughout"
              title="What stays constant."
              intro="Whichever stage a matter is at, the same commitments apply."
            />
            <div className="mt-8">
              <ArrowLink href="/about">About the firm</ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <FeatureGrid
              columns={3}
              items={[
                {
                  title: "Defined scope",
                  description:
                    "Responsibilities, deliverables and fees agreed in writing before work begins.",
                },
                {
                  title: "One accountable team",
                  description:
                    "A consistent team, with the partner who takes your instruction staying on the matter.",
                },
                {
                  title: "Regulatory clarity",
                  description:
                    "Approvals mapped early, so that structuring and timing reflect the realistic pathway.",
                },
              ]}
            />
            <div className="mt-8 rounded-[4px] border border-line bg-mist/60 p-5">
              <p className="text-[0.8rem] leading-relaxed text-muted">
                All engagements are subject to a conflicts check. Timelines
                depend on the matter, the jurisdictions involved and the
                approving authorities, and are confirmed once scope is agreed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Start at stage one."
        body="Tell us about your matter and we will help define the objective, the regulatory path and a realistic timeline."
        secondaryLabel="Contact the team"
        secondaryHref="/contact"
      />
    </>
  );
}
