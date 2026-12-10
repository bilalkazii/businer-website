"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { serviceNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/services/international-ma") {
    return pathname.startsWith("/services");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      mobilePanelRef.current?.querySelector<HTMLElement>("a")?.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled || mobileOpen
          ? "border-b border-line bg-paper/90 shadow-[0_1px_24px_-12px_rgba(10,27,46,0.25)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-wide flex h-[72px] items-center justify-between gap-6">
        <Logo priority />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              aria-current={
                isActive(pathname, "/services/international-ma")
                  ? "true"
                  : undefined
              }
              onClick={() => setServicesOpen((open) => !open)}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-[3px] px-3 text-[0.875rem] font-medium transition-colors",
                isActive(pathname, "/services/international-ma")
                  ? "text-brand"
                  : "text-navy/80 hover:text-navy",
              )}
            >
              Services
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-300",
                  servicesOpen && "rotate-180",
                )}
              >
                <path
                  d="M2.5 4.5 6 8l3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              id="services-menu"
              aria-hidden={!servicesOpen}
              className={cn(
                "absolute left-1/2 top-full w-[360px] -translate-x-1/2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="rounded-[4px] border border-line bg-paper p-2 shadow-[0_24px_60px_-28px_rgba(10,27,46,0.35)]">
                {serviceNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={servicesOpen ? 0 : -1}
                    onClick={closeMenus}
                    className="group flex items-start justify-between gap-4 rounded-[3px] px-3 py-3 transition-colors hover:bg-mist focus-visible:bg-mist"
                  >
                    <span>
                      <span className="block text-[0.875rem] font-medium text-navy">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[0.78rem] leading-relaxed text-muted">
                        {item.description}
                      </span>
                    </span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {[
            { label: "Approach", href: "/approach" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-9 items-center px-3 text-[0.875rem] font-medium transition-colors",
                  isActive(pathname, item.href)
                    ? "text-brand"
                    : "text-navy/80 hover:text-navy",
                )}
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact" size="sm" arrow>
            Request a Consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
          className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-[3px] text-navy lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-all duration-300",
                mobileOpen && "top-1/2 -translate-y-1/2 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 bg-current transition-all duration-300",
                mobileOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-[1.5px] w-5 bg-current transition-all duration-300",
                mobileOpen && "bottom-1/2 translate-y-1/2 -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        ref={mobilePanelRef}
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-paper lg:hidden"
      >
        <div className="container-wide flex min-h-full flex-col py-8">
          <nav aria-label="Mobile" className="flex flex-col">
            <span className="eyebrow-plain mb-3">Practice areas</span>
            {serviceNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                className="group flex items-center justify-between border-b border-line py-4 text-lg font-medium text-navy"
              >
                {item.label}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="text-brand"
                >
                  <path
                    d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}

            <div className="mt-8 flex flex-col">
              <Link
                href="/approach"
                onClick={closeMenus}
                className="border-b border-line py-4 text-lg font-medium text-navy"
              >
                Our Approach
              </Link>
              <Link
                href="/about"
                onClick={closeMenus}
                className="border-b border-line py-4 text-lg font-medium text-navy"
              >
                About Businer
              </Link>
              <Link
                href="/contact"
                onClick={closeMenus}
                className="border-b border-line py-4 text-lg font-medium text-navy"
              >
                Contact
              </Link>
            </div>
          </nav>

          <div className="mt-auto pt-10">
            <ButtonLink
              href="/contact"
              size="lg"
              arrow
              onClick={closeMenus}
              className="w-full"
            >
              Request a Consultation
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
