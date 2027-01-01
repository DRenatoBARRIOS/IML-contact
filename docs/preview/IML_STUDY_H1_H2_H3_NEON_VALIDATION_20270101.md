# IML Health | Neon H1–H3 preview migration qualification

**Date:** 1 January 2027  
**Decision:** **PASS: structural and synthetic functional validation on Neon preview only.**  
**Not validated:** clinical safety, scientific hypotheses, real-world linkage accuracy, independently adjudicated C, or any production release.

## 1. Scope and target

The target is the **IML Health research** Neon project `rapid-mode-86992856`, not the separate IMLCare clinical database.

| Environment | Branch | Changes |
| --- | --- | --- |
| Research production | `br-raspy-bonus-za9hmxzp` (`production`) | **None** |
| Website-linked research preview | `br-patient-waterfall-zaphim6s` (`preview/research/h1-h3-manuscripts-site-20270101`) | **Migration applied; empty new tables** |
| Isolated qualification branch | `br-fancy-grass-za3mo0eo` (`test/iml-study-h1-h3-20270101`) | **Migration and synthetic data tests performed** |
| IMLCare clinical project | `late-cloud-80048742` | **None** |

The initial migration was sourced from `docs/proposals/20270101_iml_study_PROPOSAL_DO_NOT_RUN.sql`. A hardened, tested, standalone schema snapshot is preserved as `docs/preview/IML_STUDY_H1_H2_H3_PREVIEW_SCHEMA_20270101.sql`. Both files remain outside automatic migrations. No GitHub branch was merged and no migration was promoted to production.

## 2. Objects installed

In schema `iml_study` (9 tables):

- `protocol`: frozen protocol identity, content digest and validation state.
- `event_frame`: E* eligibility, catchment, dates, source-coverage flag and freeze.
- `source_manifest`: source authority, overlap and access classification.
- `reference_assessment`: synthetic/aggregate C assertions, state, blinded attestation, version and lock timestamp.
- `review_decision`: append-only adjudication audit entries for a C version.
- `evaluation_run`: A-D, A-M, B-D, B-M and baseline controls, checkpoint and method freeze.
- `nonlink_sampling`: audit of candidate matches, candidate nonmatches and pairs outside blocking.
- `error_incident`: severity S0/S1/S2, blocked/accepted/pending disposition.
- `result_link`: explicit optional link to pre-existing `public.iml_empirical_measurement`, avoiding duplication.

Four PL/pgSQL guard functions and six triggers enforce frozen protocol/frame/reference records, frozen source manifests, append-only reviewer decisions and constrained experimental run transitions. Three additional constraints check attestation and mandatory nonblank metadata.

## 3. Executed tests

### 3.1 Positive synthetic case

The isolated test branch accepted one synthetic protocol, one E* specimen frame for **four wholly fictitious accession codes**, two fictitious source manifest entries, **five campaign configurations**, **six C assertions** spanning confirmed, refuted-with-evidence, conflicting, unknown and not-applicable states, one outside-blocking nonlink sampling record (`p=0.10`), one intercepted synthetic S0 false patient-isolate/AST link, and one non-evaluated result linkage. A reviewer-decision workflow was simulated before locking C. No real patient records were used for this exercise.

The protocol was then marked FROZEN; E* was frozen; six C records received a locked timestamp; five run configurations were marked FROZEN.

### 3.2 Negative tests: constraints and consistency

All **7 expected invalid operations** were rejected: unsupported arm, impossible inclusion probability, unsupported C state, duplicate E* frame, invalid run status transition, invalid measurement foreign key, and attempt to lock C without attestations.

A discrepancy was identified in the first draft of the freeze function (accessing a column from another trigger target). This defect was corrected and the premature-C-lock and premature-E*-lock tests were repeated successfully.

### 3.3 Negative tests: freeze and audit integrity

All **10 attempts at forbidden post-freeze changes** were rejected:

1. Update locked C.
2. Delete locked C.
3. Edit frozen E* frame.
4. Edit frozen protocol hash.
5. Modify frozen source manifest.
6. Add a new source after source-frame freeze.
7. Rewrite an existing adjudicator decision.
8. Add a reviewer decision to an already locked C record.
9. Change the method digest after experimental freeze.
10. Reverse FROZEN to PLANNED.

### 3.4 Privilege checks

All **nine tables** have row-level security enabled and FORCE RLS, with **no policies and no grants to application roles** at this stage. Direct read attempts by `iml_vercel_prod` and `iml_cpri_import` were denied with PostgreSQL SQLSTATE `42501`, including on the PREVIEW branch for the application role.

**Important:** the administrative owner `neondb_owner` has `BYPASSRLS`. Forced RLS alone therefore does not protect against privileged administrative access. Privilege separation, dedicated restricted roles, and policy tests are required before enabling a study API.

## 4. Post-migration verification

| Invariant | PREVIEW result |
| --- | --- |
| New study tables | 9 |
| Freeze/audit triggers | 6 |
| Guard functions | 4 |
| RLS active and forced | 9 of 9 |
| Diff between test and preview SQL schema | **No differences detected** |
| PREVIEW study protocol/frame/C/run/measurement links | **All zero** |
| Existing empirical measurements | 220 |
| Existing empirical validations | 12 |
| Existing CPRI requirements | 12 |
| Research production `iml_study` schema | **Absent** |
| IMLCare production changes | **None** |

The PREVIEW schema was qualified against an independent synthetic test branch, then compared by Neon schema diff. The test branch contains the synthetic fixtures; the site-linked PREVIEW does not.

## 5. Meaning and limits of this validation

**Accepted:** migration installed and operational at the database-schema level on the research PREVIEW branch; expected row constraints, immutable reference lifecycle and least-privilege denial for existing application roles were exercised.

**Not accepted:** evidence that clinical pathways have been reconstructed correctly, that E* is complete in a real territory, that C is independently adjudicated on real clinical data, that the AI contributes a statistically and clinically significant effect, or that clinical safety/error-rate thresholds are met. The two reviewer names in tests are synthetic role labels, not external independent experts.

The schema is not yet a full production-ready security model: source and result access will need dedicated roles, least-privilege RLS policies and full integration tests. A PostgreSQL owner with `BYPASSRLS` retains elevated authority. Free-text fields require privacy controls, and reference adjudication still requires human governance. Accepted S0 records must be linked to a future release-blocking workflow before any clinical use.

## 6. Decision

**Technical migration status: VALIDATED IN PREVIEW, NOT AUTHORISED FOR PRODUCTION.**

No production promotion, no clinical data import, no model deployment and no independent clinical/scientific validation were performed. Maintain the GitHub pull request as DRAFT and the Neon schema only in the PREVIEW environment until explicitly authorised.
