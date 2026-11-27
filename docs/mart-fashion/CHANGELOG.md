# MART Fashion — Changelog

## 2026-11-27 — Planning and initial audit pushed
- Added seven planning files: 01_PRD, 02_TRD, 03_APP_FLOW, 04_UI_UX_DESIGN_SPEC, 05_BACKEND_SCHEMA, 06_IMPLEMENTATION_PLAN, 07_TESTING_QA.
- Added PROGRESS, TASKS, CHANGELOG, DECISIONS and REPOSITORY_AUDIT.
- Created branch feature/mart-fashion from main.
- Audited Next.js/React stack, Firestore runtime, product variants, storefront routes, product API/pricing, checkout quote, admin product variant UI and CI workflow.
- No application source code, production data, secrets, merge or deployment changed.
- Validation: GitHub file writes returned commit SHAs. No tests/build were executed.

## 2026-11-27 — Initial checkout/variant flow review
- Verified lib/checkout.ts resolves selected variant and checks variant-specific stock before calculating order quote.
- Verified app/api/orders/route.ts persists variantId and options in order line input.
- Remaining check: native stock reservation/release/cancel internals in lib/firestore.ts.
- No application behavior changed.

## Entry format for future changes
### YYYY-MM-DD — Short title
- **Task ID:**
- **Files:**
- **Reason:**
- **Behavioral impact:**
- **Validation:**
- **Commit:**
- **Rollback:**
