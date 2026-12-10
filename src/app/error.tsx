"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="bg-brand-deep py-32 text-cream md:py-44">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Something went wrong</p>
        <h1 className="mt-4 max-w-[18ch] font-display text-5xl font-semibold tracking-tight md:text-7xl">
          We hit a snag loading this page.
        </h1>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-cream/75">
          This is usually a slow or dropped connection. Try again, and if it keeps happening, let us know.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-ink transition hover:bg-brand-hover active:scale-[0.98]"
          >
            Try again
          </button>
          <Button href="/contact" variant="outline-light">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
