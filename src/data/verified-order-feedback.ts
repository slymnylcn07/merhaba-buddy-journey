export interface PublishedReview {
  rating: number;
  body: string;
  createdAt: string;
}

export interface PublishedReviews {
  reviews: PublishedReview[];
  count: number;
  average: number | null;
}

// The Shopify admin controls this public field. Never expose submission details.
export function readPublishedReviews(raw?: string): PublishedReviews {
  const rows: unknown = JSON.parse(raw ?? "[]");
  if (!Array.isArray(rows)) throw new Error("Malformed review list");
  const reviews: PublishedReview[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (row?.approved !== true || row.verified !== true ||
        typeof row.id !== "string" || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(row.id) ||
        seen.has(row.id.toLowerCase()) || !Number.isInteger(row.rating) || row.rating < 1 || row.rating > 5 ||
        typeof row.body !== "string" || !row.body.trim() || row.body.length > 2000 ||
        typeof row.createdAt !== "string" || !Number.isFinite(Date.parse(row.createdAt))) continue;
    seen.add(row.id.toLowerCase());
    reviews.push({ rating: row.rating, body: row.body.trim(), createdAt: new Date(row.createdAt).toISOString() });
  }
  reviews.sort((a,b) => b.createdAt.localeCompare(a.createdAt));
  const count = reviews.length;
  const average = count ? Number((reviews.reduce((sum,r) => sum+r.rating,0)/count).toFixed(1)) : null;
  return { reviews, count, average };
}
