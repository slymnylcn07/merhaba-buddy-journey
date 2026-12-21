// Only these gift guide sections may reuse the Mom and Dad portraits.
const portraits: Record<string, Record<string, string>> = {
  mom: { main: "mom", wrap: "mom", sleeve: "mom", insoles: "mom" },
  dad: { main: "dad", sleeve: "dad", calf: "dad", iceWrap: "dad" },
  christmas: { main: "dad", wrap: "mom", sleeve: "mom", calf: "dad" },
  birthday: { main: "mom", insoles: "mom", sleeve: "dad", iceWrap: "dad" },
};

export function isGiftRow(slug: string | undefined, section: string | undefined) {
  return slug === "gifts-for-parents-with-knee-pain" && !!section &&
    Object.prototype.hasOwnProperty.call(portraits, section);
}

export function giftRowPortrait(slug: string | undefined, section: string | undefined, product: string) {
  if (!section || !isGiftRow(slug, section)) return undefined;
  const model = portraits[section][product];
  if (model !== "mom" && model !== "dad") return undefined;
  return `/images/guides/${slug}/${model}-${product}.webp`;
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
