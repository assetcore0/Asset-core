"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Client } from "@/data/clients";
import { cn } from "@/lib/cn";
import { useIsDesktop } from "@/lib/useIsDesktop";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Responsive 2×3 / 3×2 showcase grid for client logos.
 * Cards reveal with a gentle stagger on scroll and track a subtle brand spotlight on desktop hover.
 */
export function ClientsGrid({ clients }: { clients: Client[] }) {
  const gridRef = useRef<HTMLUListElement>(null);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();

  useEffect(() => {
    const grid = gridRef.current;
    if (!desktop || !grid) return;

    const onMove = (e: MouseEvent) => {
      grid.querySelectorAll<HTMLElement>("[data-client-tile]").forEach((tile) => {
        const rect = tile.getBoundingClientRect();
        tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    };

    grid.addEventListener("mousemove", onMove);
    return () => grid.removeEventListener("mousemove", onMove);
  }, [desktop]);

  return (
    <ul
      ref={gridRef}
      className="mt-12 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6"
    >
      {clients.map((client, i) => (
        <motion.li
          key={client.name}
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.07, ease: EASE }}
          className="h-full"
        >
          <div
            data-client-tile
            className="group relative flex h-36 items-center justify-center overflow-hidden rounded-3xl border border-line bg-cream px-6 py-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-brand-mid/45 hover:shadow-[0_18px_36px_-22px_rgba(1,47,34,0.28)] motion-reduce:hover:translate-y-0 sm:h-40 sm:px-8 md:h-44"
          >
            {/* Soft brand spotlight on desktop hover; purely decorative CSS vars. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgb(83 177 84 / 0.14), transparent 70%)",
              }}
            />

            <Image
              src={client.logo}
              alt={client.name}
              width={client.width}
              height={client.height}
              sizes="(min-width: 1024px) 220px, (min-width: 420px) 42vw, 80vw"
              className={cn(
                "relative w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100",
                client.tall
                  ? "max-h-20 max-w-[140px] sm:max-h-24 sm:max-w-[165px]"
                  : "max-h-11 max-w-[185px] sm:max-h-12 sm:max-w-[215px]",
                client.framed && "rounded-xl shadow-xs",
              )}
            />
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
