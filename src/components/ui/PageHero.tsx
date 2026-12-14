import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { ArchitectureImage } from "@/content/architecture";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  photo,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  photo?: ArchitectureImage;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line bg-mist",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-[0.5] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
      />
      <div
        className={cn(
          "container-wide relative grid gap-10 pb-14 pt-14 sm:pt-16 lg:items-center lg:gap-8 lg:pb-20 lg:pt-20",
          photo && "lg:grid-cols-12",
        )}
      >
        <div className={cn(photo ? "lg:col-span-7" : "max-w-3xl")}>
          <Reveal variant="up">
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <h1 className="h1 mt-5 max-w-[18ch] text-balance">{title}</h1>
          </Reveal>
          {lead && (
            <Reveal variant="up" delay={160}>
              <p className="lead mt-5 max-w-xl">{lead}</p>
            </Reveal>
          )}
          {children && (
            <Reveal variant="up" delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>a]:w-full sm:[&>a]:w-auto">
                {children}
              </div>
            </Reveal>
          )}
        </div>

        {photo && (
          <Reveal variant="clip" delay={120} className="lg:col-span-5 lg:pl-6">
            <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-line bg-mist-2">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                placeholder="blur"
                blurDataURL={photo.blurDataURL}
                sizes="(min-width: 1024px) 42vw, 100vw"
                quality={85}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 h-px w-12 bg-white/70"
              />
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  );
}
