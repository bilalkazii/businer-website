import { Reveal } from "@/components/motion/Reveal";
import { journeyStages } from "@/content/journey";

export function JourneyPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute left-4 top-4 hidden h-px w-[calc(100%-2rem)] bg-line-strong md:block"
      />
      <ol className="grid gap-8 md:grid-cols-5 md:gap-5">
        {journeyStages.map((stage, i) => (
          <li key={stage.id} className="relative">
            <Reveal variant="up" delay={i * 80}>
              <div className="relative flex gap-4 md:block">
                <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-paper font-display text-[0.72rem] font-semibold text-brand">
                  {stage.number}
                </span>
                <div className="md:mt-5">
                  <h3 className="min-h-0 text-[0.95rem] font-semibold leading-snug text-navy md:min-h-[2.7rem]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                    {stage.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
