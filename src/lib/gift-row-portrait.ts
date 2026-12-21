// These portraits belong exclusively to the two horizontal gift rows.
const portraits: Record<"mom" | "dad", readonly string[]> = {
  mom: ["main", "wrap", "sleeve", "insoles"],
  dad: ["main", "sleeve", "calf", "iceWrap"],
};

export function giftRowPortrait(slug: string | undefined, section: string | undefined, product: string) {
  if (slug !== "gifts-for-parents-with-knee-pain") return undefined;
  if (section !== "mom" && section !== "dad") return undefined;
  if (!portraits[section].includes(product)) return undefined;
  return `/images/guides/${slug}/${section}-${product}.webp`;
}
