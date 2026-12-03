"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { navItems } from "@/data/nav";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close the services dropdown on outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-5 md:px-8"
      >
        <Link href="/" onClick={closeAll} aria-label={`${site.fullName}, home`}>
          <Image
            src="/brand/logo.png"
            alt={site.fullName}
            width={903}
            height={201}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.children ? (
              <li
                key={item.href}
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    className={cn(
                      "rounded-full py-2 pl-4 pr-1 text-sm font-semibold transition hover:text-brand-mid",
                      isActive(item.href) && "text-brand-mid",
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((o) => !o)}
                    className="rounded-full p-2 transition hover:text-brand-mid"
                  >
                    <CaretDown
                      size={14}
                      weight="bold"
                      className={cn("transition", servicesOpen && "rotate-180")}
                    />
                  </button>
                </div>
                {servicesOpen && (
                  <ul
                    id="services-menu"
                    className="absolute left-0 top-full w-72 rounded-3xl border border-line bg-cream p-2 shadow-[0_16px_40px_-16px_rgba(1,47,34,0.25)]"
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeAll}
                          className="block rounded-2xl px-4 py-3 transition hover:bg-brand-tint"
                        >
                          <span className="block text-sm font-semibold">
                            {child.label}
                          </span>
                          <span className="block text-sm text-ink-soft">
                            {child.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition hover:text-brand-mid",
                    isActive(item.href) && "text-brand-mid",
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <Button href={site.ctaHref} className="hidden sm:inline-flex">
            {site.ctaLabel}
          </Button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-full p-2.5 transition hover:bg-ink/5 lg:hidden"
          >
            {menuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-cream lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 md:px-8">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  onClick={closeAll}
                  className="block py-3.5 text-base font-semibold"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-3 ml-3 border-l border-line pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeAll}
                          className="block py-2 text-sm text-ink-soft"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-4">
              <Button href={site.ctaHref} size="lg" className="w-full">
                {site.ctaLabel}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
