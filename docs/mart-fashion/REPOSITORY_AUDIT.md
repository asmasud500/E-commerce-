# MART Fashion — Repository Audit

**Audit date:** 2026-11-27 | **Audited ref:** main | **Working branch:** feature/mart-fashion  
Read-only source inspection. No app code, production data, secrets or deployment settings changed.

## 1. Architecture
- Next.js 15, React 19, TypeScript 5.9.
- Firestore REST adapter in lib/firestore.ts is runtime data layer.
- Prisma schema is retained for optional PostgreSQL-to-Firestore migration tooling, not current runtime source of truth.
- Cloudflare Workers/OpenNext deployment with Wrangler.
- CI: Node 22, npm ci, security tests, TypeScript, Next build, Cloudflare build.
- Do not run demo seed against production.

## 2. Storefront
- Home: app/page.tsx; dynamic server page loads categories, published/in-stock products, flash sales, images, banners, reviews and settings. Current copy is generic marketplace/online-shopping language.
- Listing: app/products/page.tsx; query/category/featured/sort, product cards.
- Detail: app/products/[slug]/page.tsx; gallery, ProductActions, reviews and related products.
- Shared UI: components/StoreHeader.tsx, StoreFooter.tsx, components/home/ProductCard.tsx, components/MobileNav.tsx.
- Global styles: app/globals.css has layered legacy and premium-boutique CSS. New styles should be scoped to avoid regressions.

## 3. Catalog and variants
- Prisma Product metadata describes options and variants as JSON; do not treat it as live Firestore schema.
- lib/product-variants.ts has generateVariantCombinations, variantKey, resolveProductVariant and normalizeVariants.
- ProductActions supports option selection, variant price/stock, add-to-bag, buy-now and bulk variant rows.
- app/admin/products/[id]/page.tsx supports option definitions, variant generation/manual addition, per-variant SKU/price/sale/stock and duplicate-combination/SKU validation.
- app/api/products/route.ts returns published, available products and effective prices.
- lib/checkout.ts buildQuote resolves selected variant, validates option selection, uses variant-specific price and checks selected variant stock before creating quote lines.
- app/api/orders/route.ts passes variantId and options into order-item data. Native reservation internals still require inspection.

## 4. Runway
- No runway component/route found in inspected tree.
- Need dedicated route/component and look-to-product mapping.
- Source brief incomplete: missing native catalog JSON, exact product mappings/prices/shop links and later script behavior. Pixel-exact and live-catalog integration remain blocked until supplied.
- Styling bag can be a client shortlist; checkout must use real IDs and server validation.

## 5. Backend risks
- Firestore is runtime source of truth. Reconcile any data changes with actual Firestore document shape.
- Prisma OrderItem lacks explicit variant snapshot fields, but Prisma is not runtime schema; inspect actual Firestore writes before schema decisions.
- README warns generic Prisma-compatible transaction wrapper is not a real transaction; selected high-risk paths use native Firestore transactions.
- Verify native reservation/release/cancel logic handles variant-level stock, not only parent product stock.
- Do not create parallel variant model without proof of need.

## 6. Admin/operations
Existing admin routes include products, inventory, orders, returns, customers, coupons, gift cards, marketing, categories, integrations, payment and store settings. Reuse existing workflows where sound. No live catalog edits during this work.

## 7. CI/CD
.github/workflows/ci.yml runs npm ci, npm run test:security, npx tsc --noEmit, npm run build and npm run cf:build on main pushes and pull requests targeting main. A feature push alone does not trigger CI; PR targeting main does. CI has not been executed in this audit.

