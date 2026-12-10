"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  index: string;
  title: string;
  description: string;
  href: string;
  className?: string;
};

/**
 * Restrained perspective tilt on pointer. Rotation is capped at ~4.5deg and
 * lerped on leave; disabled for touch pointers and reduced-motion users.
 */
export function ServiceCard({
  index,
  title,
  description,
  href,
  className,
}: ServiceCardProps) {
  const inner = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const reset = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    const el = inner.current;
    if (el) {
      el.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const el = inner.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${
        (-py * 4.5).toFixed(2)
      }deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateZ(6px)`;
    });
  };

  return (
    <Link
      href={href}
      className={cn("group block outline-offset-4", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      <div
        ref={inner}
        className="relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-paper p-6 transition-[box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:border-line-strong group-hover:shadow-[0_2px_4px_rgba(10,27,46,0.05),0_30px_60px_-32px_rgba(10,27,46,0.35)] sm:p-7"
        style={{ transform: "perspective(900px)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(33,86,232,0.10),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between">
          <span className="font-display text-[0.8rem] font-medium tracking-[0.1em] text-muted">
            {index}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-line text-navy transition-colors duration-300 group-hover:border-brand/30 group-hover:bg-brand-tint group-hover:text-brand">
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <path
                d="M4 12 12 4M5.5 4H12v6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <div className="mt-12 flex flex-1 flex-col">
          <h3 className="h3 min-h-[2.6rem] text-balance">{title}</h3>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
            {description}
          </p>
          <div className="mt-auto pt-6">
            <span
              aria-hidden="true"
              className="block h-px w-8 bg-line-strong transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-14 group-hover:bg-brand"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
