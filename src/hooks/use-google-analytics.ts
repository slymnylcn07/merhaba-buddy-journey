import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { hasAnalyticsConsent, useAnalyticsConsent } from "@/lib/cookie-consent";
import {
  getReadyPage,
  isGuideArticlePath,
  PAGE_READY_EVENT,
  type PageReadyDetail,
} from "@/lib/page-ready";
import { getMarketCountry } from "@/lib/market";
import { PRIMARY_PRODUCT_PATH } from "@/lib/product-config";
import { captureOrderAttribution } from "@/lib/order-attribution";
import { shouldMeasureCheckout, waitForAnalyticsDispatch } from "@/lib/checkout-navigation";
import { trackPreviewEvent } from "@/lib/vercel-events";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

const GA_MEASUREMENT_ID = "G-5QC0R5G1JG";
type GoogleAnalyticsWindow = Window &
  Record<`ga-disable-${string}`, boolean | undefined>;

interface AnalyticsEventContext {
  contentSlug?: string;
  placement?: string;
  ctaVariant?: string;
  productHandle?: string;
  offerCode?: string;
  interactionType?: string;
  resultType?: string;
}

function getDeviceGroup() {
  if (typeof window === "undefined") return "unknown";
  if (window.matchMedia("(max-width: 767px)").matches) return "mobile";
  if (window.matchMedia("(max-width: 1023px)").matches) return "tablet";
  return "desktop";
}

function getContentSlug() {
  if (typeof window === "undefined") return undefined;
  return /^\/guides\/([^/?#]+)/.exec(window.location.pathname)?.[1];
}

function getLandingPageType(pathname: string) {
  if (pathname === "/") return "homepage";
  if (pathname === "/shop") return "shop";
  if (pathname === "/guides") return "guide_library";
  if (/^\/guides\/[^/]+\/?$/.test(pathname)) return "guide_article";
  if (/^\/product\/[^/]+\/?$/.test(pathname)) return "product_detail";
  if (pathname === "/knee-quiz") return "knee_quiz";
  return "other";
}

function getReferrerHost() {
  if (typeof document === "undefined" || !document.referrer) return "direct";
  try {
    return new URL(document.referrer).hostname || "direct";
  } catch {
    return "unknown";
  }
}

function getTrafficSegment(pathname: string) {
  const isProductPage = /^\/product\/[^/]+\/?$/.test(pathname);
  if (!isProductPage) return "standard";

  const country = getMarketCountry();
  const device = getDeviceGroup();
  if (country === "SG" && device === "desktop") return "singapore_desktop_product";
  if (device === "desktop") return "desktop_product_other_market";
  return "product_other_device";
}

function getProductHandle(pathname: string) {
  return /^\/product\/([^/?#]+)/.exec(pathname)?.[1];
}

function getAnalyticsPageContext(pathname: string) {
  const attribution = captureOrderAttribution();
  return {
    market_country: getMarketCountry(),
    traffic_segment: getTrafficSegment(pathname),
    landing_page_type: getLandingPageType(attribution?.landing || pathname),
    referrer_host: attribution?.referrerHost || getReferrerHost(),
    device_group: getDeviceGroup(),
  };
}

function normalizeEventContext(context?: AnalyticsEventContext) {
  const pathname = typeof window === "undefined" ? "/" : window.location.pathname;
  return {
    content_slug: context?.contentSlug || getContentSlug(),
    placement: context?.placement,
    cta_variant: context?.ctaVariant,
    product_handle: context?.productHandle,
    offer_code: context?.offerCode,
    interaction_type: context?.interactionType,
    result_type: context?.resultType,
    ...getAnalyticsPageContext(pathname),
  };
}

function ensureGoogleTagQueue() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer.push(args);
    };
}

export const useGoogleAnalytics = () => {
  const location = useLocation();
  const { analyticsAllowed } = useAnalyticsConsent();

  useEffect(() => {
    if (!analyticsAllowed) {
      (window as unknown as GoogleAnalyticsWindow)[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
      return;
    }

    ensureGoogleTagQueue();
    (window as unknown as GoogleAnalyticsWindow)[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });

    const sendPageView = (pageTitle: string) => {
      const pageContext = getAnalyticsPageContext(location.pathname);
      window.gtag("set", "user_properties", {
        market_country: pageContext.market_country,
        traffic_segment: pageContext.traffic_segment,
        device_group: pageContext.device_group,
      });

      window.gtag("event", "page_view", {
        send_to: GA_MEASUREMENT_ID,
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: pageTitle,
        ...pageContext,
      });

      if (/^\/product\/[^/]+\/?$/.test(location.pathname)) {
        window.gtag("event", "product_page_segment_view", {
          send_to: GA_MEASUREMENT_ID,
          ...pageContext,
          product_handle: getProductHandle(location.pathname),
          interaction_type: "view",
          primary_product: location.pathname === PRIMARY_PRODUCT_PATH,
        });
      }
    };

    if (isGuideArticlePath(location.pathname)) {
      const readyPage = getReadyPage(location.pathname);
      if (readyPage) {
        sendPageView(readyPage.title);
        return;
      }

      const handlePageReady = (event: Event) => {
        const detail = (event as CustomEvent<PageReadyDetail>).detail;
        if (detail.path === location.pathname) sendPageView(detail.title);
      };
      window.addEventListener(PAGE_READY_EVENT, handlePageReady);
      return () => window.removeEventListener(PAGE_READY_EVENT, handlePageReady);
    }

    // Allow Helmet on regular lazy routes to settle before reading the title.
    const timer = window.setTimeout(() => sendPageView(document.title), 50);

    return () => window.clearTimeout(timer);
  }, [analyticsAllowed, location.pathname, location.search]);
};

// Track custom events
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, unknown>
) => {
  if (!hasAnalyticsConsent()) return;
  ensureGoogleTagQueue();
  window.gtag("event", eventName, {
    send_to: GA_MEASUREMENT_ID,
    ...normalizeEventContext(),
    ...eventParams,
  });
  if (import.meta.env.FLEXIKNEE_PREVIEW) void trackPreviewEvent(eventName, eventParams?.placement);
};

// Track ecommerce events
export const trackAddToCart = (product: {
  id: string;
  name: string;
  price: string;
  currency: string;
  quantity: number;
  handle?: string;
}, context?: AnalyticsEventContext) => {
  trackEvent("add_to_cart", {
    ...normalizeEventContext({
      ...context,
      productHandle: context?.productHandle || product.handle,
      interactionType: context?.interactionType || "add_to_cart",
    }),
    currency: product.currency,
    value: parseFloat(product.price) * product.quantity,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: parseFloat(product.price),
        quantity: product.quantity,
      },
    ],
  });
};

