import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function ConsultationCta({
  eyebrow = "Consultation",
  title = "Speak to our team.",
  body = "Tell us about your matter. A partner will review your enquiry and respond directly, with scope and next steps agreed before any engagement.",
  secondaryLabel = "View our approach",
  secondaryHref = "/approach",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
            maskImage:
              "radial-gradient(circle at 78% 50%, #000, transparent 70%)",
          }}
        />
        <div className="absolute -right-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute right-10 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <svg
          className="absolute -bottom-10 right-0 h-[280px] w-[420px] text-white/[0.08]"
          viewBox="0 0 420 280"
          fill="none"
        >
          <path
            d="M40 280 40 90 160 46 280 90 280 280M160 46 160 280M40 130 280 130M70 280 70 90"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M290 280 290 150 370 120 370 280M290 190 370 190"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container-wide relative grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-20">
        <div className="lg:col-span-7">
          <Reveal variant="up">
            <span className="eyebrow text-brand-tint">{eyebrow}</span>
          </Reveal>
          <Reveal variant="up" delay={70}>
            <h2 className="h2 mt-4 text-white">{title}</h2>
          </Reveal>
          <Reveal variant="up" delay={130}>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/65">
              {body}
            </p>
          </Reveal>
        </div>
        <Reveal variant="up" delay={160} className="lg:col-span-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <ButtonLink href="/contact" size="lg" arrow>
              Request a Consultation
            </ButtonLink>
            <ButtonLink
              href={secondaryHref}
              size="lg"
              variant="quiet"
            >
              {secondaryLabel}
            </ButtonLink>
          </div>
          <p className="mt-4 text-[0.72rem] leading-relaxed text-white/65 lg:text-right">
            Enquiries are treated as confidential. A partner responds directly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
