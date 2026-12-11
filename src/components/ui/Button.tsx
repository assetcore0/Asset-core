import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-brand-hover",
  dark: "bg-brand-deep text-cream hover:bg-brand-deep-soft",
  outline: "border border-ink/30 text-ink hover:bg-ink/5",
  "outline-light": "border border-cream/50 text-cream hover:bg-cream/10",
};

type Props = {
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
} & (
  | { href: string; type?: never; onClick?: never }
  | { href?: undefined; type?: "button" | "submit"; onClick?: () => void }
);

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  disabled = false,
  className,
  children,
  href,
  type = "button",
  onClick,
}: Props) {
  const classes = cn(
    "inline-flex items-center disabled:cursor-not-allowed disabled:opacity-60 justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-200 active:translate-y-px active:scale-[0.98]",
    size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={18} weight="bold" aria-hidden />}
    </>
  );

  if (href && /^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
