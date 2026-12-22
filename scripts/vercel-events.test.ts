import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { buildSync } from "esbuild";

// Exercise the real GA dispatch path without sending traffic to any vendor.
function harness(preview: boolean, enabled: boolean | Error) {
  const ga: Array<[string, string, Record<string, unknown>]> = [];
  const calls: unknown[][] = [];
  let reads = 0;
  const browser = {
    location: { pathname: "/guides/example", href: "https://example.test/guides/example" },
    matchMedia: () => ({ matches: false }),
    gtag: (...args: typeof ga[number]) => {
      ga.push(args);
      const callback = args[2]?.event_callback;
      if (typeof callback === "function") callback();
    },
  };
  const code = buildSync({
    entryPoints: ["src/hooks/use-google-analytics.ts"],
    bundle: true, write: false, platform: "node", packages: "external",
    format: "cjs", tsconfig: "tsconfig.app.json",
    define: { "import.meta.env": JSON.stringify({ FLEXIKNEE_PREVIEW: preview }) },
  }).outputFiles[0].text;
  const mod = { exports: {} };
  const requireFromTest = createRequire(import.meta.url);
  new Function("require", "module", "exports", "window", "document", "fetch", code)(
    (id: string) => id === "@vercel/analytics"
      ? { track: (...args: unknown[]) => calls.push(args) } : requireFromTest(id),
    mod, mod.exports, browser, { referrer: "" }, async () => {
      reads++;
      if (enabled instanceof Error) throw enabled;
      return { ok: true, json: async () => ({ enabled }) };
    },
  );
  return { ga, calls, reads: () => reads,
    ...mod.exports as typeof import("../src/hooks/use-google-analytics") };
}

const flush = () => new Promise<void>((resolve) => setImmediate(resolve));

test("preview forwards only allowed events and placement, leaving GA data intact", async () => {
  const h = harness(true, true);
  const events = [
    ["view_promotion", "mid_article", "article_cta_view"],
    ["select_promotion", "article_end", "article_cta_click"],
    ["view_promotion", "slide_in", "popup_view"],
    ["select_promotion", "slide_in", "popup_click"],
    ["article_cta_dismissed", "slide_in", "popup_close"],
    ["video_start", "mid_article", "product_video_play"],
    ["article_newsletter_signup", "after_sources", "newsletter_signup"],
    ["knee_quiz_completed", "quiz_page", "quiz_completed"],
    ["add_to_cart", "cart", "add_to_cart"],
    ["begin_checkout", "cart", "begin_checkout"],
  ];
  for (const [name, placement] of events) {
    h.trackEvent(name, { placement, result_type: "private", items: ["private"], email: "private" });
  }
  h.trackEvent("video_progress");
  h.trackEvent("purchase");
  await flush();
  assert.equal(h.reads(), 1);
  assert.deepEqual(h.calls.map(c => c[0]), events.map(e => e[2]));
  assert.deepEqual(h.calls[0].slice(1), [{ placement: "mid_article" },
    { flags: { "flexiknee-custom-events": true } }]);
  assert.doesNotMatch(JSON.stringify(h.calls), /private/);
  assert.equal(h.ga.length, 12);
  assert.equal(h.ga[7][2].result_type, "private");
});

for (const [name, preview, value] of [
  ["production", false, true], ["disabled", true, false], ["offline", true, new Error("offline")],
  ["enabled", true, true],
] as const) {
  test(name + " preserves the GA checkout callback and duplicate protection", async () => {
    const h = harness(preview, value);
    const basket = [{ id: "test", name: "Example", quantity: 2, price: "5", currency: "USD" }];
    await h.trackBeginCheckout(basket);
    await h.trackBeginCheckout(basket);
    await flush();
    assert.equal(h.ga.length, 1);
    assert.equal(h.ga[0][1], "begin_checkout");
    assert.equal(h.ga[0][2].value, 10);
    assert.equal(typeof h.ga[0][2].event_callback, "function");
    assert.equal(h.reads(), preview ? 1 : 0);
    assert.equal(h.calls.length, preview && value === true ? 1 : 0);
  });
}
