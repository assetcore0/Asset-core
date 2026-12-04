"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { isActivePath, navItems } from "@/data/nav";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const list = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
};
const row = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

/**
 * Phones and tablets (below 1024px): a full-screen deep-green menu that wipes down from the top.
 * Links arrive one after another. The bar stays visible above it.
 */
export function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const pathname = usePathname();
  const { phone } = site.contact;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-label="Menu"
          className="on-deep pointer-events-auto fixed inset-0 z-0 overflow-y-auto bg-brand-deep text-cream lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="mx-auto flex min-h-full max-w-6xl flex-col px-6 pb-8 pt-28 sm:px-10">
            <motion.ul variants={list} initial="hidden" animate="show" className="flex-1">
              {navItems.map((item, i) => {
                const current = isActivePath(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    variants={row}
                    className="border-b border-cream/15 py-4 sm:py-5"
                  >
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={current ? "page" : undefined}
                      className="group flex items-baseline gap-4"
                    >
                      <span className="w-7 font-display text-sm font-semibold tabular-nums text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display text-4xl font-semibold tracking-tight transition-colors sm:text-5xl",
                          current ? "text-brand" : "text-cream group-active:text-brand",
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                    {item.children && (
                      <ul className="mt-3 flex flex-wrap gap-2 pl-11">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onNavigate}
                              className="inline-block rounded-full border border-cream/25 px-4 py-2 text-sm text-cream/85 transition active:bg-cream/10"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-10"
            >
              {/* Clicks bubble up here, so the menu also closes when the target is the current page. */}
              <div onClick={onNavigate}>
                <Button href={site.ctaHref} size="lg" arrow className="w-full">
                  {site.ctaLabel}
                </Button>
              </div>
              <p className="mt-5 text-center text-sm text-cream/60">
                {phone ? (
                  <a href={`tel:${phone}`} className="text-cream/90">
                    {phone}
                  </a>
                ) : (
                  `${site.city}, ${site.region}`
                )}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
