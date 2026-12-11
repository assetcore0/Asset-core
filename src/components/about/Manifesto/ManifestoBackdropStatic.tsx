import Image from "@/components/ui/Image";

export const ringSizes = [22, 38, 56] as const; // rem

/** Still photo and still rings. Used on phones and tablets, and while the animated version loads. */
export function ManifestoBackdropStatic() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src="/images/hero-society.jpg"
        alt=""
        fill
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep via-brand-deep/60 to-brand-deep" />
      {ringSizes.map((size, i) => (
        <div
          key={size}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand"
          style={{ width: `${size}rem`, height: `${size}rem`, opacity: 0.22 - i * 0.06 }}
        />
      ))}
    </div>
  );
}
