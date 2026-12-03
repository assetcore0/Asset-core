/** Cached so the year is computed once at build time, not on every prerender. */
export async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
