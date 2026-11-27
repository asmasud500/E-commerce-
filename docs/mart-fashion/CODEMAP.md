# MART Fashion — Code Map & Change Footprints

Use this file to locate project changes without searching the entire codebase.

## Implemented / awaiting validation

| Task | File | Purpose | Change marker / lookup |
|---|---|---|---|
| IMP-01 | `app/page.tsx` | Fashion-first homepage fallback copy, metadata, quick links and section labels; live product/catalog loading is unchanged | Search `MART-FASHION IMP-01` |
| IMP-02 | `lib/store/branding.ts` | Default brand name/tagline, editorial layout preset, square buttons, sharp corners; saved settings still override | Search `MART-FASHION IMP-02` |
| IMP-02 | `components/StoreHeader.tsx` | Header fallback brand name | Search `MART-FASHION IMP-02` |
| IMP-02 | `components/StoreFooter.tsx` | Footer fallback brand name | Search `MART-FASHION IMP-02` |\n| IMP-02 | `app/api/storefront/config/route.ts` | API fallback store name used by header/footer | Search `MART-FASHION IMP-02` |
| IMP-02 | `app/products/[slug]/page.tsx` | Product metadata fallback brand name | Search `MART Fashion` in metadata |
| IMP-03 | `lib/fashion-filters.ts` | Derives in-stock size/colour values, matches variants and computes matching variant price | Search `MART-FASHION IMP-03` |
| IMP-03 | `app/products/page.tsx` | Size/colour filters, active chips, matching variant price and fashion listing copy | Search `MART-FASHION IMP-03` |
| IMP-03 | `tests/fashion-filters.test.mjs` | Unit tests for option discovery, matching, legacy behavior and pricing | Run `node --experimental-strip-types --test tests/fashion-filters.test.mjs` |

## Existing code to reuse (do not duplicate)
- `lib/product-variants.ts`: normalize, generate and resolve variant combinations.
- `app/products/[slug]/ProductActions.tsx`: product option selection and cart/buy actions.
- `lib/checkout.ts`: server-side quote validation, selected variant resolution, price and stock checks.
- `app/api/checkout/quote/route.ts`: quote endpoint.
- `app/api/orders/route.ts`: order creation entry point.
- `lib/firestore.ts`: native Firestore stock reservation, decrement and release transactions.
- `app/admin/products/[id]/page.tsx`: admin option/variant editor.
- `components/StoreHeader.tsx`, `components/StoreFooter.tsx`: shared shell.
- `app/globals.css`: existing global style layers; scope new fashion CSS carefully.

## Planned files (not created yet)
- `components/fashion/RunwaySection.tsx` or custom-element equivalent — wait for complete source brief and exact asset URLs.
- `components/fashion/runway-data.ts` — look/product mapping only from owner-provided catalog JSON.
- `app/try-the-look/page.tsx` — route once runway source and assets are verified.
- Associated scoped stylesheet and tests.

## Change-footprint protocol
For each implementation task:
1. Add a task ID comment near the main implementation entry point.
2. Record changed files and why in CHANGELOG.md.
3. Record tests/evidence and commit in PROGRESS.md.
4. Update TASKS.md status.
5. Add a DECISIONS.md entry if architecture or product behavior changes.
6. Add rollback instructions in CHANGELOG.md.
