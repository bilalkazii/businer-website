import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  align?: "left" | "split";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "split"
          ? "lg:flex-row lg:items-end lg:justify-between"
          : undefined,
        className,
      )}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <Reveal variant="up">
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
        )}
        <Reveal variant="up" delay={70}>
          <h2 className="h2 mt-4 text-balance">{title}</h2>
        </Reveal>
        {intro && (
          <Reveal variant="up" delay={130}>
            <p className="body-lg mt-4 max-w-xl">{intro}</p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal variant="up" delay={160} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
