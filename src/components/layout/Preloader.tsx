"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/data/site";

/**
 * Intro screen shown once per full page load.
 * The three bars of the logo "build up" one by one, a thin progress line fills,
 * then deep-green shutters lift away to reveal the site.
 */

const PANELS = 5;
const PANEL_DELAY = 0.07;
const PANEL_DURATION = 0.7;
const EXIT_MS = ((PANELS - 1) * PANEL_DELAY + PANEL_DURATION) * 1000 + 100;
/** Minimum time on screen, so the bars finish building even on a fast connection. */
const MIN_MS = 1700;

/** Horizontal slices of the icon PNG (percent of width). The cuts sit in the gaps between bars. */
const BARS = [
  { left: 0, right: 70 },
  { left: 30, right: 25 },
  { left: 75, right: 0 },
];

/** On a very slow connection, stop waiting for the page after this long and reveal it anyway. */
const MAX_WAIT_MS = 15000;

/**
 * Minimal styles for the screen, sent inside the HTML itself. The real stylesheet is a separate request
 * and can arrive late on a slow connection; without this the unstyled page (and a giant logo) would
 * flash first. Values match the Tailwind classes below, so nothing changes once the stylesheet loads.
 */
const CRITICAL_CSS = `
.ac-preloader{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;overflow:hidden;color:#f7f1ed}
.ac-preloader[data-phase="loading"]{background:#012f22}
.ac-preloader>div{position:absolute;top:0;bottom:0}
.ac-pl-content{left:0;right:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 24px}
.ac-pl-logo{position:relative;width:96px;height:96px}
@media (min-width:640px){.ac-pl-logo{width:112px;height:112px}}
@media (prefers-reduced-motion:reduce){.ac-preloader{display:none}}
`;

type Phase = "loading" | "exit" | "done";

/** True once every stylesheet on the page has been applied. A failed one is fetched again, once. */
function stylesheetsReady(retried: Set<HTMLLinkElement>) {
  let ready = true;
  document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach((link) => {
    if (link.sheet) return;
    ready = false;
    if (document.readyState === "complete" && !retried.has(link)) {
      retried.add(link);
      const copy = link.cloneNode() as HTMLLinkElement;
      const url = new URL(link.href);
      url.searchParams.set("retry", "1");
      copy.href = url.toString();
      retried.add(copy);
      link.after(copy);
      link.remove();
    }
  });
  return ready;
}

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState(0);

  // Lock scrolling while the screen is up.
  useEffect(() => {
    if (phase === "done") return;
    // Reduced motion: the overlay is hidden by CSS, so don't lock scrolling either.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [phase]);

  // Progress: eases to 100 over MIN_MS, but waits at 96 until the page has really loaded.
  useEffect(() => {
    if (phase !== "loading") return;

    let pageLoaded = document.readyState === "complete";
    const onLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener("load", onLoad);
    const retried = new Set<HTMLLinkElement>();

    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / MIN_MS, 1);
      const loaded = (pageLoaded && stylesheetsReady(retried)) || now - start > MAX_WAIT_MS;
      const eased = 1 - Math.pow(1 - t, 3);
      const value = loaded ? eased * 100 : Math.min(eased * 100, 96);
      setProgress(value);
      if (t >= 1 && loaded) {
        setProgress(100);
        setTimeout(() => setPhase("exit"), 280);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
    };
  }, [phase]);

  const finish = useCallback(() => setPhase("done"), []);
  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(finish, EXIT_MS);
    return () => clearTimeout(t);
  }, [phase, finish]);

  if (phase === "done") return null;
  const exiting = phase === "exit";

  return (
    <div
      data-phase={phase}
      className="ac-preloader fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden"
      role="status"
      aria-label="Loading Asset Core"
    >
      <style>{CRITICAL_CSS}</style>

      {/* Without JS the overlay could never leave, so hide it. */}
      <noscript>
        <style>{`.ac-preloader{display:none}`}</style>
      </noscript>

      {/* Shutters: they lift away on exit, left to right. */}
      {Array.from({ length: PANELS }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-y-0 bg-brand-deep"
          style={{ left: `${(i / PANELS) * 100}%`, width: `${100 / PANELS + 0.2}%` }}
          animate={{ y: exiting ? "-101%" : "0%" }}
          transition={{
            duration: PANEL_DURATION,
            delay: exiting ? i * PANEL_DELAY : 0,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div
            className="absolute inset-x-0 bottom-0 h-px bg-brand"
            style={{
              boxShadow: "0 0 14px 2px rgba(83,177,84,0.55)",
              opacity: exiting ? 1 : 0,
            }}
          />
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        className="ac-pl-content absolute inset-0 flex flex-col items-center justify-center px-6"
        animate={
          exiting
            ? { opacity: 0, scale: 0.97, filter: "blur(6px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.3, ease: "easeIn" }}
      >
        <div
          className="pointer-events-none absolute size-[26rem] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(83,177,84,0.14), transparent 65%)",
            filter: "blur(30px)",
          }}
        />

        {/* Logo bars rise one after another, like floors going up. */}
        <div className="ac-pl-logo relative size-24 sm:size-28">
          {BARS.map((bar, i) => (
            <motion.div
              key={i}
              className="absolute inset-0"
              initial={{ clipPath: `inset(100% ${bar.right}% 0% ${bar.left}%)` }}
              animate={{ clipPath: `inset(0% ${bar.right}% 0% ${bar.left}%)` }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src="/brand/logo-mark.svg"
                unoptimized
                alt=""
                fill
                sizes="112px"
                className="object-contain"
                loading="eager"
                fetchPriority="high"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
        >
          <p className="font-display text-xl font-semibold uppercase tracking-[0.42em] text-cream sm:text-2xl">
            {site.name}
          </p>
          <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.3em] text-brand sm:text-xs">
            {site.tagline}
          </p>
        </motion.div>

        <div className="mt-10 flex w-40 flex-col items-center gap-3">
          <div className="h-px w-full overflow-hidden bg-cream/10">
            <div
              className="h-full bg-brand"
              style={{ width: `${progress}%`, boxShadow: "0 0 8px rgba(83,177,84,0.7)" }}
            />
          </div>
          <span className="text-[0.65rem] tabular-nums tracking-[0.2em] text-cream/40">
            {Math.round(progress).toString().padStart(2, "0")}%
          </span>
        </div>
      </motion.div>
    </div>
  );
}
