"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Bell, FileText } from "@phosphor-icons/react";
import { HeroMockCard } from "./HeroMockCard";

/** Desktop-only layer: the card tilts toward the cursor and two status chips float around it. */
export default function HeroMockMotion() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { damping: 22, stiffness: 90 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), spring);

  return (
    <div
      className="relative [perspective:1100px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }} className="[transform-style:preserve-3d]">
        <HeroMockCard />
      </motion.div>

      <Chip className="-right-10 top-6" delay={0.2} icon={<Bell size={16} weight="fill" />}>
        Lift AMC due in 12 days
      </Chip>
      <Chip className="-left-12 bottom-10" delay={0.5} icon={<FileText size={16} weight="fill" />}>
        Report sent to committee
      </Chip>
    </div>
  );
}

function Chip({
  children,
  icon,
  className,
  delay,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2 text-xs font-semibold text-cream shadow-lg ring-1 ring-brand/40 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: delay + 0.5 },
      }}
    >
      <span className="text-brand">{icon}</span>
      {children}
    </motion.div>
  );
}