export const trackViewItem = (product: {
  id: string;
  name: string;
  price: string;
  currency: string;
  handle?: string;
  variantId?: string;
}, context?: AnalyticsEventContext) => {
  trackEvent("view_item", {
    ...normalizeEventContext({
      ...context,
      productHandle: context?.productHandle || product.handle,
      interactionType: context?.interactionType || "view",
    }),
    currency: product.currency,
    value: parseFloat(product.price),
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        item_variant: product.variantId,
        price: parseFloat(product.price),
      },
    ],
  });
};

export const trackBeginCheckout = (items: Array<{
  id: string;
  name: string;
  price: string;
  currency: string;
  quantity: number;
  handle?: string;
}>, context?: AnalyticsEventContext): Promise<void> => {
  if (!hasAnalyticsConsent()) return Promise.resolve();
  // Suppress rapid retries of the same basket. No cart keys or buyer data are stored.
  const key = JSON.stringify(items.map(({id,quantity,price,currency}) =>
    [id,quantity,price,currency].join("|")).sort());
  if (!shouldMeasureCheckout(key)) return Promise.resolve();
  const totalValue = items.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );

  return waitForAnalyticsDispatch((done) => trackEvent("begin_checkout", {
    event_callback: done,
    event_timeout: 500,
    ...normalizeEventContext({
      ...context,
      productHandle:
        context?.productHandle ||
        (items.length === 1 ? items[0]?.handle : "multiple-products"),
      interactionType: context?.interactionType || "begin_checkout",
    }),
    currency: items[0]?.currency || "GBP",
    value: totalValue,
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      price: parseFloat(item.price),
      quantity: item.quantity,
    })),
  }));
};

// purchase is owned by Shopify's Google & YouTube checkout integration.
// The storefront never knows that payment succeeded. Do not send purchase
// from Buy Now, begin_checkout, or a return URL (duplicate/false revenue).
