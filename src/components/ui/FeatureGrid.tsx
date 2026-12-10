import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export type Feature = {
  title: string;
  description: string;
};

export function FeatureGrid({
  items,
  columns = 2,
  className,
}: {
  items: Feature[];
  columns?: 2 | 3;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-px overflow-hidden rounded-[4px] border border-line bg-line",
        columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((item, i) => (
        <Reveal key={item.title} variant="up" delay={i * 70} className="bg-paper">
          <div className="group flex h-full flex-col p-6 transition-colors duration-500 hover:bg-mist/60 sm:p-7">
            <span
              aria-hidden="true"
              className="mb-5 block h-px w-8 bg-line-strong transition-all duration-500 group-hover:w-12 group-hover:bg-brand"
            />
            <h3 className="min-h-[2.6rem] text-[1rem] font-semibold text-navy">{item.title}</h3>
            <p className="mt-2.5 text-[0.875rem] leading-relaxed text-muted">
              {item.description}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
