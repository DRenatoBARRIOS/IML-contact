# IML Health | Research Neon audit for H1–H3

**Date:** 1 January 2027  
**Status:** read-only architectural assessment. No SQL statements were run to create, modify or delete data or schema.

## Scope and separation
- Research Neon project: `rapid-mode-86992856`, branch `production` (`br-raspy-bonus-za9hmxzp`).
- Clinical Neon project: `late-cloud-80048742`, branch `production` (`br-soft-dust-b2kzdyha`).
- IML Health is a scientific research and public comparison service. IMLCare clinical records remain in a separate protected system and cannot serve as automatically independent adjudication C.

## Inventory verified with read-only catalogue queries
The research project already contains: `public.iml_cpri_requirement`, `iml_cpri_corpus`, `iml_cpri_assessment`, `iml_cpri_review`, `iml_empirical_study`, `iml_empirical_indicator`, `iml_empirical_measurement`, `iml_empirical_validation` and the established audit protocol tables. At inspection: **12 CPRI requirement records; 220 empirical measurement records; 12 empirical validation records.** These counts do not measure H1, H2 or H3. A research `iml_catalog` schema was not present on the inspected branch.

Existing empirical measurements have measurement IDs, protocol versions, numerators, denominators, scopes and limitations. Existing validations record review status, reviewer organisations, independence flags and limitations. Do not copy, overwrite or silently reinterpret historical records.

The clinical project exposes `iml_pathway.event_link`, clinical-event and timeline views, and `iml_audit` access/security/revision entities. Their existence does not establish that patient-level paths have been validated as independent C; existing clinical security and relations require their own tests.

## H1–H3 gap matrix

| Requirement | Observation | Proposed response |
| --- | --- | --- |
| E* frame with eligibility, bounded source coverage, frozen manifest | No dedicated event-anchored object found | Non-identifying research metadata; protected raw source manifests stay outside public research DB |
| Blinded C adjudication, evidence state, reviewer disagreement and source overlap | Existing CPRI review is not the independent clinical C | Adjudication governance and *aggregate/synthetic* metadata, clinical linkage only within an authorised secure environment |
| Four arms A-D, A-M, B-D, B-M | No dedicated run-level comparison structure found | Define run config, source cutoff and method digest |
| Missed-link and nonlink verification | No dedicated sampling plan identified | Probabilistic sampling metadata including outside-blocking pairs |
| S0/S1/S2 errors | No dedicated research error incident found | Aggregate incident metadata; intercepted and accepted separated |
| Measurement and external validation | Existing empirical tables exist | Preserve them, link rather than duplicate, do not claim independent validation without independent reviewers |

## Preview migration and qualification

The `iml_study` research metadata schema was migrated on Neon research branch `preview/research/h1-h3-manuscripts-site-20270101` (`br-patient-waterfall-zaphim6s`), after running and qualifying it on a separate child test branch (`br-fancy-grass-za3mo0eo`).

Ten tables, eight guard functions and ten triggers are installed, including reference_snapshot and a composite reference-version binding for evaluation_run. RLS is active and forced on all ten relations, with no app policies or access grants. The site preview contains no new research data; its new protocol, E*, C and run tables are empty. Existing empirical measurements and CPRI entities were neither overwritten nor reinterpreted. A Neon schema comparison between test and preview returned no differences.

The synthetic test suite successfully verified creation of five arms, distinct states of C and nonlink sampling, plus constraint and foreign-key rejection, whole-reference C/E* freeze protection and reviewer append-only logic. Each campaign is now linked to an exact C snapshot. Attempts to freeze without a reference, use a reference from another event frame or mark a campaign REVIEWED against an unfrozen assigned C were rejected. Initial test defects were corrected before qualification. The existing `iml_vercel_prod` and `iml_cpri_import` roles were denied access. The administrative owner has `BYPASSRLS`, so privilege and audit controls remain important.

The reproducible SQL and test reports are available under `docs/preview/`, including `IML_STUDY_H1_H2_H3_PREVIEW_SCHEMA_20270101.sql`, `IML_STUDY_C_SNAPSHOT_HARDENING_20270101.sql`, `IML_STUDY_C_VERSION_BINDING_20270101.sql`, and their qualification documents.

## Decision and remaining gaps

**Database-schema validation: PASS on PREVIEW, not a production authorisation.** No migration in Neon production, no IMLCare clinical writes, no patient data copied. The full adversarial study, application access policies, legal/ethical authorisations, external blinded adjudication and statistically powered H1–H3 empirical validation have not yet been performed. The draft GitHub PR remains in PREVIEW and must not be merged without explicit approval.
