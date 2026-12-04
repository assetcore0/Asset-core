"use client";

import { useEffect, useState } from "react";
import { readinessCardClass, ReadinessItems, readinessTotal } from "./ReadinessItems";

/** Desktop-only: the items tick off one by one and the percentage climbs to 100. */
export default function ReadinessCardMotion() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    let count = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      count += 1;
      setDone(count);
      if (count < readinessTotal) timer = setTimeout(tick, 650);
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={readinessCardClass}>
      <ReadinessItems done={done} />
    </div>
  );
}
