# MART Fashion — Architecture & Product Decisions

## Accepted working decisions
| ID | Decision | Reason | Status |
|---|---|---|---|
| ADR-001 | Extend existing MART application; do not greenfield-rewrite | Preserve working checkout, payment, admin and integrations | ACCEPTED |
| ADR-002 | Work on feature/mart-fashion, not directly on main | Protect the default branch and enable review | ACCEPTED |
| ADR-003 | Treat Nike “Try the Look” as interaction/design reference, not automatic brand authorization | Avoid implying Nike affiliation or using protected assets without approval | ACCEPTED |
| ADR-004 | Keep existing stack unless audit demonstrates a concrete need to change | Reduce migration risk | ACCEPTED |
| ADR-005 | Keep all progress and change footprints in-repository | Allow another AI/developer to resume without rereading the whole codebase | ACCEPTED |
| ADR-006 | No merge or production deployment without explicit owner approval | Preserve owner control over release | ACCEPTED |

## Pending decisions
- Final public-facing brand name and logo.
- Target audience: men, women, unisex or all.
- Currency, shipping/tax rules and final product catalog.
- Whether supplied Nike assets/names/links are authorized for public use.
- Exact missing portions of the Runway reference specification.
- Which existing pages should be visually replaced versus retained.

## Decision change protocol
Do not silently overwrite an accepted decision. Add a new ADR with date, context, options, decision and consequences.
