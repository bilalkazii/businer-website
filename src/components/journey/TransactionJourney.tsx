"use client";

import { useEffect, useRef, useState } from "react";
import { StageVisual } from "@/components/journey/StageVisual";
import { journeyStages } from "@/content/journey";
import { cn } from "@/lib/utils";

export function TransactionJourney() {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const mobileFillRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(
      list.querySelectorAll<HTMLElement>("[data-stage]"),
    );
    let raf = 0;
    let last = -1;

    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;

      const raw = (vh * 0.5 - rect.top) / Math.max(rect.height, 1);
      const progress = Math.min(1, Math.max(0, raw));

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }
      if (mobileFillRef.current) {
        mobileFillRef.current.style.transform = `scaleX(${progress})`;
      }

      const focus = vh * 0.44;
      let index = 0;
      for (let i = 0; i < items.length; i += 1) {
        if (items[i].getBoundingClientRect().top <= focus) index = i;
      }

      if (index !== last) {
        last = index;
        setActive(index);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="container-wide">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Persistent desktop progress indicator */}
        <div className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-[104px]">
            <div className="rounded-[4px] border border-line bg-paper p-7 shadow-[0_1px_2px_rgba(10,27,46,0.03)]">
              <div className="flex items-center justify-between">
                <span className="eyebrow-plain">Transaction progress</span>
                <span className="font-display text-[0.72rem] font-medium tracking-[0.08em] text-muted">
                  <span className="text-brand">
                    {String(active + 1).padStart(2, "0")}
                  </span>{" "}
                  / 05
                </span>
              </div>

              <h2
                aria-live="polite"
                className="mt-4 min-h-[2.6em] text-[1.25rem] font-semibold leading-snug text-navy transition-opacity duration-300"
              >
                {journeyStages[active].title}
              </h2>

              <div className="relative mt-7">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong"
                />
                <span
                  ref={fillRef}
                  aria-hidden="true"
                  className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-brand shadow-[0_0_10px_rgba(33,86,232,0.45)] transition-transform duration-150 ease-out"
                  style={{ transform: "scaleY(0)" }}
                />
                <ul className="flex flex-col">
                  {journeyStages.map((stage, i) => {
                    const isActive = i === active;
                    const isDone = i <= active;
                    return (
                      <li key={stage.id}>
                        <a
                          href={`#stage-${stage.id}`}
                          aria-current={isActive ? "step" : undefined}
                          className="group relative flex items-center gap-3 py-2 pl-5 text-[0.82rem]"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute left-0 top-1/2 flex h-3 w-3 -translate-y-1/2 items-center justify-center rounded-full border bg-paper transition-colors duration-300",
                              isDone ? "border-brand" : "border-line-strong",
                              isActive && "ring-4 ring-brand/10",
                            )}
                          >
                            <span
                              className={cn(
                                "h-1 w-1 rounded-full transition-colors duration-300",
                                isDone ? "bg-brand" : "bg-line-strong",
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              "font-display text-[0.68rem] font-medium tracking-[0.08em] transition-colors",
                              isActive ? "text-brand" : "text-muted",
                            )}
                          >
                            {stage.number}
                          </span>
                          <span
                            className={cn(
                              "truncate transition-colors duration-300",
                              isActive
                                ? "font-medium text-navy"
                                : "text-muted group-hover:text-navy",
                            )}
                          >
                            {stage.title}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="mt-6 border-t border-line pt-4 text-[0.7rem] leading-relaxed text-muted">
                Scroll to move through the sequence, or select a stage.
              </p>
            </div>
          </div>
        </div>

        {/* Stages */}
        <div className="lg:col-span-8">
          {/* Compact sticky progress for mobile */}
          <div className="sticky top-[72px] z-20 -mx-[var(--gutter)] mb-2 border-y border-line bg-mist/95 px-[var(--gutter)] py-3 backdrop-blur lg:hidden">
            <div className="flex items-baseline justify-between gap-4">
              <span className="eyebrow-plain whitespace-nowrap">
                Stage {String(active + 1).padStart(2, "0")} / 05
              </span>
              <span className="truncate text-right text-[0.78rem] font-medium text-navy transition-opacity duration-300">
                {journeyStages[active].title}
              </span>
            </div>
            <div className="mt-2.5 h-px w-full overflow-hidden bg-line-strong">
              <span
                ref={mobileFillRef}
                className="block h-px w-full origin-left bg-brand transition-transform duration-150 ease-out"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>

          <ol ref={listRef}>
            {journeyStages.map((stage, i) => (
              <li
                key={stage.id}
                id={`stage-${stage.id}`}
                data-stage={i}
                className={cn(
                  "relative scroll-mt-[132px] border-t border-line py-10 first:border-t-0 first:pt-6 lg:py-14",
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-8 select-none font-display text-[3.5rem] font-semibold leading-none text-navy/[0.045] lg:text-[4.5rem]"
                >
                  {stage.number}
                </span>
                <div className="relative grid gap-8 md:grid-cols-2 md:items-center md:gap-10">
                  <div>
                    <span className="eyebrow">Stage {stage.number}</span>
                    <h2 className="h2 mt-4 text-[1.6rem] sm:text-[2rem]">
                      {stage.title}
                    </h2>
                    <p className="mt-4 text-[1rem] font-medium leading-relaxed text-navy/80">
                      {stage.summary}
                    </p>
                    <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
                      {stage.detail}
                    </p>
                  </div>
                  <StageVisual index={i} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
