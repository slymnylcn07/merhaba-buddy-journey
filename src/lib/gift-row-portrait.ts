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

// The product is always the actual Shopify listing photo. Only the small face inset is editorial.
const catalog: Record<string, {image: string; keywords: string}> = {
  "sleeve": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/FlexiKnee_Compression_Support_Sleeve_1.png?v=1783765014&width=480",
    "keywords": "Breathable · Support"
  },
  "main": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/FLEXIKNEE_1.png?v=1783668552&width=480",
    "keywords": "Heat · Vibration"
  },
  "calf": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/FlexiKnee_Rechargeable_Calf_Recovery_Massager_1.png?v=1783764864&width=480",
    "keywords": "Air pressure · Heat"
  },
  "wrap": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/FlexiKnee_USB_Heated_Knee_Wrap_1.png?v=1783759133&width=480",
    "keywords": "USB · Warmth"
  },
  "insoles": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/FlexiKnee_Sport_Orthopedic_Insoles_1.png?v=1783758963&width=480",
    "keywords": "Arch support · Sport"
  },
  "iceWrap": {
    "image": "https://cdn.shopify.com/s/files/1/0757/0318/9660/files/07-post-workout-knee-cooling.png?v=1785760470&width=480",
    "keywords": "Cold gel · Reusable"
  }
};

export function giftRowDetails(slug: string | undefined, section: string | undefined, product: string) {
  const portrait = giftRowPortrait(slug, section, product);
  if (!portrait || !catalog[product]) return undefined;
  return { ...catalog[product], portrait };
}
