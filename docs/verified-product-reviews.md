# FlexiKnee product review moderation

Customer submissions use the existing /api/contact handler. They are never published directly. Treat any request, claimed identity and message text as untrusted. A submitted address alone is not verification.

1. Find the order in Shopify. Confirm that it is a paid, non-test order containing the exact product and that delivery has taken place. Check the submitted email against the actual order. Confirm the review and permission with the buyer through the address on the order, never a different reply address. Do not send marketing.
2. Check the private moderation record for this order and product to prevent duplicates. Keep the mapping between a new random UUID and order private. Apply the same checks to low and high ratings. Never publish personal or health information. If edits are needed, request an updated submission.
3. In Shopify admin, open the product and edit the JSON metafield custom.flexiknee_verified_reviews. This field is publicly readable. Append only id (random UUID), rating (integer 1 to 5), body (approved text, max 2000 characters), createdAt (ISO date), approved (true) and verified (true) to the existing JSON array. Start from [] only for a blank field. Never put private submissions, names, email, order numbers or tokens in this field.
4. Open Write a review on the product page after cache expiry (five minutes). Verify the newly approved feedback. Remove a withdrawn entry by its random UUID. This separate list never updates the displayed marketplace ratings or structured data. Do not seed sample or imported reviews.
