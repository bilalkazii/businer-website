import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerNav } from "@/config/navigation";
import { offices } from "@/config/offices";
import { legalDisclaimer, siteConfig } from "@/config/site";

function ContactLine({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      {href ? (
        <a
          href={href}
          className="text-sm text-navy underline-offset-4 hover:text-brand hover:underline"
        >
          {value}
        </a>
      ) : (
        <span className="text-sm text-muted">{value}</span>
      )}
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-mist">
      <div className="container-wide py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-muted">
              Corporate legal consultants advising on transactions, compliance
              and corporate advisory with a cross-border perspective.
            </p>
            {(siteConfig.email.configured || siteConfig.phone.configured) && (
              <div className="mt-6 flex flex-col gap-3">
                {siteConfig.email.configured && (
                  <ContactLine
                    label="Email"
                    value={siteConfig.email.value}
                    href={`mailto:${siteConfig.email.value}`}
                  />
                )}
                {siteConfig.phone.configured && (
                  <ContactLine
                    label="Telephone"
                    value={siteConfig.phone.value}
                    href={`tel:${siteConfig.phone.value.replace(/\s+/g, "")}`}
                  />
                )}
              </div>
            )}
          </div>

          <nav aria-label="Practice areas" className="lg:col-span-2">
            <h2 className="eyebrow-plain">Practice</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {footerNav.practice.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-navy/80 underline-offset-4 hover:text-brand hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Firm" className="lg:col-span-2">
            <h2 className="eyebrow-plain">Firm</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {footerNav.firm.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-navy/80 underline-offset-4 hover:text-brand hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow-plain">Offices</h2>
            <ul className="mt-4 flex flex-col gap-4">
              {offices.map((office) => (
                <li key={office.city} className="flex flex-col gap-1">
                  <span className="flex items-baseline gap-2 text-sm font-medium text-navy">
                    {office.city}
                    <span className="text-[0.68rem] font-normal uppercase tracking-[0.12em] text-muted">
                      {office.focus}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.72rem] text-muted">
              Address details available on request.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-wide flex flex-col gap-5 py-7">
          <p className="max-w-4xl text-[0.72rem] leading-relaxed text-muted">
            {legalDisclaimer.barCouncil}
          </p>

          <details className="group max-w-4xl">
            <summary className="cursor-pointer list-none text-[0.72rem] font-medium text-navy underline-offset-4 hover:text-brand hover:underline">
              Legal disclaimer
              <span className="ml-1 inline-block transition-transform group-open:rotate-90">
                ›
              </span>
            </summary>
            <div className="mt-3 flex flex-col gap-2 text-[0.72rem] leading-relaxed text-muted">
              <p>{legalDisclaimer.general}</p>
              <p>{legalDisclaimer.offices}</p>
            </div>
          </details>

          <details className="group max-w-4xl">
            <summary className="cursor-pointer list-none text-[0.72rem] font-medium text-navy underline-offset-4 hover:text-brand hover:underline">
              Photography credits
              <span className="ml-1 inline-block transition-transform group-open:rotate-90">
                ›
              </span>
            </summary>
            <div className="mt-3 flex flex-col gap-1.5 text-[0.72rem] leading-relaxed text-muted">
              <p>
                “Modern Skyscrapers (or Buildings) made with glass” — Michael
                Gaida, Wikimedia Commons, CC0 1.0.
              </p>
              <p>
                “A low-angle view of two modern skyscrapers…” — Rakesh Lawaju
                (Racase), WordPress Photos, CC0 1.0.
              </p>
              <p>
                “A photograph depicting a cluster of modern high-rise
                buildings…” — Yam B Chhetri, WordPress Photos, CC0 1.0.
              </p>
            </div>
          </details>

          <div className="flex flex-col gap-2 border-t border-line pt-5 text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <p className="text-muted">Address details available on request.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