## 8. Initial gap analysis
| Area | Current state | Gap/action | Priority |
|---|---|---|---|
| Fashion brand shell | Generic marketplace copy + boutique CSS layer | Fashion identity/content and scoped shell | P1 |
| Variant model | Existing JSON options/variants + helpers/UI | Verify reservation and stock lifecycle | P0 |
| Runway | Not found | Build isolated feature after full brief | P1 |
| Look catalog | Exact catalog data absent | Owner supplies JSON, item mapping, prices and links | P0 blocker |
| Admin catalog | Variant editor exists | Test SKU/size/colour workflows | P1 |
| Checkout/payment | Existing quote/order/payment integration | Regression test; preserve | P0 |
| Styling bag | New feature | Integrate validated product/variant IDs | P1 |
| QA baseline | CI commands defined | Execute safely in isolated environment | P0 |

## 9. Next actions
1. Inspect createOrderWithStockReservation and stock release/cancel code.
2. Review cart, checkout and admin variant tests.
3. Run baseline checks in isolated environment without production credentials/data.
4. Publish final gap analysis/backlog.
5. Request complete runway source/catalog data before exact implementation.

## Evidence inspected
package.json, README.md, wrangler.jsonc, next.config.ts, prisma/schema.prisma, lib/firestore.ts, lib/product-variants.ts, lib/products/pricing.ts, lib/checkout.ts, app/page.tsx, app/products/page.tsx, app/products/[slug]/page.tsx, app/products/[slug]/ProductActions.tsx, app/api/products/route.ts, app/api/checkout/quote/route.ts, app/api/orders/route.ts, app/admin/products/[id]/page.tsx, .github/workflows/ci.yml, tests/product-variants.test.mjs, app/globals.css.


## 10. Checkout and variant reservation — verified
- app/api/checkout/quote/route.ts validates request shape and calls buildQuote.
- lib/checkout.ts resolves selected option combinations through resolveProductVariant, applies variant-specific price and checks variant-specific stock before returning a quote.
- app/api/orders/route.ts uses the same buildQuote path, rejects duplicate product+option selections and sends variantId/options in each order line.
- lib/firestore.ts createOrderWithStockReservation performs a native Firestore read-write transaction. It reads product documents, validates parent stock, validates selected option combinations, decrements each selected variant stock and parent product aggregate stock, then writes order, order items and held stock reservations atomically.
- Reservations retain variantOptions. Expired pending-order release and pending-payment rejection restore the matching variant stock and parent aggregate stock in their native transaction.
- Finding: current variant inventory lifecycle is designed to preserve size/colour stock across checkout and expiry/rejection. Keep this flow unchanged unless tests reveal a defect; add runway tests around it rather than introducing a second inventory system.
- Evidence: app/api/checkout/quote/route.ts, lib/checkout.ts, app/api/orders/route.ts and lib/firestore.ts (createOrderWithStockReservation, releaseOrderStockAtomically, rejectPendingOrderAtomically).
\n\n## 11. Implementation checkpoint (2026-11-28)\n- IMP-01 changed only homepage fallback content in app/page.tsx: title/description defaults, hero text/CTA, category/trending/new-arrival labels and quick links. Existing settings still override defaults.\n- The quick link for featured styles uses the supported `featured=true` filter; `sort=popular` was not supported and was not shipped.\n- .github/workflows/ci.yml now includes `feature/mart-fashion` in the push branch filter so subsequent branch commits should run the existing validation job. No deployment step was added.\n- GitHub commit status for the latest homepage commit returned no checks; test/build execution remains unverified.\n- IMP-01 is therefore NEEDS REVIEW, not DONE.\n\n- IMP-02 sets the default branding in lib/store/branding.ts to MART Fashion with an editorial layout preset, square buttons and sharp corners. Existing saved store settings remain authoritative; navy/orange defaults are preserved. Header/footer and product metadata fallback labels updated. Validation pending.\n\n## 12. IMP-03 catalog filtering\n- Added a generic size/colour filter helper that discovers only in-stock values from existing variant options; it recognizes both Color and Colour key spelling.\n- Listing filters require one available variant to satisfy all selected options. Product card price is derived from the matching variant set, avoiding display of an unrelated size/colour price.\n- Legacy products remain visible when no fashion option filter is selected.\n- Isolated Node 22 tests: 5 passed, 0 failed. Full project typecheck/build and existing regression suite remain pending.\n