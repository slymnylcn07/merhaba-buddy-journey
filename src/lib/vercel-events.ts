import { track } from "@vercel/analytics";
import { hasAnalyticsConsent } from "./cookie-consent";

const flag = "flexiknee-custom-events";
let pending: Promise<boolean> | undefined;
let enabled = false;
let expiresAt = 0;

async function readFlag() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch("/api/event-flags", {
      signal: controller.signal,
      referrerPolicy: "no-referrer",
    });
    return response.ok && (await response.json()).enabled === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export function preparePreviewEvents() {
  if (!import.meta.env.FLEXIKNEE_PREVIEW || !hasAnalyticsConsent()) return;
  if (!pending || Date.now() >= expiresAt) {
    expiresAt = Date.now() + 60_000;
    enabled = false;
    pending = readFlag().then((value) => {
      enabled = value;
      return value;
    });
  }
  return pending;
}

function eventFor(name: string, placement: unknown) {
  const card = placement === "mid_article" || placement === "article_end";
  const popup = placement === "slide_in";
  switch (name) {
    case "view_promotion": return card ? "article_cta_view" : popup ? "popup_view" : null;
    case "select_promotion": return card ? "article_cta_click" : popup ? "popup_click" : null;
    case "article_cta_dismissed": return popup ? "popup_close" : null;
    case "video_start": return "product_video_play";
    case "article_newsletter_signup": return "newsletter_signup";
    case "knee_quiz_completed": return "quiz_completed";
    case "add_to_cart":
    case "begin_checkout": return name;
    default: return null;
  }
}

// Never copy GA payloads, form fields, quiz answers, cart contents or callbacks.
export async function trackPreviewEvent(name: string, placement: unknown) {
  if (!import.meta.env.FLEXIKNEE_PREVIEW || typeof window === "undefined") return;
  try {
    const event = eventFor(name, placement);
    if (!event || !hasAnalyticsConsent()) return;
    const path = window.location.pathname;
    const ready = preparePreviewEvents();
    if (!enabled && !(await ready)) return;
    if (!hasAnalyticsConsent() || window.location.pathname !== path) return;
    const properties = placement === "mid_article" || placement === "article_end"
      ? { placement } : undefined;
    track(event, properties, { flags: { [flag]: true } });
  } catch {
    // Optional diagnostics must never interrupt navigation or checkout.
  }
}
