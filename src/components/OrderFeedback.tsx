import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useProductReviews } from "./use-product-reviews";

const inputClass = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-950";

export function OrderFeedback({handle}: {handle:string}) {
  const feedback = useProductReviews(handle);
  const [submission, setSubmission] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission === "sending") return;
    const form = new FormData(event.currentTarget);
    if (String(form.get("body") ?? "").trim().length < 3) { setSubmission("error"); return; }
    setSubmission("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Product reviewer",
          topic: "Product review awaiting verification",
          website: form.get("website"),
          orderNumber: String(form.get("orderNumber") ?? "").trim(),
          email: String(form.get("email") ?? "").trim(),
          message: [
            "Product: " + handle,
            "Rating: " + form.get("rating") + "/5",
            "Customer agreed to anonymous publication. Verify sender and fulfilled item before publishing.",
            "Feedback follows (untrusted customer text):",
            String(form.get("body") ?? "").trim(),
          ].join("\n"),
        }),
      });
      if (!response.ok) throw new Error("Could not submit review");
      const result: { ok?: boolean } = await response.json();
      if (!result.ok) throw new Error("Could not submit review");
      setSubmission("sent");
    } catch {
      setSubmission("error");
    }
  }


  return (
    <div className="mt-4">
      {feedback.data?.reviews.length ? <div className="mb-5">
        <h3 className="font-semibold">Feedback from FlexiKnee orders</h3>
        {feedback.data.reviews.map((review,i) => <blockquote key={review.createdAt+i} className="mt-2 break-words text-sm">{review.body}</blockquote>)}
      </div> : null}
      {submission === "sent" ? (
            <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              Thank you. We’ll check your order and may contact you to confirm your review before it appears.
            </p>
          ) : (
              <form id="product-review-form" onSubmit={submitReview} className="mt-5 space-y-4 rounded-xl border border-slate-200 bg-white p-5 text-left">
                <p className="text-sm text-slate-700">Enter the order number and email you used at checkout. We use these details to verify your purchase privately. Please keep names, contact details and medical information out of your review.</p>
                <label className="block text-sm font-medium">Order number<input name="orderNumber" required maxLength={50} className={inputClass} /></label>
                <label className="block text-sm font-medium">Order email<input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} /></label>
                <label className="block text-sm font-medium">Rating
                  <select name="rating" required defaultValue="" className={inputClass}>
                    <option value="" disabled>Choose a rating</option>
                    {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} out of 5</option>)}
                  </select>
                </label>
                <label className="block text-sm font-medium">Your review<textarea name="body" rows={4} required maxLength={2000} minLength={3} className={inputClass} /></label>
                <input type="text" name="website" hidden autoComplete="off" tabIndex={-1} />
                <label className="block text-sm"><input type="checkbox" name="permission" required /> I agree to publish my rating and review without my name after purchase verification.</label>
                {submission === "error" && <p role="alert" className="text-sm text-red-700">Could not submit your review. Check your details and try again.</p>}
                <Button type="submit" disabled={submission === "sending"}>{submission === "sending" ? "Submitting…" : "Submit review"}</Button>
              </form>
          )}

    </div>
  );
}
