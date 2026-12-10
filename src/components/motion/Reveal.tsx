"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { registerReveal } from "@/lib/motion/reveal";
import { cn } from "@/lib/utils";

type RevealVariant = "up" | "depth" | "depth-soft" | "clip" | "fade";

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Lightweight, accessible scroll reveal. The visible state is applied directly
 * to the DOM via a class rather than React state, so revealing never triggers a
 * re-render. Content is visible without JavaScript (see globals.css).
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      element.classList.add("is-visible");
      return;
    }

    return registerReveal(element);
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      data-reveal={variant}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={cn(className)}
    >
      {children}
    </div>
  );
}
