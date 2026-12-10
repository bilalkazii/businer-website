import { Reveal } from "@/components/motion/Reveal";
import { journeyStages } from "@/content/journey";

/**
 * Static vertical journey used on practice pages. The immersive, scroll-linked
 * version lives on /approach.
 */
export function JourneySteps() {
  return (
    <ol className="relative">
      <span
        aria-hidden="true"
        className="absolute bottom-4 left-[15px] top-4 w-px bg-line-strong"
      />
      {journeyStages.map((stage, i) => (
        <li key={stage.id} className="relative pb-8 last:pb-0">
          <Reveal variant="up" delay={i * 60}>
            <div className="grid grid-cols-[auto,1fr] gap-5 sm:gap-6">
              <span className="relative z-10 mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-paper font-display text-[0.7rem] font-semibold text-brand">
                {stage.number}
              </span>
              <div className="pb-1">
                <h3 className="text-[1rem] font-semibold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-[0.875rem] leading-relaxed text-muted">
                  {stage.summary}
                </p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
