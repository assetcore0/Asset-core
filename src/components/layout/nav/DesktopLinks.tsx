"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Buildings, CaretDown, Key } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { isActivePath, navItems } from "@/data/nav";
import { cn } from "@/lib/cn";

const childIcons: Record<string, Icon> = {
  "/services/societies": Buildings,
  "/services/developers": Key,
};

/**
 * Desktop links (1024px and up). A pill follows the cursor between links and rests on the current page.
 * The Services item opens a card menu on hover, focus or click.
 */
export function DesktopLinks() {
  const pathname = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  const active = navItems.find((i) => isActivePath(pathname, i.href))?.href ?? null;
  const target = hover ?? active;

  // Close the services menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
      {navItems.map((item) => {
        const on = target === item.href;
        const current = active === item.href;
        const pill = on && (
          <motion.span
            layoutId="nav-pill"
            aria-hidden
            className="absolute inset-0 rounded-full bg-brand-tint"
            transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
          />
        );
        const linkClass = cn(
          "relative z-10 block py-2 text-sm font-semibold transition-colors",
          on ? "text-brand-deep" : "text-ink/80",
        );

        if (!item.children) {
          return (
            <li key={item.href} className="relative" onMouseEnter={() => setHover(item.href)}>
              {pill}
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(linkClass, "px-4")}
              >
                {item.label}
              </Link>
            </li>
          );
        }

        return (
          <li
            key={item.href}
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => {
              setHover(item.href);
              setMenuOpen(true);
            }}
            onMouseLeave={() => setMenuOpen(false)}
          >
            {pill}
            <div className="relative z-10 flex items-center">
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={current ? "page" : undefined}
                className={cn(linkClass, "pl-4 pr-1")}
              >
                {item.label}
              </Link>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={menuOpen}
                aria-controls="services-menu"
                onClick={() => setMenuOpen((o) => !o)}
                className="rounded-full py-2 pl-0.5 pr-3 text-ink/80 transition-colors hover:text-brand-deep"
              >
                <CaretDown
                  size={14}
                  weight="bold"
                  className={cn("transition duration-300", menuOpen && "rotate-180")}
                />
              </button>
            </div>

            <AnimatePresence>
              {menuOpen && (
                // The top padding bridges the gap to the bar, so the menu stays open while the cursor travels.
                <motion.div
                  id="services-menu"
                  className="absolute left-1/2 top-full z-20 w-[26rem] -translate-x-1/2 pt-4"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <ul className="rounded-3xl border border-ink/10 bg-cream p-2 shadow-[0_24px_60px_-20px_rgba(1,47,34,0.35)]">
                    {item.children.map((child) => {
                      const ChildIcon = childIcons[child.href] ?? Buildings;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-brand-tint"
                          >
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-text transition group-hover:bg-brand group-hover:text-ink">
                              <ChildIcon size={22} weight="duotone" aria-hidden />
                            </span>
                            <span className="flex-1">
                              <span className="block text-sm font-semibold">{child.label}</span>
                              <span className="block text-sm text-ink-soft">
                                {child.description}
                              </span>
                            </span>
                            <ArrowUpRight
                              size={18}
                              weight="bold"
                              aria-hidden
                              className="text-brand-text opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </Link>
                        </li>
                      );
                    })}
                    <li className="mt-1 border-t border-ink/10 px-3 pb-1 pt-3">
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="text-sm font-semibold text-brand-deep transition hover:text-brand-text"
                      >
                        View all services
                      </Link>
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
