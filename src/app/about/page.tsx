import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureImages } from "@/content/architecture";
import { corridors, practiceAreas } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Businer is a corporate legal consultancy focused on businesses, transactions and long-term growth, with an international and Indian business focus.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Businer" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Businer"
        title="A clearer perspective on complex business matters."
        lead="Businer is a corporate legal consultancy focused on businesses, transactions and long-term growth."
        photo={architectureImages.about}
      >
        <ButtonLink href="/contact" arrow>
          Request a Consultation
        </ButtonLink>
        <ButtonLink href="/approach" variant="secondary">
          Our Approach
        </ButtonLink>
      </PageHero>

      {/* FIRM INTRODUCTION ---------------------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal variant="up">
              <span className="eyebrow">The firm</span>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <h2 className="h3 mt-5 max-w-xs text-[1.35rem] leading-snug">
                Legal counsel built around business decisions.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal variant="up" delay={120}>
              <p className="max-w-2xl text-[1.35rem] font-medium leading-[1.5] tracking-[-0.015em] text-navy sm:text-[1.5rem]">
                Businer advises businesses on the legal questions that sit
                behind commercial decisions — acquisitions and investments,
                compliance obligations, governance, and the agreements that
                define how a business operates.
              </p>
            </Reveal>
            <div className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
              <Reveal variant="up" delay={160}>
                <p className="body">
                  Our work is built around a simple idea: that legal advice
                  should make a decision clearer rather than more complicated.
                  We translate regulatory complexity into defined options, with
                  the risks stated plainly.
                </p>
              </Reveal>
              <Reveal variant="up" delay={200}>
                <p className="body">
                  We act for businesses at different stages of growth, from
                  first market entry to complex cross-border transactions, and
                  we stay involved where a matter requires continuity beyond a
                  single deal.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL & INDIAN FOCUS ----------------------------------- */}
      <section className="section border-y border-line bg-mist">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Focus"
              title="An international and Indian business focus."
              intro="Our practice is organised around how businesses actually move across borders — into India, out of India, and between jurisdictions."
            />
            <div className="mt-8">
              <ArrowLink href="/services/international-ma">
                Explore international M&A
              </ArrowLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line">
              {corridors.map((corridor, i) => (
                <Reveal
                  key={corridor.title}
                  variant="up"
                  delay={i * 80}
                  className="bg-paper"
                >
                  <div className="grid grid-cols-[auto,1fr] gap-4 p-5 sm:gap-6 sm:p-6">
                    <span className="font-display text-[0.75rem] font-medium tracking-[0.12em] text-brand">
                      {corridor.index}
                    </span>
                    <div>
                      <h3 className="text-[1rem] font-semibold text-navy">
                        {corridor.title}
                      </h3>
                      <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">
                        {corridor.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE AREAS OF EXPERTISE ---------------------------------------- */}
      <section className="section">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Expertise"
            title="Core areas of expertise."
            intro="Three practices form the core of the firm, supported by specialists in adjacent areas where a matter requires them."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {practiceAreas.map((area, i) => (
              <Reveal key={area.href} variant="depth-soft" delay={i * 90}>
                <div className="flex h-full flex-col border-t border-line-strong pt-5">
                  <span className="font-display text-[0.72rem] font-medium tracking-[0.12em] text-muted">
                    {area.index}
                  </span>
                  <h3 className="mt-4 text-[1.15rem] font-semibold text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-muted">
                    {area.description}
                  </p>
                  <div className="mt-5">
                    <ArrowLink href={area.href}>Read more</ArrowLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PHILOSOPHY --------------------------------------------- */}
      <section className="section border-y border-line bg-navy text-white">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal variant="up">
              <span className="eyebrow text-brand-tint">Working philosophy</span>
            </Reveal>
            <Reveal variant="up" delay={80}>
              <h2 className="h2 mt-4 max-w-md text-white">
                Clarity is the point.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal variant="up" delay={120}>
              <p className="max-w-xl text-[1.05rem] leading-relaxed text-white/70">
                Legal advice should make a decision clearer, not more
                complicated. We work to reduce a matter to the questions that
                actually matter, set out the options, and state the risks
                honestly — so that business judgment is informed rather than
                overridden.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                {
                  title: "Commercial judgment",
                  body: "Advice framed around the commercial objective, not only the legal instrument.",
                },
                {
                  title: "Continuity",
                  body: "One team across a transaction and, where needed, beyond closing.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-navy p-5 sm:p-6">
                  <h3 className="text-[0.95rem] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-white/60">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SENIOR ATTENTION & COORDINATION -------------------------------- */}
      <section className="section">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="How we work"
              title="Senior attention, coordinated across borders."
              intro="Our engagements are partner-led. Where a matter spans jurisdictions, we coordinate overseas counsel so that the client has one accountable team and a single commercial view."
            />
            <div className="mt-8">
              <FeatureGrid
                items={[
                  {
                    title: "Partner-led matters",
                    description:
                      "The partner who takes your instruction stays on the matter through to completion.",
                  },
                  {
                    title: "Cross-border coordination",
                    description:
                      "We work alongside overseas counsel while keeping Indian regulatory requirements clearly in view.",
                  },
                ]}
              />
            </div>
          </div>

          <Reveal variant="clip" delay={120} className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-line bg-mist-2">
              <Image
                src={architectureImages.aboutDetail.src}
                alt={architectureImages.aboutDetail.alt}
                fill
                placeholder="blur"
                blurDataURL={architectureImages.aboutDetail.blurDataURL}
                sizes="(min-width: 1024px) 42vw, 100vw"
                quality={85}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 h-px w-12 bg-white/70"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ConsultationCta
        title="Speak to our team."
        body="Whether you are entering India, expanding overseas or managing a cross-border matter, we can help you define the next step."
        secondaryLabel="See our services"
        secondaryHref="/services/international-ma"
      />
    </>
  );
}
