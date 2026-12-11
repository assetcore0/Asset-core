"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { useScrolled } from "@/lib/useScrolled";
import { cn } from "@/lib/cn";
import { DesktopLinks } from "./nav/DesktopLinks";
import { MenuToggle } from "./nav/MenuToggle";
import { MobileMenu } from "./nav/MobileMenu";

/**
 * Floating glass bar. It gets a little shorter and more solid once you scroll.
 * Below 1024px the links move into a full-screen menu.
 */
export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(12);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });

  // The menu is open only on the page where it was opened, so changing page closes it by itself.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const closeMenu = () => setOpenAt(null);

  // Lock page scroll behind the menu, close on Escape, and close if the window grows to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAt(null);
    };
    const mql = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mql.matches) setOpenAt(null);
    };
    document.addEventListener("keydown", onKey);
    mql.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      mql.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      {/* The header ignores the pointer so the gaps around the floating bar never block clicks. */}
      <header className="pointer-events-none sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "pointer-events-auto relative z-10 mx-auto max-w-6xl rounded-full border backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300",
            menuOpen
              ? "border-transparent bg-cream"
              : scrolled
                ? "border-ink/10 bg-cream/90 shadow-[0_12px_40px_-14px_rgba(1,47,34,0.3)]"
                : "border-ink/5 bg-cream/70",
          )}
        >
          <nav
            aria-label="Main"
            className={cn(
              "flex items-center justify-between pl-5 pr-2 transition-[height] duration-300 lg:pl-7",
              scrolled ? "h-14 lg:h-[68px]" : "h-16 lg:h-[76px]",
            )}
          >
            <Link
              href="/"
              onClick={(e) => {
                closeMenu();
                // Already on the home page: a normal link does nothing, so scroll to the top ourselves.
                if (pathname === "/") {
                  e.preventDefault();
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
                }
              }}
              aria-label={`${site.fullName}, home`}
            >
              {/* Phones get just the icon. From 640px up the full logo with its tagline. */}
              <Image
                src="/brand/logo-mark.svg"
                unoptimized
                alt=""
                width={1600}
                height={1614}
                loading="eager"
                fetchPriority="high"
                className="h-10 w-auto sm:hidden"
              />
              <Image
                src="/brand/logo-horizontal.svg"
                unoptimized
                loading="eager"
                fetchPriority="high"
                alt={site.fullName}
                width={1800}
                height={400}
                sizes="(min-width: 1024px) 230px, 190px"
                className={cn(
                  "hidden w-auto transition-[height] duration-300 sm:block",
                  scrolled ? "h-11 lg:h-12" : "h-11 lg:h-14",
                )}
              />
            </Link>

            <DesktopLinks />

            <div className="flex items-center gap-2">
              {/* Desktop only. Below 1024px the button lives inside the menu. */}
              <div className="hidden lg:block">
                <Button href={site.ctaHref} arrow>
                  {site.ctaLabel}
                </Button>
              </div>
              <MenuToggle
                open={menuOpen}
                onClick={() => setOpenAt(menuOpen ? null : pathname)}
              />
            </div>
          </nav>

          {/* Reading progress along the bottom edge. Inset past the rounded corners, so the bar needs no overflow clipping and the dropdown can hang below it. */}
          <motion.div
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute inset-x-8 bottom-0 hidden h-0.5 origin-left rounded-full bg-brand lg:block"
          />
        </div>

        <MobileMenu open={menuOpen} onNavigate={closeMenu} />
      </header>
    </MotionConfig>
  );
}
