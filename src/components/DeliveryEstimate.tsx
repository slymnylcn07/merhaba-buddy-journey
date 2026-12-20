import { Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { getDeliveryWindow, HANDLING_WINDOW, addBusinessDays } from "@/lib/delivery-estimates";
import { getShippingPolicy } from "@/lib/shipping-policy";
import { getMarketCountry } from "@/lib/market";

interface DeliveryEstimateProps {
  className?: string;
  currencyCode?: string;
  compact?: boolean;
  /** @deprecated Shipping costs are confirmed at checkout. */
  freeShipping?: boolean;
}

export const DeliveryEstimate = ({
  className = "",
  currencyCode,
  compact = false,
}: DeliveryEstimateProps) => {
  const country = getMarketCountry();
  const shippingPolicy = getShippingPolicy(country);
  const matchingMarket = country.toUpperCase() === shippingPolicy.country &&
    (!currencyCode || currencyCode === shippingPolicy.currencyCode);

  const deliveryWindow = getDeliveryWindow(country);
  const now = new Date();
  const startDate = addBusinessDays(now, HANDLING_WINDOW.min + deliveryWindow.min);
  const endDate = addBusinessDays(now, HANDLING_WINDOW.max + deliveryWindow.max);
  const formatter: Intl.DateTimeFormat & { formatRange?: (start: Date, end: Date) => string } =
    new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
  const arrival = formatter.formatRange?.(startDate, endDate) ??
    `${formatter.format(startDate)} – ${formatter.format(endDate)}`;

  return (
    <div className={`flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-3 ${compact ? "py-2" : "py-2.5"} ${className}`}>
      <Truck aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-blue-600" />
      <div className="min-w-0 space-y-0.5 text-xs leading-4">
        <p className="flex flex-wrap gap-x-2">
          <span className="font-semibold text-slate-950">
            {matchingMarket ? `Delivery to ${shippingPolicy.marketLabel}` : "Delivery"}
          </span>
          {matchingMarket && <span className="whitespace-nowrap text-slate-600">Est. {arrival}</span>}
        </p>
        <p className="flex flex-wrap gap-x-2 text-slate-600">
          <span>Cost confirmed at checkout</span>
          <Link to="/shipping-policy" className="font-semibold text-blue-700 underline underline-offset-2">
            Shipping policy
          </Link>
        </p>
      </div>
    </div>
  );
};
