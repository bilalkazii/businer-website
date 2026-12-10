import { Reveal } from "@/components/motion/Reveal";

export type ScopeItem = {
  title: string;
  description: string;
};

export function ScopeList({
  items,
  startIndex = 1,
}: {
  items: ScopeItem[];
  startIndex?: number;
}) {
  return (
    <ol className="border-t border-line">
      {items.map((item, i) => (
        <li key={item.title} className="group border-b border-line">
          <Reveal variant="up" delay={Math.min(i, 4) * 60}>
            <div className="grid gap-2 py-6 transition-colors duration-300 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8">
              <span className="font-display text-[0.75rem] font-medium tracking-[0.12em] text-brand md:col-span-1">
                {String(startIndex + i).padStart(2, "0")}
              </span>
              <h3 className="text-[1.1rem] font-semibold leading-snug text-navy md:col-span-4">
                {item.title}
              </h3>
              <p className="text-[0.9rem] leading-relaxed text-muted md:col-span-6">
                {item.description}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-px w-6 justify-self-end bg-line-strong transition-all duration-500 group-hover:w-10 group-hover:bg-brand md:col-span-1 md:block"
              />
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
