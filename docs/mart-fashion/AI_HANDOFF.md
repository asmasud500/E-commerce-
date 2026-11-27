# MART Fashion — AI Handoff (Start Here)

**Repository:** https://github.com/asmasud500/E-commerce-  
**Working branch:** `feature/mart-fashion`  
**Base branch:** `main`  
**Current status:** Documentation pushed; repository audit substantially complete; first storefront/branding changes are in progress and awaiting validation.  
**Last updated:** 2026-11-28

## Before changing anything
1. Read `PROGRESS.md`.
2. Read `TASKS.md` and select the first task that is not DONE.
3. Read `CHANGELOG.md` and `DECISIONS.md`.
4. Read `REPOSITORY_AUDIT.md`.
5. Read all seven planning docs `01_PRD.md` through `07_TESTING_QA.md`.
6. Check the current branch head and inspect the latest diff against main.

## Current completed/started work
- Seven planning documents and handoff trackers have been committed to this branch.
- Audit confirmed Next.js 15 / React 19 / TypeScript 5.9, Firestore runtime data layer, Cloudflare OpenNext deployment, and CI scripts.
- Existing product variants are JSON-backed and supported by helpers/admin UI.
- Existing checkout quote and order stock reservation flow validates and updates selected variant stock; do not replace this with a second inventory system.
- IMP-01: homepage fallback content updated for fashion positioning. Status NEEDS REVIEW; tests not yet run.
- IMP-02: MART Fashion fallback brand name/tagline and editorial/square/sharp defaults updated, including the storefront config API fallback. Saved admin settings still override defaults. Status NEEDS REVIEW; full app validation pending.
- IMP-03: in-stock size/colour filters added to listing; product card price uses matching variants. Isolated Node tests 5/5 pass; full app validation pending.
- CI workflow push filter was extended to include this feature branch. No CI result has been verified yet.

## Next exact tasks
1. Run the full existing security suite, TypeScript check, Next build and Cloudflare build in an isolated environment with no production credentials/data. Only IMP-03 helper tests (5/5) and helper-only strict TypeScript compile have passed so far. Commands are recorded in PROGRESS.md.
2. Finish the gap analysis and prioritize work.
3. Obtain the complete Runway source brief, native catalog JSON, exact product-to-look mapping, prices, variants, shop URLs and missing JavaScript sections. The prior brief was truncated after part of section 5.3 and user explicitly required exact source values; do not invent any.
4. Once complete source data is available, implement the isolated Try the Look component and connect it to existing product/variant IDs and checkout quote validation.

## Safety / release rules
- Do not modify production catalog/order data.
- Do not add fabricated products, prices, shop URLs, images or inventory.
- Do not expose secrets or change production environment settings.
- Do not merge to main or deploy without the owner's separate explicit approval.
- Every code task must have a task ID, affected paths, reason, test evidence, commit SHA and rollback note.
- Update PROGRESS.md, TASKS.md and CHANGELOG.md with every task batch. Add architecture decisions to DECISIONS.md.
- Mark tasks DONE only after verified evidence. Use NEEDS REVIEW or BLOCKED honestly.

## Quick navigation
- Product requirements: `01_PRD.md`
- Technical requirements: `02_TRD.md`
- User/application flows: `03_APP_FLOW.md`
- UI/UX specification: `04_UI_UX_DESIGN_SPEC.md`
- Data mapping: `05_BACKEND_SCHEMA.md`
- Phases and handoff: `06_IMPLEMENTATION_PLAN.md`
- QA cases: `07_TESTING_QA.md`
- Live checkpoint: `PROGRESS.md`
