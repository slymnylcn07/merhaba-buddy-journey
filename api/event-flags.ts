import { flagsClient } from "@vercel/flags-core";

interface Response {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(body: { enabled: boolean }): void;
}

// This switch controls telemetry only. No visitor identity or targeting.
export default async function handler(req: { method?: string }, res: Response) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ enabled: false });
  if (process.env.VERCEL_ENV !== "preview") return res.status(200).json({ enabled: false });
  try {
    const result = await flagsClient.evaluate("flexiknee-custom-events", false);
    if (!result.variantId) return res.status(503).json({ enabled: false });
    res.setHeader("Vercel-CDN-Cache-Control", "public, s-maxage=60");
    return res.status(200).json({ enabled: result.value === true });
  } catch {
    return res.status(503).json({ enabled: false });
  }
}
