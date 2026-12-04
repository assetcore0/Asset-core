import Link from "next/link";
import type { Audience } from "@/data/audience";
import { DoorCardContent, doorLinkClass } from "./DoorCardContent";

/** Plain tappable card for phones and tablets. */
export function DoorCardStatic({ audience }: { audience: Audience }) {
  return (
    <Link href={audience.href} className={doorLinkClass}>
      <DoorCardContent audience={audience} />
    </Link>
  );
}
