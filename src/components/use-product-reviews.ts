import { useQuery } from "@tanstack/react-query";
import { readPublishedReviews } from "@/data/verified-order-feedback";
import { storefrontApiRequest } from "@/lib/shopify";

const query = `query VerifiedReviews($handle: String!) {
  product(handle: $handle) {
    metafield(namespace: "custom", key: "flexiknee_verified_reviews") { value }
  }
}`;

export function useProductReviews(handle: string | undefined) {
  return useQuery({
    queryKey: ["product-reviews", handle],
    queryFn: async ({ signal }) => {
      if (!handle) throw new Error("Missing product");
      const result = await storefrontApiRequest<{product: {metafield: {value: string}|null}|null}>(query, {handle}, signal);
      if (!result.data.product) throw new Error("Unknown product");
      return readPublishedReviews(result.data.product.metafield?.value);
    },
    enabled: Boolean(handle),
    staleTime: 300_000,
    retry: false,
  });
}
