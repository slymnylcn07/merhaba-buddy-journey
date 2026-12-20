import { Truck } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getDeliveryWindow,
  HANDLING_WINDOW,
  addBusinessDays,
  formatDeliveryDate,
} from "@/lib/delivery-estimates";
import { getShippingPolicy } from "@/lib/shipping-policy";
import { getMarketCountry } from "@/lib/market";

interface DeliveryEstimateProps {
  className?: string;
  /** Whether the cart appears to meet its market's free-shipping threshold. */
  freeShipping?: boolean;
  currencyCode?: string;
  /** Sepet gibi dar alanlar icin kucuk surum */
  compact?: boolean;
}

/**
 * The selected market provides an arrival estimate. Checkout confirms shipping
 * availability and charges for the delivery address.
 */
export const DeliveryEstimate = ({
  className = "",
  freeShipping = false,
  currencyCode,
  compact = false,
}: DeliveryEstimateProps) => {
  const country = getMarketCountry();
  const shippingPolicy = getShippingPolicy(country);
  const matchingMarket = country.toUpperCase() === shippingPolicy.country &&
    (!currencyCode || currencyCode === shippingPolicy.currencyCode);

  const window_ = getDeliveryWindow(country);
  const now = new Date();
  const startDate = formatDeliveryDate(
    addBusinessDays(now, HANDLING_WINDOW.min + window_.min),
  );
  const endDate = formatDeliveryDate(
    addBusinessDays(now, HANDLING_WINDOW.max + window_.max),
  );

  return (
    <div
      className={`flex items-center rounded-2xl border border-blue-100 bg-blue-50/70 ${
        compact ? "gap-2.5 px-3 py-2" : "gap-3 px-4 py-3"
      } ${className}`}
    >
      <span
        className={`flex flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm ${
          compact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <Truck aria-hidden="true" className={compact ? "h-4 w-4 text-blue-600" : "h-5 w-5 text-blue-600"} />
      </span>
      <div className="min-w-0 text-left">
        <p className={`font-bold text-slate-950 ${compact ? "text-xs leading-4" : "text-sm leading-5"}`}>
          Shipping and delivery
        </p>
        {matchingMarket && (
          <p className={`text-slate-600 ${compact ? "text-[11px] leading-4" : "text-xs leading-5"}`}>
            Estimated arrival for {shippingPolicy.marketLabel} · {startDate} – {endDate}
          </p>
        )}
        <p className={`text-slate-600 ${compact ? "text-[11px] leading-4" : "text-xs leading-5"}`}>
          Enter your delivery address at checkout to see available options and shipping costs.
          {freeShipping && matchingMarket && " Free shipping applies to eligible orders and destinations."}
        </p>
        <Link to="/shipping-policy" className="mt-1 inline-block text-xs font-semibold text-blue-700 underline underline-offset-2">
          Shipping policy and regional estimates
        </Link>
      </div>
    </div>
  );
};
