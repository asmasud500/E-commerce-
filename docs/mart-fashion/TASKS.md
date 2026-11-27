# MART Fashion — Task Board

Statuses: TODO · IN PROGRESS · BLOCKED · DONE · NEEDS REVIEW

## Setup and documentation
- [x] SETUP-01 Confirm repository and write access — DONE
- [x] SETUP-02 Create feature/mart-fashion from main — DONE
- [x] DOC-01 Push seven planning documents — DONE
- [x] DOC-02 Align authorization and phase gates — DONE
- [x] DOC-03 Add persistent handoff/footprint files — DONE
- [x] DOC-04 Add AI_HANDOFF.md and CODEMAP.md — DONE

## Repository audit
- [x] AUDIT-01 Map storefront routes/shared components — DONE
- [x] AUDIT-02 Inspect variants model, helpers and admin editor — DONE
- [x] AUDIT-03 Inspect product API, pricing and quote validation — DONE
- [x] AUDIT-04 Verify native variant stock decrement/reservation/release — DONE
- [x] AUDIT-05 Inspect admin product variant editing — DONE
- [x] AUDIT-06 Review CI definition — DONE; workflow not executed
- [ ] AUDIT-07 Final gap analysis and prioritized backlog — IN PROGRESS
- [ ] QA-BASE-01 Run isolated baseline security tests, typecheck and builds — IN PROGRESS; no local execution environment available through GitHub connector

## Implementation
- [ ] IMP-01 Fashion-first homepage content defaults — NEEDS REVIEW (implemented; validation pending)
- [ ] IMP-02 MART Fashion editorial brand defaults — NEEDS REVIEW (includes storefront config API fallback; validation pending)
- [ ] IMP-03 Dynamic size/colour listing filters and selected-variant price — NEEDS REVIEW (5 helper tests pass; full app build pending)
- [ ] IMP-04 Editorial fashion home and collections — TODO
- [ ] IMP-05 Try the Look runway component — BLOCKED until complete reference source and exact assets are supplied
- [ ] IMP-06 Map looks to real catalog products/variants — BLOCKED until native catalog JSON, exact item mapping, prices and shop links are supplied
- [ ] IMP-07 Responsive/accessibility refinement — TODO
- [ ] IMP-08 Checkout/admin regression verification — TODO

## Release gates
- [ ] QA-01 Required tests pass
- [ ] QA-02 Owner reviews preview
- [ ] REL-01 Owner explicitly approves merge
- [ ] REL-02 Owner explicitly approves deployment

## Evidence rule
A task is DONE only with changed paths, commit SHA and test/evidence. Missing requirements become BLOCKED, not guessed. Update PROGRESS.md and CHANGELOG.md in the same work batch.
