import NextImage, { type ImageProps } from "next/image";
import { blur } from "@/data/blur";

/**
 * Drop-in replacement for next/image.
 * - Every photo loads eagerly, so on a slow connection the photos are requested straight away instead of
 *   waiting until they scroll into view (no blank gaps). Priority stays automatic, so they do not compete
 *   with the first screen; pass `fetchPriority="high"` on each page's hero (LCP) image only.
 * - For every photo listed in data/blur.ts it adds a tiny blurred preview, shown instantly while the
 *   real photo loads. Photos not in the list behave as normal.
 * Pass `loading="lazy"` to opt out for a specific image.
 */
export default function Image(allProps: ImageProps) {
  // `priority` is deprecated in Next 16 and clashes with the eager + high-priority defaults below.
  const props = { ...allProps };
  delete props.priority;
  const src = typeof props.src === "string" ? props.src : undefined;
  const preview = src ? blur[src] : undefined;
  const shared = { loading: "eager", ...props } as ImageProps;
  if (!preview || props.placeholder) return <NextImage {...shared} />;
  return <NextImage {...shared} placeholder="blur" blurDataURL={preview} />;
}
