# MART Fashion — Technical Requirements Document

**Version:** 1.0 | **Status:** Audit-aligned proposal

## Current verified stack
- Next.js 15, React 19, TypeScript 5.9.
- Firestore runtime adapter in lib/firestore.ts.
- Prisma schema exists as optional PostgreSQL migration/source description, not current runtime database.
- Cloudflare Workers/OpenNext deployment; Wrangler config.
- Node 22 CI: npm ci, security tests, TypeScript, Next build and Cloudflare build.

## Architecture rules
- Preserve current stack and working integrations.
- Keep privileged admin operations server-side with role checks.
- Firestore/server is authoritative for product price, stock, discount and order state.
- Keep runway look/presentation data separate from live catalog records; map by stable product/variant IDs.
- Use reusable design tokens/components and semantic accessible controls.
- Avoid schema migration until actual Firestore data model and routes are audited.

## Runway implementation requirements
- Isolated custom element runway-section; guard duplicate custom-element registration.
- Desktop breakpoint 1100px; flexible stage + 380px details panel; 88px desktop header.
- Mobile uses supplied 109vh behavior, validated against safe areas/browser chrome.
- Six-look order: model-1, model-5, model-4, model-6, model-3, model-2.
- Autoplay 5000ms; no duplicate timers; pause on hidden document/reduced motion.
- Cleanup observers, listeners and timers on disconnect.
- Use requestAnimationFrame for drag; avoid repeated layout reads.
- Dialog: focus management, escape/close, background scroll lock, status announcements.
- Do not fabricate missing source data or exact geometry.

## Data and API
Reuse existing product APIs and variant helpers. Browser may hold a shortlist, but checkout submits product/variant identifiers; server revalidates current price, stock and eligibility. Preserve existing checkout/payment/order contracts.

## Security
Server-side validation; role checks on every admin endpoint; secure session cookies; protect state-changing requests; secrets never enter client bundles; log admin changes without secrets/PII.

## Performance
Responsive images, explicit dimensions, lazy-load below fold, preload only first runway model, fallback on image failure, test low-memory Android and slow networks.

## Deployment
Use existing CI and Cloudflare workflow. Preview/release only after owner authorization. No secret edits, production data changes, merge or deployment as part of this branch work without explicit approval.

## Blockers for pixel-exact runway
Incomplete source brief, missing native-catalog JSON, missing script sections, missing exact product/variant prices and links, missing font binary. Request full source export or remaining brief.
