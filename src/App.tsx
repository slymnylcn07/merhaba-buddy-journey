import { useEffect, useState, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams, useLocation } from "react-router-dom";
import { productLandingPath } from "./lib/product-landing";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import { useShopifyAnalytics } from "./hooks/use-shopify-analytics";
import { useGoogleAnalytics } from "./hooks/use-google-analytics";
import { useMetaTracking } from "./hooks/use-meta-tracking";
import { useMicrosoftClarity } from "./hooks/use-microsoft-clarity";
import { Analytics } from "@vercel/analytics/react";
import { preparePreviewEvents } from "./lib/vercel-events";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useCartStore } from "./stores/cartStore";
import { getPublicProductHandle } from "./lib/product-config";

const ProductRoute = lazy(() => import("./pages/ProductRoute"));
const TrackOrder = lazy(() => import("./pages/TrackOrder"));
const Account = lazy(() => import("./pages/Account"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const ShippingPolicy = lazy(() => import("./pages/ShippingPolicy"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
const AdminAuth = lazy(() => import("./pages/AdminAuth"));
const AdminReturns = lazy(() => import("./pages/AdminReturns"));
const WhyFlexiKnee = lazy(() => import("./pages/WhyFlexiKnee"));
const Guides = lazy(() => import("./pages/Guides"));
const GuideCategoryPage = lazy(() =>
  import("./pages/Guides").then((module) => ({ default: module.GuideCategoryPage }))
);
const Shop = lazy(() => import("./pages/Shop"));
const KneeQuiz = lazy(() => import("./pages/KneeQuiz"));
const Contact = lazy(() => import("./pages/Contact"));
const EditorialTeam = lazy(() => import("./pages/EditorialTeam"));
const GuideArticle = lazy(() => import("./pages/GuideArticle"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-white text-slate-950">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const CartReturn = () => {
  const navigate = useNavigate();
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  useEffect(() => {
    setDrawerOpen(true);
    navigate("/shop", { replace: true });
  }, [navigate, setDrawerOpen]);

  return <PageLoader />;
};

const ShopifyProductReturn = () => {
  const { handle = "" } = useParams();
  const { search, hash } = useLocation();
  return (
    <Navigate
      to={productLandingPath(`/product/${getPublicProductHandle(handle)}`, search, hash)}
      replace
    />
  );
};

const FullAnalyticsProvider = ({ children }: { children: React.ReactNode }) => {
  useShopifyAnalytics();
  useGoogleAnalytics();
  useMetaTracking();
  useMicrosoftClarity();
  return <>{children}</>;
};

const App = () => {
  const [queryClient] = useState(() => new QueryClient());
  useEffect(() => {
    if (import.meta.env.FLEXIKNEE_PREVIEW) void preparePreviewEvents();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-center" />
        <Analytics beforeSend={import.meta.env.FLEXIKNEE_PREVIEW ? (event) => {
          if (event.type !== "event") return event;
          const url = new URL(event.url, window.location.origin);
          return { ...event, url: url.origin + url.pathname };
        } : undefined} />
        <SpeedInsights />
        <BrowserRouter>
          <ScrollToTop />
          <FullAnalyticsProvider>
            <main>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/cart" element={<CartReturn />} />
                  <Route path="/product/:handle" element={<ProductRoute />} />
                  <Route path="/products/:handle" element={<ShopifyProductReturn />} />
                  <Route path="/track-order" element={<TrackOrder />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/shipping-policy" element={<ShippingPolicy />} />
                  <Route path="/refund-policy" element={<RefundPolicy />} />
                  <Route path="/foundation" element={<Navigate to="/why-flexiknee" replace />} />
                  <Route path="/why-flexiknee" element={<WhyFlexiKnee />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/knee-quiz" element={<KneeQuiz />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/editorial-team" element={<EditorialTeam />} />
                  <Route path="/editorial-policy" element={<Navigate to="/editorial-team" replace />} />
                  <Route path="/guides/do-knee-massagers-actually-work-guide" element={<Navigate to="/guides/do-knee-massagers-work" replace />} />
                  <Route path="/guides/heat-or-ice-knee-pain" element={<Navigate to="/guides/heat-vs-ice-for-knees" replace />} />
                  <Route path="/guides/knee-pain-hiking" element={<Navigate to="/guides/knee-pain-when-hiking" replace />} />
                  <Route path="/guides/knee-pain-squatting" element={<Navigate to="/guides/knee-pain-when-squatting" replace />} />

                  <Route path="/guides/knee-stiffness-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/guides/why-do-my-knees-feel-tight-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/guides/knees-hurt-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/knee-stiffness-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/why-do-my-knees-feel-tight-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/knees-hurt-after-resting" element={<Navigate to="/guides/knee-pain-getting-up-after-sitting" replace />} />
                  <Route path="/guides/patellofemoral-pain-syndrome" element={<Navigate to="/guides/pain-behind-kneecap" replace />} />
                  <Route path="/patellofemoral-pain-syndrome" element={<Navigate to="/guides/pain-behind-kneecap" replace />} />
                  <Route path="/guides/running-shoes-knee-pain" element={<Navigate to="/guides/best-running-shoes-knee-pain" replace />} />
                  <Route path="/guides/sharp-knee-pain-causes" element={<Navigate to="/guides/sharp-knee-pain-guide" replace />} />
                  <Route path="/guides/what-causes-knee-pain" element={<Navigate to="/guides/what-causes-knee-pain-guide" replace />} />
                  <Route path="/guides/running-shoes-knee-pain-causes-fixes" element={<Navigate to="/guides/best-running-shoes-knee-pain" replace />} />
                  <Route path="/guides/running-shoes-knee-pain-discomfort" element={<Navigate to="/guides/best-running-shoes-knee-pain" replace />} />
                  <Route path="/guides/post-exercise-knee-pain-guide" element={<Navigate to="/guides/knee-pain-after-exercise" replace />} />
                  <Route path="/guides/sore-knees-after-workout" element={<Navigate to="/guides/knee-pain-after-exercise" replace />} />
                  <Route path="/guides/knee-pain-after-exercise-but-not-during" element={<Navigate to="/guides/knee-pain-after-exercise" replace />} />
                  <Route path="/guides/knee-pain-location-map-2026" element={<Navigate to="/guides/knee-pain-locations-visual-guide" replace />} />
                  <Route path="/guides/pain-in-the-knee-causes-locations" element={<Navigate to="/guides/knee-pain-locations-visual-guide" replace />} />
                  <Route path="/guides/daily-knee-comfort-routine" element={<Navigate to="/guides/daily-knee-care-routine" replace />} />
                  <Route path="/guides/heat-or-ice-knee-pain-situations" element={<Navigate to="/guides/heat-vs-ice-for-knees" replace />} />
                  <Route path="/guides/heat-or-ice-knee-pain-science" element={<Navigate to="/guides/heat-vs-ice-for-knees" replace />} />
                  <Route path="/guides/index.html" element={<Navigate to="/guides" replace />} />
                  <Route path="/guides" element={<Guides />} />
                  <Route path="/guides/symptoms" element={<GuideCategoryPage categoryKey="symptoms" />} />
                  <Route path="/guides/activities" element={<GuideCategoryPage categoryKey="activities" />} />
                  <Route path="/guides/aging-women" element={<GuideCategoryPage categoryKey="aging-women" />} />
                  <Route path="/guides/daily-routines" element={<GuideCategoryPage categoryKey="daily-routines" />} />
                  <Route path="/guides/supplements" element={<GuideCategoryPage categoryKey="supplements" />} />
                  <Route path="/guides/devices" element={<GuideCategoryPage categoryKey="devices" />} />
                  <Route path="/guides/:slug" element={<GuideArticle />} />
                  <Route path="/admin" element={<AdminAuth />} />
                  <Route path="/admin/returns" element={<AdminReturns />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
          </FullAnalyticsProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
