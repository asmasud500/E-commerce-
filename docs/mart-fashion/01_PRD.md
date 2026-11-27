# MART Fashion — Product Requirements Document

**Version:** 1.0 | **Status:** Active working plan | **Updated:** 2026-11-27

## Vision
Transform the existing MART e-commerce application into a premium, mobile-first clothing, footwear and accessories store. Extend the current product rather than replacing it. The signature discovery experience is an editorial “Try the Look” runway with six looks, product pins, size selection and complete-outfit shopping.

## Goals
- Create a coherent fashion storefront for mobile and desktop.
- Support fashion products with size, colour, SKU, variant price and variant stock.
- Add editorial collections and a six-look runway experience.
- Preserve verified login, cart, checkout, payments, delivery, orders, admin and Telegram operations.
- Improve accessibility, performance, SEO and maintainability.

## Out of scope
- Greenfield rewrite or database migration without evidence.
- Rebuilding working payment/delivery integrations without audit.
- Importing made-up catalog values, prices, product links or stock.
- Using Nike trademarks/logos or implying Nike affiliation without authorization.
- Production data changes, merge or deployment without owner approval.

## Users
Fashion shoppers on Android/mobile and desktop; returning customers; catalog, inventory and order staff.

## Core journeys
1. Discover: Home → category/collection → listing → product → choose variant → bag → checkout → payment → tracking.
2. Style: Try the Look → choose one of six looks → inspect pins → choose size → add one item or full outfit → bag.
3. Return: Sign in → account/orders/addresses → order tracking or address management.

## Functional requirements
- Home, category, collection, search, listing, product detail, wishlist, cart, checkout, account, tracking and support pages.
- Filters/sorting, product gallery, size/colour selectors, stock states and related products.
- Server-authoritative price, discount, stock and order calculations.
- Runway: six looks; desktop ring and mobile diagonal presentation; 5-second autoplay; arrows, pause, progress, drag/swipe; view-look popup; pins; product panel; size pickers; full-look bundle; accessible bag dialog.
- Admin product/category/variant/inventory/order/campaign workflows, reusing existing capabilities.

## Design direction
Working brand MART Fashion (owner confirmation pending). Editorial minimal/streetwear direction. Proposed tokens: black #111111, white #FFFFFF, surface #F7F7F5, accent #FF6801, border #E5E5E5, muted #777777. Runway component retains its white/black/grey reference styling.

## Success measures
Add-to-cart and checkout completion; product discovery; runway engagement; mobile Core Web Vitals; search zero-result rate; stock/order errors.

## Open inputs
Complete runway source after section 5.3, missing native catalog JSON and script sections 8.1–8.6; exact product/price/variant/shop-link mappings; final brand/audience; confirmed currency and shipping/returns policy. Never invent missing values.

## Acceptance
Responsive core routes; valid variant required; server validates totals/stock; runway works with mouse/touch/keyboard; outfit bag reflects correct variant; existing payment/order flows remain intact; no unapproved production changes.
