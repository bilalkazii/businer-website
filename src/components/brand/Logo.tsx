import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string | null;
  className?: string;
  priority?: boolean;
};

/**
 * Official Businer lockup (mark + wordmark).
 *
 * Rendered from the supplied PNG (`public/brand/logo.png`, a tight crop of
 * `logo-original.png` with transparent margins trimmed). The artwork is never
 * redrawn or recoloured. Aspect ratio is 851:241.
 */
export function Logo({ href = "/", className, priority = false }: LogoProps) {
  const image = (
    <Image
      src="/brand/logo.png"
      alt="Businer"
      width={851}
      height={241}
      priority={priority}
      unoptimized
      className={cn("h-9 w-auto select-none", className)}
    />
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="Businer — home"
      className="inline-flex shrink-0 items-center"
    >
      {image}
    </Link>
  );
}
