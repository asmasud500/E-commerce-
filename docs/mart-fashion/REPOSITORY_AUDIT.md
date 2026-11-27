# MART Fashion — Repository Audit

**Audit date:** 2026-11-27  
**Audited ref:** main  
**Working branch:** feature/mart-fashion  
**Scope:** Read-only source inspection. No application code, production data, secrets, or deployment settings changed.

## 1. Verified architecture
- Next.js 15 + React 19 + TypeScript 5.9.
- Runtime data access uses a custom Firestore REST adapter in lib/firestore.ts.
- README states Prisma is retained for optional PostgreSQL-to-Firestore migration tooling; prisma/schema.prisma is not the live runtime schema.
- Cloudflare Workers deployment via OpenNext and Wrangler.
- CI uses Node 22, npm ci, security tests, TypeScript, Next build and Cloudflare build.
- Package scripts include dev, build, cf:build, cf:deploy, cf:preview, db:generate, test:security and demo seed. Do not run demo seed against production.

## 2. Storefront inventory
- Home: app/page.tsx. Server-rendered dynamically; loads categories, published/in-stock products, flash sales, images, banners, reviews and store settings. Current content is generic marketplace/online-shopping language rather than a dedicated fashion editorial experience.
- Product listing: app/products/page.tsx. Supports query, category, featured and sort parameters; uses Firestore collections and ProductCard.
- Product detail: app/products/[slug]/page.tsx with Gallery, ProductActions, reviews and related products.
- Shared UI: components/StoreHeader.tsx, StoreFooter.tsx, components/home/ProductCard.tsx, components/MobileNav.tsx.
- Global styling is concentrated in app/globals.css and includes existing design layers; new fashion styles should be scoped to avoid collateral changes.

## 3. Catalog and variants
- Product model in prisma/schema.prisma describes options and variants as JSON fields; treat this file as migration metadata, not proof of Firestore live shape.
- lib/product-variants.ts already provides generateVariantCombinations, variantKey, resolveProductVariant and normalizeVariants.
- ProductActions.tsx already supports option selection, variant-specific price/stock, add-to-bag, buy-now and bulk variant rows.
- Product API app/api/products/route.ts filters published products and products with available stock, and calculates effective pricing.
- Fashion size/colour behavior can likely extend existing variant infrastructure; avoid introducing a parallel variant system before auditing Firestore records and checkout validation.

## 4. Runway integration assessment
- No existing runway feature was found in the inspected route/component inventory.
- A dedicated route/component and look-to-product mapping will be needed.
- The supplied source brief is incomplete: exact catalog JSON, all product mappings/prices/links and later script sections are absent. Pixel-exact and purchase-connected implementation is blocked until the remaining source data is provided.
- The runway styling bag may be a client shortlist, but checkout must use real product/variant IDs and server-side validation.

## 5. Backend and data risks
- Firestore is the actual runtime source of truth. Any proposed schema changes must be reconciled with lib/firestore.ts and actual Firestore document shape.
- The Prisma schema's OrderItem currently has no explicit variant snapshot fields; because it is not the runtime schema, inspect actual Firestore order documents and checkout writes before deciding whether a change is needed.
- The generic Prisma-compatible transaction wrapper is not necessarily a real Firestore transaction; README explicitly notes that only selected high-risk paths use native transactions. Confirm variant-level stock reservation and checkout semantics before connecting outfit bundles to checkout.
- Product variant stock is represented within the product's variants JSON in the current helper contract. Verify checkout/order reservation code does not only reserve parent product stock.

## 6. Admin and operations
- Existing admin routes include products, inventory, orders, coupons, gift cards, marketing, categories, integrations, payment and store settings.
- Reuse existing product/inventory admin unless audit shows a concrete gap for size/colour SKU management.
- Do not change live catalog data during this work.

## 7. CI/CD
- .github/workflows/ci.yml runs npm ci, npm run test:security, npx tsc --noEmit, npm run build and npm run cf:build on main pushes and pull requests targeting main.
- A feature-branch push alone does not trigger the current CI workflow. A PR targeting main should trigger it. Do not open/merge a PR or deploy without owner instruction.
- CI status has not been run or verified in this audit. Do not report baseline tests as passing.

## 8. Initial gap analysis
| Area | Current state | Gap / action | Priority |
|---|---|---|---|
| Fashion brand shell | Existing generic storefront with warm editorial CSS layer | Define MART Fashion-specific brand and content | P1 |
| Product variants | Existing JSON options/variants + helper/UI | Audit server checkout and stock reservation for variant integrity | P0 |
| Runway | Not found in inspected routes | Build isolated runway after full source brief | P1 |
| Look catalog | Missing exact supplied catalog data | Owner must provide complete JSON/mapping/prices/links | P0 blocker |
| Admin catalog | Existing product/inventory routes | Verify size/colour editing and SKU uniqueness | P1 |
| Checkout/payment | Existing platform integrations | Regression test; do not replace without evidence | P0 |
| Styling bag | New feature | Integrate with existing cart using validated product/variant IDs | P1 |
| QA baseline | CI commands defined | Run safely in isolated environment; no results yet | P0 |

## 9. Next audit actions
1. Inspect cart/checkout quote and order creation for variant IDs, price validation and stock reservation.
2. Inspect product admin save flow for variant normalization and SKU validation.
3. Inspect Firestore indexes and relevant tests.
4. Run baseline checks only in an isolated workspace with no production credentials/data.
5. Publish final technical gap analysis and implementation backlog.

## Evidence files inspected
package.json, README.md, wrangler.jsonc, next.config.ts, prisma/schema.prisma, lib/firestore.ts, lib/product-variants.ts, lib/products/pricing.ts, app/page.tsx, app/products/page.tsx, app/products/[slug]/page.tsx, app/products/[slug]/ProductActions.tsx, app/api/products/route.ts, .github/workflows/ci.yml, tests/product-variants.test.mjs, app/globals.css.
