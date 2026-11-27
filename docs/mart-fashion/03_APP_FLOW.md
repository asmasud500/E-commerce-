# MART Fashion — Application Flow

## Navigation
Home · Men · Women · Unisex · New Arrivals · Best Sellers · Collections · Try the Look · Search · Wishlist · Bag · Account.

## Standard shopping
Home → Category/Collection → Product Listing → Product Detail → choose required size/colour → quantity → Add to Bag → Cart → Checkout → Customer/Delivery → Payment → Confirmation → Tracking.

## Try the Look
Home → Runway (six looks) → navigate by autoplay/arrows/drag/swipe → View Look → popup with numbered pins → select product → select size → add item.
Alternative: “In this look” panel → select sizes for required pieces → Complete the Look → validate all required sizes → Add full look → Styling Bag → checkout.

## Runway states
Idle, Playing, Paused, Dragging, Look Popup, Product Selected, Size Missing, Adding, Styling Bag, Error. All states need keyboard/touch support and screen-reader status.

## Account
Header account action → sign-in or account dashboard → orders, addresses, profile and tracking.

## Admin
Admin login → dashboard → products/categories/variants/inventory → orders/returns/customers/reviews → campaigns/coupons/banners → payments/delivery/settings. Reuse existing routes and permissions; do not invent a second admin system.

## Order lifecycle
Use the existing order model and status transitions after verifying implementation. Customer-facing labels may be mapped to existing statuses; never change stored status semantics without migration review.

## Error/empty states
No products, no results, no available size, out of stock, network failure, invalid coupon, checkout validation failure, payment pending/failed and runway asset failure. Provide actionable recovery without losing user selections.
