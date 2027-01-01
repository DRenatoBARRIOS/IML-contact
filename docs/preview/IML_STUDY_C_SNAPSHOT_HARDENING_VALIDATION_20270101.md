# IML Health | Research Neon PREVIEW hardening verification

**Date:** 1 January 2027  
**Scope:** study metadata `iml_study` only.  
**Decision:** **PASS at schema/integrity and synthetic lifecycle level, PREVIEW only.** No real-patient validation, software certification, external adjudicator assessment or production deployment.

## Verified database branches

- Research production: `br-raspy-bonus-za9hmxzp` (**unchanged; `iml_study` absent**).
- Research PREVIEW: `br-patient-waterfall-zaphim6s` (`preview/research/h1-h3-manuscripts-site-20270101`): hardened schema installed, **zero H1–H3 records**.
- Qualification child: `br-broad-resonance-zayqybc1` (`test/iml-h1h3-integrity-hardening-20270101`): synthetic fixtures and destructive **negative tests limited to this child branch**.
- Separate IMLCare clinical Neon project: untouched.

## Changes made

**10 tables**, including new `reference_snapshot`, now define the research metadata schema. Four existing database guard functions remain, four additional ones were installed; totals: **8 guard functions, 10 guard triggers**, 10 tables with RLS enabled and forced. A new `v_run_safety_gate` view is restricted by invoker rights and no public grant.

**Reference C and E***: An independent reference version is `DRAFT` or `FROZEN`, tied by composite FK to all its C assertions. Freezing C requires a frozen event frame, a nonempty reference, source-overlap and blinded review attestations, a locked timestamp on each assertion and two distinct reviewer-role attestations per assertion marked independent of tested methods. Once frozen, no assertions can be inserted or altered under that version; a correction requires a new version. The database enforces *recorded attestations*, not the true independence of human experts.

**Runs and sampling**: New runs must begin PLANNED. A run cannot be FROZEN before E* freezes, its original method attributes become immutable, and sampling plans cannot be added or rewritten after freeze. A run cannot be marked REVIEWED without an existing frozen C snapshot. Revision of status follows the documented state machine.

**Safety**: The incident ledger is append-only, and additions are prevented after REVIEWED. The safety gate distinguishes accepted S0 as `BLOCKED_ACCEPTED_S0`, while intercepted S0 are counted without being equated to propagated clinical errors. Every other run remains `NOT_CLINICALLY_VALIDATED`, *never automatically cleared for patient use*.

## Executed qualification tests

1. Created a wholly synthetic study protocol, E* frame with four fictitious specimens, source manifest, one C snapshot, six assertions with distinct states, four factorial arms and baseline QC, plus a prespecified outside-blocking sample. No real patient records were used in the test fixtures.
2. **Six invalid pre-freeze operations rejected**: birth already FROZEN, missing reference version, premature C freeze, premature run freeze, run born FROZEN, claim born locked.
3. Registered **12 simulated reviewer-role attestations**, then froze the protocol, E*, all six C claims, the complete C snapshot and all five runs in the prescribed order.
4. **Eleven forbidden post-freeze mutations rejected**, including adding a C assertion to an already frozen version, altering/deleting the frozen snapshot, rewriting C, changing E*/sources, altering the method, changing the nonlink sampling plan and altering reviewer decisions.
5. The view distinguished a simulated S0 caught by review from a simulated S0 accepted. **Five additional changes to the safety ledger/closed runs were rejected**.
6. Both named existing production application/import roles were denied direct access to the new reference schema. **No application grants or RLS policies were added**.

Total: 22 expected negative integrity rejections plus specific least-privilege denial checks, successful positive synthetic workflow and safety-state check.

## Final comparison and noninterference

Neon schema diff between isolated qualification branch and research PREVIEW returned an empty diff (no schema differences). PREVIEW has **10 study tables, 8 functions, 10 triggers, 10/10 forced RLS**; all PREVIEW study tables are empty. Existing research data remained **220 empirical measurement records and 12 validations** at final check. The original research production still has no `iml_study` namespace.

## Limits and next technical gates

- These are structural, constraint, privileged-administrator and permissions-denial tests. They are **not a full application API integration test**, penetration test or demonstration of RLS policies with genuine separate test accounts. The table owner has `BYPASSRLS`.
- Adjudicator independence is not established by entering two reviewer-role labels. Scientific C independence and clinical error rates remain unverified.
- No real identifiable health events were loaded. No H1–H3 outcomes were measured.
- The safety view does not by itself control a clinical application release pipeline. No clinical deployment is authorised.
- To make the schema accessible to a future PREVIEW research application, design **dedicated restricted roles and RLS policies** with fresh least-privilege integration tests, and separate private patient-level study data from public research metadata.

**Decision:** Validated for isolated PREVIEW database metadata infrastructure. Not validated for clinical use or production promotion.

**Reproducible change:** [preview SQL hardening](IML_STUDY_C_SNAPSHOT_HARDENING_20270101.sql).

## Additional qualification: explicit reference-version binding

A further reproducibility review identified ambiguity in the original evaluation runs: a frozen C reference might be present for a frame, but the campaign did not identify **which C version** determined its result.

**Implemented on PREVIEW:** `evaluation_run.reference_snapshot_id`, a composite foreign key `(frame_id, reference_snapshot_id)` to `reference_snapshot(frame_id,id)`, and a stronger run-state trigger. The run can be created as PLANNED without a C pointer, but cannot become FROZEN without it; the pointer and other method inputs cannot change after freeze. A transition to REVIEWED requires **the exact referenced C snapshot** to have state FROZEN, not merely another C version belonging to the same event frame.

**Qualification tests (isolated synthetic branch `br-broad-resonance-zayqybc1`):** seven positive/negative run-lifecycle checks passed. Specifically, freezing without C was rejected; freezing/executing/reviewing a run with the specified frozen C succeeded; freezing/executing with a specified DRAFT C succeeded, but marking it REVIEWED was rejected despite another C version being frozen for the same E* frame. A separate cross-frame reference was rejected with composite-FK error SQLSTATE 23503.

The new SQL is archived at `docs/preview/IML_STUDY_C_VERSION_BINDING_20270101.sql`. The same change was applied on Neon research PREVIEW `br-patient-waterfall-zaphim6s`, with **no schema differences** compared with the qualifying test branch. The PREVIEW study tables remain empty: 0 snapshots, 0 runs, 0 C assertions, and 0 H1–H3 observations. Existing records remain 220 measurements, 12 validations, and 12 CPRI requirements. The production research branch still does not contain `iml_study`.

No real patient events, production permissions, independent expert adjudication or clinical conclusions were introduced.
