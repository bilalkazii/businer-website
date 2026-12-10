import type { Metadata } from "next";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { offices } from "@/config/offices";
import { legalDisclaimer, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak to Businer about a transaction, corporate retainer or specific corporate legal matter. Consultation enquiries are treated as confidential.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact — Businer" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak to our team."
        lead="Tell us about your matter. Consultation enquiries are treated as confidential, and a partner will review your message directly."
      />

      <section className="pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <EnquiryForm />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col gap-6 lg:sticky lg:top-[104px]">
              {/* Direct contact — rendered only when configured */}
              {(siteConfig.email.configured || siteConfig.phone.configured) && (
                <div className="rounded-[4px] border border-line bg-paper p-6">
                  <h2 className="eyebrow-plain">Direct contact</h2>
                  <div className="mt-4 flex flex-col gap-4">
                    {siteConfig.email.configured && (
                      <div className="flex flex-col gap-1">
                        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                          Email
                        </span>
                        <a
                          href={`mailto:${siteConfig.email.value}`}
                          className="text-[0.9rem] text-navy underline-offset-4 hover:text-brand hover:underline"
                        >
                          {siteConfig.email.value}
                        </a>
                      </div>
                    )}
                    {siteConfig.phone.configured && (
                      <div className="flex flex-col gap-1">
                        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                          Telephone
                        </span>
                        <a
                          href={`tel:${siteConfig.phone.value.replace(/\s+/g, "")}`}
                          className="text-[0.9rem] text-navy underline-offset-4 hover:text-brand hover:underline"
                        >
                          {siteConfig.phone.value}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Offices */}
              <div className="rounded-[4px] border border-line bg-paper p-6">
                <h2 className="eyebrow-plain">Offices</h2>
                <ul className="mt-4 flex flex-col">
                  {offices.map((office) => (
                    <li
                      key={office.city}
                      className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0"
                    >
                      <p className="text-[0.95rem] font-medium text-navy">
                        {office.city}
                      </p>
                      <p className="mt-0.5 text-[0.75rem] text-muted">
                        {office.focus}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-[0.7rem] leading-relaxed text-muted">
                  Address details are available on request.
                </p>
              </div>

              {/* Confidentiality */}
              <div className="rounded-[4px] border border-line bg-mist/70 p-6">
                <h2 className="eyebrow-plain">Confidentiality</h2>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-muted">
                  Enquiries are treated as confidential. Please do not send
                  privileged or sensitive documents until a conflicts check has
                  been completed and an engagement is confirmed.
                </p>
                <div className="mt-4">
                  <ArrowLink href="/approach">Our approach</ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEGAL ----------------------------------------------------------- */}
      <section className="section-tight border-t border-line bg-mist">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Legal"
            title="Disclaimer."
            intro="Please read this notice before relying on any information on this website."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Reveal variant="up" className="border-t border-line-strong pt-5">
              <h3 className="text-[0.85rem] font-semibold text-navy">
                Bar Council of India
              </h3>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                {legalDisclaimer.barCouncil}
              </p>
            </Reveal>
            <Reveal variant="up" delay={80} className="border-t border-line-strong pt-5">
              <h3 className="text-[0.85rem] font-semibold text-navy">
                General information
              </h3>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                {legalDisclaimer.general}
              </p>
            </Reveal>
            <Reveal variant="up" delay={160} className="border-t border-line-strong pt-5">
              <h3 className="text-[0.85rem] font-semibold text-navy">
                Offices and contact details
              </h3>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                {legalDisclaimer.offices}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
