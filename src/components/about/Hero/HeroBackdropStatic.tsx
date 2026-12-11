import Image from "@/components/ui/Image";
import { heroSlides } from "@/data/about";

/** One still photo under a deep-green wash. Used on phones and tablets, and while the slideshow loads. */
export function HeroBackdropStatic() {
  const first = heroSlides[0];
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image
        src={first.src}
        alt=""
        fill
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-brand-deep/85" />
    </div>
  );
}
