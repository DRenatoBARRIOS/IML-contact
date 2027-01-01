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

## Migration recommendation
Design a **new research development-branch-only** metadata namespace `iml_study` for protocol, event frame, source manifest, evaluation run, reference assessment, review decision, nonlink sampling, error incident and links to existing empirical measurements. This is a draft logical contract; it is **not deployed**. No public patient-level data or source-to-person map. Deny by default until least-privilege app roles, RLS tests, identity policy and privacy review are approved. Evaluate schema constraints and rollback with synthetic data on an isolated branch before applying anywhere. Placement under `docs/proposals` prevents accidental treatment as an automatic migration.

## Gate and conclusion
Scientific definition completed; read-only inventory completed. Not established: reference C independence, H1–H3 empirical effects, clinical-safety performance, source access rights, or security of a new deployed schema. **No production migration, no clinical data write, and no release authorisation.**
