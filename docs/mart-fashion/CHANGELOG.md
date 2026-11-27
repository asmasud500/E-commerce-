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
