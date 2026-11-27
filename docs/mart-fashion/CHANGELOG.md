## 2026-11-28 — IMP-03: Size/colour filters for fashion catalog
- **Task ID:** IMP-03
- **Files:** app/products/page.tsx, lib/fashion-filters.ts, tests/fashion-filters.test.mjs
- **Reason:** Make existing size/colour variants discoverable from the product listing.
- **Behavioral impact:** Listing derives filter choices from in-stock variants; filters require a single variant matching all selected options; card price uses the matching variant price. Legacy products remain visible when no option filters are selected.
- **Validation:** Isolated Node 22 test run: 5 tests passed, 0 failed; helper-only strict TypeScript compile passed. Full Next.js typecheck/build and regression suite not yet run.
- **Commits:** f9d8b56, 5d7e4f6, 6318b5d, 52bda89, 6998e4b, 7286ef5, 7943cf9, 73e56c8, 7027977
- **Rollback:** Revert the listed commits; remove the helper/test and restore the previous listing page.

## 2026-11-28 — Cross-AI continuation footprint
- **Task ID:** DOC-04
- **Files:** docs/mart-fashion/AI_HANDOFF.md, docs/mart-fashion/CODEMAP.md, TASKS.md, PROGRESS.md
- **Reason:** Allow another AI/developer to resume from the exact checkpoint and find changed code quickly.
- **Behavioral impact:** Documentation only; no application behavior changed.
- **Validation:** Reviewed file paths and current task statuses against the feature branch.
- **Commits:** b5a8629, 98da138 (plus tracker updates)
- **Rollback:** Revert the documentation commits.

## 2026-11-28 — IMP-02: MART Fashion brand defaults
- **Task ID:** IMP-02
- **Files:** lib/store/branding.ts, components/StoreHeader.tsx, components/StoreFooter.tsx, app/api/storefront/config/route.ts, app/products/[slug]/page.tsx
- **Reason:** Establish MART Fashion as the fallback storefront identity while preserving saved store settings.
- **Behavioral impact:** Default store name/tagline changed to MART Fashion; default layout preset is editorial with square buttons and sharp corners; navy #131921 and orange #ff6801 are retained. Header/footer and product metadata fallbacks use MART Fashion.
- **Validation:** Not yet run; no test/build success is claimed.
- **Commits:** 124d879, cf03d9d, 55717ff, 6482ac6, 71b7172, eec3fe9, 7fb272d, 95077ca
- **Rollback:** Revert these commits or restore the previous branding defaults and fallback labels.

## 2026-11-28 — IMP-01: Fashion-first homepage defaults
- **Task ID:** IMP-01
- **Files:** app/page.tsx; .github/workflows/ci.yml
- **Reason:** Begin the storefront transformation using existing live catalog data without changing checkout or product records.
- **Behavioral impact:** Homepage fallback metadata, hero copy, quick links and section labels now use fashion-store language; admin-defined content remains authoritative. Quick links use supported product filters. CI push trigger includes feature/mart-fashion.
- **Validation:** Not yet run. No test/build success is claimed.
- **Commits:** 0c77055, 28308ab, 32ff6a4, cbb90e1
- **Rollback:** Revert the listed commits or restore app/page.tsx and .github/workflows/ci.yml from the previous feature branch commit.

# MART Fashion — Changelog

## 2026-11-27 — Planning, handoff and repository audit
- Added seven planning files: 01_PRD, 02_TRD, 03_APP_FLOW, 04_UI_UX_DESIGN_SPEC, 05_BACKEND_SCHEMA, 06_IMPLEMENTATION_PLAN, 07_TESTING_QA.
- Added PROGRESS, TASKS, CHANGELOG, DECISIONS and REPOSITORY_AUDIT.
- Created feature/mart-fashion from main.
- Audited Next.js/React stack, Firestore runtime, product variants, storefront routes, pricing/quote, admin variant editor, order creation and stock reservation/release.
- Verified selected variant stock is decremented atomically with order creation; variantOptions are stored in reservations and used to restore variant stock on release.
- No application source code, production data, secrets, merge or deployment changed.
- Validation: GitHub file writes returned commit SHAs. CI/tests/build have not been executed.

## Entry format for future changes
### YYYY-MM-DD — Short title
- **Task ID:**
- **Files:**
- **Reason:**
- **Behavioral impact:**
- **Validation:**
- **Commit:**
- **Rollback:**
