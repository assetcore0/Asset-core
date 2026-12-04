"use client";

import dynamic from "next/dynamic";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { ProblemsStatic } from "./ProblemsStatic";

// The animated version is its own chunk. Phones and tablets never download it.
const ProblemsMotion = dynamic(() => import("./ProblemsMotion"), {
  ssr: false,
  loading: () => <ProblemsStatic />,
});

export function ProblemsSwitch() {
  const desktop = useIsDesktop();
  return desktop ? <ProblemsMotion /> : <ProblemsStatic />;
}
