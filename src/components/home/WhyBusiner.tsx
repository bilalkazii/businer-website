import { Reveal } from "@/components/motion/Reveal";
import { whyBusiner } from "@/content/site";

export function WhyBusiner() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2">
      {whyBusiner.map((point, i) => (
        <Reveal
          key={point.title}
          variant="up"
          delay={i * 80}
          className="group bg-paper"
        >
          <div className="relative flex h-full flex-col justify-between p-6 transition-colors duration-500 hover:bg-mist/60 sm:p-8">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[0.72rem] font-semibold tracking-[0.12em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[0.95rem] font-semibold text-navy">
                {point.title}
              </h3>
            </div>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-muted">
              {point.description}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
