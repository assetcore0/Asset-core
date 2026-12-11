import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

/** One screen, no scrolling, no navbar or footer: it sits outside the (site) layout. */
export default function NotFound() {
  return (
    <main className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-brand-deep px-6 py-8 text-center text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute size-[34rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(83,177,84,0.16), transparent 65%)" }}
      />
      <Link href="/" aria-label="Asset Core, home" className="relative mb-8 sm:mb-10">
        <Image src="/brand/logo-horizontal.svg" unoptimized alt="" width={1800} height={400} loading="eager" fetchPriority="high" className="h-10 w-auto" />
      </Link>
      <p className="relative font-display text-[7rem] font-semibold leading-none tracking-tight text-brand sm:text-[10rem]">
        404
      </p>
      <h1 className="relative mt-4 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
        This page isn&apos;t here.
      </h1>
      <p className="relative mt-3 max-w-[40ch] leading-relaxed text-cream/70">
        The link may be old or mistyped. Let&apos;s get you back on track.
      </p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" arrow>
          Back to home
        </Button>
        <Button href="/contact" variant="outline-light">
          Contact us
        </Button>
      </div>
    </main>
  );
}
