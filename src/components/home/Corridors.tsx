import { Reveal } from "@/components/motion/Reveal";
import { corridors } from "@/content/site";

export function Corridors() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-3">
      {corridors.map((corridor, i) => (
        <Reveal
          key={corridor.title}
          variant="up"
          delay={i * 90}
          className="group bg-paper"
        >
          <article className="flex h-full flex-col p-6 transition-colors duration-500 hover:bg-mist/60 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-display text-[0.78rem] font-medium tracking-[0.12em] text-brand">
                {corridor.index}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-line-strong transition-all duration-500 group-hover:w-16 group-hover:bg-brand/60"
              />
            </div>
            <h3 className="h3 mt-10 text-[1.2rem]">{corridor.title}</h3>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
              {corridor.description}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
