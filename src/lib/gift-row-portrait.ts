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

export function isGiftRow(slug: string | undefined, section: string | undefined) {
  return slug === "gifts-for-parents-with-knee-pain" && (section === "mom" || section === "dad");
}

const catalog: Record<string, {keywords: string}> = {
  "sleeve": {
    "keywords": "Breathable · Support"
  },
  "main": {
    "keywords": "Heat · Vibration"
  },
  "calf": {
    "keywords": "Air pressure · Heat"
  },
  "wrap": {
    "keywords": "USB · Warmth"
  },
  "insoles": {
    "keywords": "Arch support · Sport"
  },
  "iceWrap": {
    "keywords": "Cold gel · Reusable"
  }
};

export function giftRowDetails(slug: string | undefined, section: string | undefined, product: string) {
  const portrait = giftRowPortrait(slug, section, product);
  if (!portrait || !catalog[product]) return undefined;
  return { ...catalog[product], portrait: product === "insoles" ? portrait : `${portrait}?v=2` };
}
