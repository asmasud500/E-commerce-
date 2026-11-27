# MART Fashion — Testing & QA Plan

## Environments/devices
Android Chrome (including low-memory/older Android), iOS Safari, desktop Chrome/Firefox/Safari/Edge, 360–430px mobile, tablet and desktop, slow network and failed image loads.

## Storefront
- Home/listing/category/detail render without overflow.
- Search, category, filters, sort and pagination return correct items.
- Required size/colour selection blocks invalid add.
- Variant-specific price and stock display correctly.
- Out-of-stock variant cannot be added.
- Cart quantity, coupon and totals remain correct.
- Checkout validates price/stock on server.
- Account, order tracking, payment and wishlist regressions pass.

## Runway
- Initial look and six-look order are correct.
- 5000ms autoplay; pause/resume and progress 01–06.
- Previous/next, keyboard, drag and touch swipe.
- Popup and product pins map to correct catalog items.
- Required size prompts appear.
- Individual and full-look additions use correct variants.
- Bag dialog, focus handling, Escape close and live announcements.
- Reduced motion, resize/orientation and broken-asset fallback.

## Admin
Authentication/authorization, product CRUD, variants, unique SKU, inventory adjustments, order status, coupons, staff roles and audit logs.

## Security
Client price tampering, variant substitution, negative/oversized quantities, coupon abuse, unauthorized admin calls, CSRF/session behavior, rate limits, secret exposure and PII/payment leakage in logs.

## Accessibility
Keyboard-only operation, visible focus, dialog focus trap/restore, labels, screen-reader status, contrast, reduced motion, meaningful image alt text and 44px touch targets.

## Performance
Baseline and post-change Lighthouse/Core Web Vitals; responsive image selection; layout shift; image payload; no unnecessary preload of all runway models; animation avoids layout thrash; test throttled network and low-end Android.

## Release gates
No critical security/accessibility issues; core checkout and stock validation verified; runway source data complete; preview smoke tests pass; owner explicitly approves release. A test is DONE only when its command, result and commit are recorded.
