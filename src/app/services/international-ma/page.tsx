import type { Metadata } from "next";
import { JourneySteps } from "@/components/journey/JourneySteps";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { PageHero } from "@/components/ui/PageHero";
import { ScopeList } from "@/components/ui/ScopeList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureImages } from "@/content/architecture";

export const metadata: Metadata = {
  title: "International M&A",
  description:
    "International mergers and acquisitions counsel — acquisitions, demergers, legal due diligence, transaction documents, FEMA, RBI and CCI approvals, and joint ventures.",
  alternates: { canonical: "/services/international-ma" },
  openGraph: {
    url: "/services/international-ma",
    title: "International M&A — Businer",
  },
};

const capabilities = [
  {
    title: "Acquisitions, mergers and demergers",
    description:
      "Buy-side and sell-side transactions, including mergers, demergers and business transfers, structured around the commercial objective.",
  },
  {
    title: "Legal due diligence",
    description:
      "Target contracts, corporate records, liabilities and compliance reviewed and prioritised into findings that shape negotiation.",
  },
  {
    title: "Share and asset purchase agreements",
    description:
      "Drafting and negotiation of share purchase, asset purchase and the related documents that hold a transaction together.",
  },
  {
    title: "FEMA, RBI and CCI approvals",
    description:
      "Regulatory filings and approvals, including foreign exchange, central bank and competition requirements.",
  },
  {
    title: "Joint ventures and strategic alliances",
    description:
      "Structuring, documentation and governance for joint ventures and strategic collaborations.",
  },
];

export default function InternationalMaPage() {
  return (
    <>
      <PageHero
        eyebrow="International M&A"
        title="Navigate complex transactions with clarity."
        photo={architectureImages.ma}
        lead="End-to-end counsel on acquisitions, mergers and cross-border investment — from structuring through to closing."
      >
        <ButtonLink href="/contact" arrow>
          Request a Consultation
        </ButtonLink>
        <ButtonLink href="/approach" variant="secondary">
          See the transaction journey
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
                Transactions are commercial before they are legal.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal variant="up" delay={120}>
              <p className="max-w-2xl text-[1.25rem] font-medium leading-[1.55] tracking-[-0.015em] text-navy sm:text-[1.4rem]">
                Cross-border M&A succeeds when legal structuring, regulatory
                approval and commercial negotiation move together.
              </p>
            </Reveal>
            <div className="mt-7 grid max-w-2xl gap-6 sm:grid-cols-2">
              <Reveal variant="up" delay={160}>
                <p className="body">
                  We advise on inbound and outbound transactions, working with
                  businesses and their advisers to structure a deal that is both
                  commercially sound and capable of receiving the approvals it
                  needs.
                </p>
              </Reveal>
              <Reveal variant="up" delay={200}>
                <p className="body">
                  Where a transaction spans jurisdictions, we coordinate
                  alongside overseas counsel, so that the client keeps one
                  accountable team and a consistent view of risk.
                </p>
              </Reveal>
            </div>
            <div className="mt-8">
              <ArrowLink href="/approach">How we run a transaction</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES ---------------------------------------------------- */}
      <section className="section border-y border-line bg-mist">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What we cover"
            title="The full transaction, one sequence."
            intro="Each element below is delivered as part of an integrated engagement, with scope and responsibilities agreed in advance."
          />
          <div className="mt-12">
            <ScopeList items={capabilities} />
          </div>
        </div>
      </section>

      {/* FIVE-STAGE JOURNEY --------------------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Transaction journey"
              title="Five stages, one accountable team."
              intro="A consistent sequence for every transaction, with progress visible to the client at each stage."
            />
            <div className="mt-8 hidden lg:block">
              <ButtonLink href="/contact" arrow>
                Start a conversation
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <JourneySteps />
            <div className="mt-8 border-t border-line pt-6">
              <p className="max-w-xl text-[0.8rem] leading-relaxed text-muted">
                Every engagement is subject to a conflicts check and an agreed
                scope of work. Timelines and responsibilities are confirmed in
                writing before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Discuss your transaction."
        body="Share the outline of your matter and a partner will respond directly to discuss structure, approvals and next steps."
        secondaryLabel="Other corporate services"
        secondaryHref="/services/other-corporate-services"
      />
    </>
  );
}
