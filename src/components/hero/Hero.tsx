"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { architectureImages } from "@/content/architecture";

/**
 * Cinematic architectural hero.
 *
 * One photograph is used for every state — initial poster, loaded hero,
 * reduced motion, no-JS and mobile — so there is no fallback composition
 * change. Depth comes from the image itself plus a foreground facade layer,
 * a responsive atmospheric veil and independent scroll transforms on the
 * media, foreground, veil and copy.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const image = architectureImages.hero;
  const detail = architectureImages.heroDetail;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = root.current;
    if (!hero) return;

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        const media = hero.querySelector("[data-hero-media]");
        const foreground = hero.querySelector("[data-hero-detail]");
        const copy = hero.querySelector("[data-hero-copy]");
        const veil = hero.querySelector("[data-hero-veil]");
        const desktop = window.matchMedia("(min-width: 1024px)").matches;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });

        timeline.to(
          media,
          { scale: 1.12, yPercent: 4.5, ease: "none" },
          0,
        );
        if (foreground) {
          timeline.to(
            foreground,
            { scale: 1.16, yPercent: -7, ease: "none" },
            0,
          );
        }
        if (copy) {
          timeline.to(
            copy,
            { yPercent: -12, opacity: desktop ? 0.12 : 1, ease: "none" },
            0,
          );
        }
        if (veil) {
          timeline.to(veil, { opacity: 0.62, ease: "none" }, 0);
        }
      }, hero);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      data-hero
      className="relative isolate overflow-hidden bg-paper"
    >
      {/* Photograph — same asset for poster/loaded/mobile/reduced/no-JS */}
      <div className="absolute inset-0 z-0">
        <div className="hero-image-in absolute inset-0">
          <div data-hero-media className="absolute inset-0 will-change-transform">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="100vw"
              quality={85}
              className="object-cover object-[64%_38%] lg:object-[58%_42%]"
            />
          </div>
        </div>

        {/* Foreground facade layer for parallax depth */}
        <div
          data-hero-detail
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[30%] will-change-transform [mask-image:linear-gradient(to_right,transparent,#000_55%)] lg:block"
        >
          <Image
            src={detail.src}
            alt=""
            fill
            placeholder="blur"
            blurDataURL={detail.blurDataURL}
            sizes="30vw"
            quality={78}
            className="object-cover object-right opacity-30 mix-blend-soft-light"
          />
        </div>
      </div>

      {/* Atmospheric legibility veil (responsive) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_34%,rgba(255,255,255,0.98)_46%,rgba(255,255,255,0.92)_56%,rgba(255,255,255,0.78)_64%,rgba(255,255,255,0.42)_74%,transparent_86%)] lg:bg-[linear-gradient(90deg,#ffffff_0%,rgba(255,255,255,0.98)_26%,rgba(255,255,255,0.93)_38%,rgba(255,255,255,0.62)_50%,rgba(255,255,255,0.2)_62%,transparent_72%)]"
      />

      {/* Scroll veil — whitens toward the next section, never to a void */}
      <div
        data-hero-veil
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-white opacity-0"
      />

      <div className="container-wide relative z-20">
        <div
          data-hero-copy
          className="flex min-h-[calc(100svh-72px)] max-w-[620px] flex-col justify-center py-12 sm:py-16 lg:py-24"
        >
          <span
            className="eyebrow hero-rise"
            style={{ animationDelay: "20ms" }}
          >
            Corporate legal consultants
          </span>

          <h1
            className="display-xl hero-rise mt-6 max-w-[15ch]"
            style={{ animationDelay: "100ms" }}
          >
            Strategic legal counsel for businesses at every stage.
          </h1>

          <p
            className="lead hero-rise mt-6 max-w-lg"
            style={{ animationDelay: "240ms" }}
          >
            Transactions, compliance and corporate advisory with a
            cross-border perspective.
          </p>

          <div
            className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:w-full sm:[&>a]:w-auto"
            style={{ animationDelay: "360ms" }}
          >
            <ButtonLink href="/contact" size="lg" arrow>
              Request a Consultation
            </ButtonLink>
            <ButtonLink href="#services" size="lg" variant="secondary">
              View Services
            </ButtonLink>
          </div>

          <dl
            className="hero-rise mt-12 hidden max-w-md grid-cols-3 gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid"
            style={{ animationDelay: "480ms" }}
          >
            {[
              ["Inbound & outbound", "India focus"],
              ["Cross-border", "One accountable team"],
              ["Senior-led", "Partner attention"],
            ].map(([term, detailText]) => (
              <div key={term} className="flex flex-col gap-0.5">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
                  {term}
                </dt>
                <dd className="text-[0.72rem] text-muted">{detailText}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Bottom blend into the white content below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-24 bg-gradient-to-b from-transparent to-paper"
      />
    </section>
  );
}
