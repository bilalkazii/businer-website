import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/hero/Hero";
import { Corridors } from "@/components/home/Corridors";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { WhyBusiner } from "@/components/home/WhyBusiner";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ConsultationCta } from "@/components/ui/ConsultationCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { architectureImages } from "@/content/architecture";
import { practiceAreas } from "@/content/site";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Corporate Legal Consultants",
  description:
    "Businer is a corporate legal consultancy advising on transactions, compliance and corporate advisory with a cross-border perspective.",
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "International" },
  ],
  knowsAbout: [
    "International mergers and acquisitions",
    "Corporate retainers",
    "Foreign exchange and regulatory approvals",
    "Corporate governance and compliance",
    "Private equity and venture financing",
  ],
  serviceType: [
    "International M&A",
    "Corporate Retainers",
    "Other Corporate Services",
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />

      <Hero />

      {/* CORRIDORS ------------------------------------------------------- */}
      <section className="section-tight border-y border-line bg-paper">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Where we work"
            title="Three business corridors, one team."
            intro="We advise businesses moving into India, expanding out of it, and transacting across borders."
          />
          <div className="mt-10">
            <Corridors />
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS -------------------------------------------------- */}
      <section id="services" className="section">
        <div className="container-wide">
          <div className="relative mb-12 h-[150px] overflow-hidden rounded-[4px] border border-line bg-mist-2 sm:h-[200px] lg:mb-16 lg:h-[240px]">
            <Image
              src={architectureImages.hero.src}
              alt=""
              aria-hidden="true"
              fill
              placeholder="blur"
              blurDataURL={architectureImages.hero.blurDataURL}
              sizes="(min-width: 1328px) 1240px, 100vw"
              quality={80}
              className="object-cover object-[50%_38%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-navy/30 via-transparent to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-4 h-px w-12 bg-white/70"
            />
          </div>

          <SectionHeading
            align="split"
            eyebrow="Practice areas"
            title="Core expertise for corporate matters."
            intro="Three practices, led by senior counsel and supported by specialists in tax, competition, employment and regulatory law."
            action={
              <ArrowLink href="/approach">See how we work</ArrowLink>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area, i) => (
              <Reveal key={area.href} variant="depth-soft" delay={i * 90}>
                <ServiceCard
                  index={area.index}
                  title={area.title}
                  description={area.description}
                  href={area.href}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY PREVIEW ------------------------------------------------- */}
      <section className="section border-y border-line bg-mist">
        <div className="container-wide">
          <SectionHeading
            align="split"
            eyebrow="The transaction journey"
            title="How a transaction runs with Businer."
            intro="A clear sequence, with one team accountable at every stage — from first scoping to post-closing support."
            action={<ArrowLink href="/approach">Open the full journey</ArrowLink>}
          />
          <div className="mt-14">
            <JourneyPreview />
          </div>
        </div>
      </section>

      {/* WHY BUSINER ----------------------------------------------------- */}
      <section className="section">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Why Businer"
                title="Why clients choose us."
                intro="A partner-led, cross-border and commercially focused practice — built around the way businesses actually make decisions."
              />
              <div className="mt-8 hidden lg:block">
                <ArrowLink href="/about">About the firm</ArrowLink>
              </div>
            </div>
            <div className="lg:col-span-8">
              <WhyBusiner />
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Speak to our team."
        body="Tell us about your matter. A partner will review your enquiry and respond directly, with scope and next steps agreed before any engagement."
      />
    </>
  );
}
