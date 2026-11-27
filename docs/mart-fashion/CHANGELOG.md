## 2026-11-28 — IMP-01: Fashion-first homepage defaults\n- **Task ID:** IMP-01\n- **Files:** app/page.tsx; .github/workflows/ci.yml\n- **Reason:** Begin the storefront transformation using existing live catalog data without changing checkout or product records.\n- **Behavioral impact:** Homepage fallback metadata, hero copy, quick links and section labels now use fashion-store language; admin-defined content remains authoritative. Quick links use supported product filters. CI push trigger includes feature/mart-fashion.\n- **Validation:** Not yet run. No test/build success is claimed.\n- **Commits:** 0c77055, 28308ab, 32ff6a4, cbb90e1\n- **Rollback:** Revert the listed commits or restore app/page.tsx and .github/workflows/ci.yml from the previous feature branch commit.\n\n# MART Fashion — Changelog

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
