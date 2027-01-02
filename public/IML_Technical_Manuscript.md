# INTEROPERABILITY MATURITY LAB (IML)
## Technical Manuscript
### Evidence-Guided, Human-Validated Health Information Systems: Architecture and Evaluation

**Scientific and engineering working manuscript | 1 January 2027**

Dr Renato Barrios | Editorial and analytical assistance: OpenAI ChatGPT  
https://imlhealth.org

**Scientific status:** A technical research specification for author and external review. It includes verified structural observations and proposed changes, clearly distinguished below. It does not report empirical proof of H1–H3, authorise use of clinical data, certify a medical device, or approve any production migration.

## Abstract

The Interoperability Maturity Lab (IML Health) compares the verifiability of health information across systems, technologies and jurisdictions. Its central technical challenge is to distinguish records visible inside a system from independently eligible events, valid source-derived relations and events actually available for clinical use. An event-anchored, reference-adjudicated design tests three hypotheses: H1, additional detection of events missed by baseline controls; H2, benefit from authorised cross-source reconciliation; and H3, incremental accuracy and safety of AI over a strong non-AI comparator. This manuscript defines the data boundaries, logical entities, evidence states, comparison arms, reproducibility contract, and staged implementation controls. Scientific research infrastructure and the clinical application IMLCare remain separate.

## 1. Research architecture and scope

IML Health is the scientific and public comparative system, including country profiles, documentary claims, literature/research evidence, validation protocols and non-identifying study results. IMLCare is a separate clinical application with patient identity, encounters, orders, specimens, laboratory reports, medications, clinical documents, workflow, access management and clinical audit. Neither database automatically establishes ground truth about the other.

The research database operates in the Neon project `rapid-mode-86992856`; the clinical workspace operates in `late-cloud-80048742`. The two projects have distinct PostgreSQL namespaces, permissions and life cycles. Clinical identifiers, linkage keys and patient-level events must not be copied into the research database, public repository, browser or public site. A logical cross-system reference does not imply a cross-database foreign key or an authorised connection.

The public interface is a Vite/React application; PostgreSQL-backed public country-profile claims retain their own evaluation domain. H1–H3 measurements do not retroactively overwrite existing territorial scores, historical clinical-research requirements or source-visibility assessments.

## 2. Source-first information semantics

A real-world event, a source trace, a transmitted document, a structured projection, a human interpretation and a clinical decision are different objects. No one step proves the next step occurred. Preserve separately: `event_at`, `source_created_at`, `report_validated_at`, `report_available_at`, `acknowledged_at`, `decision_at`, `dispensed_at`, and `followup_at`, where each is independently observed or remains unknown.

Evidence must retain its source authority and immutable/versioned provenance: source system, original identifier or permitted external locator, document version/hash, observation time, extraction timestamp, transformation rule/version, applicability, access limitations, correction, and reviewer assertion. Source hashes show reproducibility of content versions, not the clinical truth of the content.

An examination may be technically transmitted but never linked to the correct patient or episode. Later retrospective recovery does not prove availability to a clinician at decision time. A positive urine culture is not synonymous with symptomatic UTI; a prescription does not prove dispensing; a dispensing record does not prove ingestion; absent follow-up cannot establish cure.

## 3. E*: independent eligible event frame

E* is a pre-specified source frame including unit of analysis, catchment geography, institutions, time period, inclusion/exclusion, deduplication rules, source register, observed source coverage, unknown-eligibility disposition, freeze date and version digest. It must not be assembled exclusively from records already present in the system whose completeness is tested.

For the initial UTI/AMR demonstrator, the primary event unit is an eligible urine-culture accession. Persons, episodes, specimen collections, isolates, AST measurements and treatments have distinct denominators and many-to-many relations where appropriate. Include negative cultures and susceptible isolates, not only positive MDR cases. An ECBU-based frame is not a census of all symptomatic infections in the population.

Where the source inventory cannot demonstrate completeness, label coverage partial or unknown and limit inference to the documented source frame. Denominator completeness is a finding to verify, not an assumption.

## 4. C: independent source-adjudicated reference

C is a frozen, versioned set of source-supported event, relation and interpretation assertions. It is assembled by appropriately authorised adjudicators blinded to outputs from the systems and algorithms under evaluation. Source overlap between C and A/B must be disclosed, and sensitivity analyses should test the impact of partial source dependence. C is a procedurally independent reference, not a perfect clinical truth.

Each assertion carries `reference_state` (CONFIRMED, REFUTED_WITH_EVIDENCE, UNKNOWN, CONFLICTING, NOT_APPLICABLE), `reference_version`, source-authority category, source locator, reviewer decisions, dispute resolution, timestamp and manifest checksum. A false or absent link must be proved when possible rather than inferred from a missing row. Conflict between primary sources remains visible.

Two blinded reviewers, documented disagreement and independent arbitration are desirable for material uncertain relations. C must be locked before final comparison. Corrections after unblinding create an append-only version and trigger sensitivity analyses rather than silently changing the original accuracy denominator.

Reference data must be shielded from model tuning, prompt examples, candidate selection optimisation and post hoc label correction. Reviewer source access and the clinical authority of each source must be explicit.

## 5. H1–H3 experimental framework

H1 asks whether pre-defined internal quality checks fail to detect externally verified eligible-event loss. Merely defining an external frame larger than a local record set does not establish a meaningful discovery. The estimand is the incremental fraction or count of verified losses that a specified baseline control did not flag, with confidence intervals and an explicit verification sample.

H2 asks whether additional *authorised* information sources improve exact reconstruction. Compare routine access A and richer authorised access B using an unchanged strong non-AI method D; distinguish the effect of sources from a change of algorithms. Evaluate the same eligible events with the same cutoff, checkpoint and reference C.

H3 asks whether AI M improves upon the strongest feasible deterministic or probabilistic method D at identical access, review resources, training/holdout separation, and source cutoff. The four planned arms are A-D, A-M, B-D and B-M. C remains withheld during development and inference. Model prompt, weights/version, parsing rules, candidate blocking, confidence thresholds, human review and inference budgets are frozen.

Pre-specify the primary endpoint as exact reconstruction to a clinical-decision checkpoint among C-adjudicable pathways, *alongside* the C-evaluable fraction over all E*. Follow-up reconstruction, for instance J0–J28 where appropriate, is a distinct secondary endpoint. Evaluate event identity, patient–episode–specimen–isolate–AST–treatment relations, typed timestamps, provenance and documented clinical context. Separate applicability from data absence. If treatment was not indicated, the pathway is not incomplete merely for lacking a prescription.

Evaluate proposed links, rejected links, candidate nonlinks and a probability sample outside the blocking rules. Report inclusion probabilities, weighted precision/recall where appropriate, and confidence intervals accounting for within-patient correlation. Negative and statistically null results are reportable outcomes. A protocol update after reading results must be documented as exploratory.

## 6. Clinically consequential error taxonomy

S0: a clinically material invented, wrong or unsupported patient/episode, specimen, isolate, AST interpretation, medication, time or outcome claim *accepted or propagated as verified*, or unauthorised disclosure. Accepted S0 blocks automatic clinical release pending investigation. Proposals intercepted by human review are counted as intercepted errors, separately from accepted propagation.

S1: a potentially significant uncertain relation requiring authorised human review or abstention. S2: a documentary discrepancy without changed identity or clinical meaning, requiring traceable correction.

No universal acceptable S0 rate is postulated. A protocol-specific safety bound and sufficient sample size must be approved before real-world testing. Zero S0 observed in a small synthetic sample is not a clinical safety certificate. AI may abstain; it must never manufacture missing evidence or ascribe clinical actions to a clinician without documented authority.

## 7. Existing research-system baseline (read-only verification)

Read-only inspection on 1 January 2027 identified in the research Neon production branch: `public.iml_cpri_requirement`, `iml_cpri_corpus`, `iml_cpri_assessment`, `iml_empirical_study`, `iml_empirical_indicator`, `iml_empirical_measurement`, `iml_empirical_validation` and related protocol/source objects. There were 12 recorded CPRI requirements, 220 existing empirical-measurement rows and 12 validation rows. These existing records are **not** H1–H3 empirical observations. The `iml_catalog` schema was absent from the audited branch. The dedicated E*/C 2×2 study entities were not present in the **research production** schema. A structurally tested research-only extension has subsequently been installed on the corresponding Neon **PREVIEW** branch, with no production changes.

The clinical Neon project contains `iml_pathway.event_link`, `iml_pathway.v_candidate_event`, `iml_pathway.v_clinical_event`, `iml_pathway.v_pathway_timeline` and `iml_audit` access/revision structures. These are engineering structures, not an adjudicated independent reference. Their existence does not establish integrity of all patient relationships, clinical security or verified outcomes.

## 8. Research metadata extension implemented in PREVIEW

An isolated Neon research **PREVIEW** branch (`br-patient-waterfall-zaphim6s`) includes the `iml_study` schema with **ten tables**: `protocol`, `event_frame`, `source_manifest`, `reference_snapshot`, `reference_assessment`, `review_decision`, `evaluation_run`, `nonlink_sampling`, `error_incident`, and `result_link`. The latter references established `public.iml_empirical_measurement` rather than duplicating scientific measurements. This PREVIEW contains **zero study runs, C assertions, reference snapshots and new study data**.

**Versioned C** is a whole-reference snapshot with DRAFT and FROZEN states. A C version can freeze only after the E* frame freezes, when its constituent assertions have lock/independence attestations and at least two distinct recorded reviewer-role decisions per assertion. Once frozen, its assertions cannot be modified or supplemented. This database rule verifies that attestations exist, not whether the assessors are genuinely independent.

**Method-to-reference linkage:** Every evaluation run must bind to one precise `reference_snapshot_id` before the run can freeze. A composite foreign key ensures the reference belongs to the same event frame E*. A run cannot be marked REVIEWED until its **own** C snapshot is FROZEN, even if a different C snapshot is frozen on that frame. A frozen run's method definition, input scope, sampling plan and C reference cannot be silently changed.

The schema contains **eight guard functions and ten guard triggers** with RLS enabled and forced on all ten tables. A restricted safety view distinguishes accepted S0 (`BLOCKED_ACCEPTED_S0`) from intercepted S0, and otherwise remains `NOT_CLINICALLY_VALIDATED`. Existing application/import roles are denied access, so this is not yet a callable research API.

The PREVIEW schema was compared against an isolated synthetic test branch, and Neon reported **no schema difference**. Synthetic cases exercised C freezing and prohibited post-freeze edits, sampling-plan immutability, safety-incident logging and exact C version binding. The production research database has no `iml_study` schema; the clinical IMLCare project remains untouched.

The validated SQL changes and qualification notes are preserved in `docs/preview/`: the foundational schema snapshot, C snapshot hardening and exact reference binding. Neither database test results nor the existence of these metadata entities establish empirical H1–H3 performance, external review, clinical safety or lawful patient-data access.

## 9. Validation and independent review gates

G0: initial schema inventory and preview metadata migration are complete, but comprehensive external access and role governance are not. G1: an initial isolated synthetic database-fixture and negative-integrity test set has passed; the full planned adversarial suite still needs to test cross-patient mismatches, multi-isolate AST confusion, duplicate documents, contradictory reports, time inversions and unknown follow-up. G2: test A-D/A-M/B-D/B-M on locked held-out synthetic or otherwise authorised records while preserving C independence. G3: obtain external methodological review, ethics/privacy and lawful access approvals, then validate on a prospectively defined clinical event cohort.

No automatic promotion across gates is permitted. Prior to an empirical claim, require credible E* source coverage, blinded and versioned C, review disagreement statistics, negative-link sampling, comparator lock, pre-specified power/safety thresholds and verified access controls. Prior to release of the public interface, require build, route and download-link verification, plus consistency with database actualities and publication status.

## 10. Monitoring, correction and reporting

Every reported measure must specify protocol ID and content hash, event frame, geography and time window, applicable-unit numerator and denominator, unknown and conflicting counts, source authority and coverage, method version, analyst/reviewer status, confidence interval, error taxonomy, and known limits. If no comparable evidence exists, show UNKNOWN rather than zero. An external review must be conducted by independent qualified experts, not merely described as such by a writing assistant.

Publish synthetic fixtures and permissible aggregates only where lawful. Do not publish patient-level data, secrets, source credentials or unapproved protected documents.

## 11. Research reproducibility and boundaries

Version-sensitive references include Weiskopf and Weng (2013) on EHR quality, Kahn and colleagues (2016) on data-quality terminology, Benchimol and colleagues (2015) on RECORD, Fellegi and Sunter (1969) on probabilistic linkage, Dixon and Apathy (2024) on interoperability, and Beheshti and colleagues (2026) on language-model-assisted record linkage. These precedents support methods but do not validate the current IML protocol.

The independent accompanying research paper is *Measuring Health Information Loss and Clinical Reconstructibility: An Event-Anchored Framework for Evaluating the Incremental Value of Artificial Intelligence*. It is a prospective methodological proposal. Any independent review and clinical evaluation are separate future research activities.

## 12. U.S. CARB 2026–2031 as a Documentary Benchmark for Research Data Contracts

### 12.1 Source and coverage

The federal CARB 2026–2031 Action Plan, issued by ASPE/HHS in December 2026, has **five One Health goals** and **21 priority indicators** (pp. 11–12). Its own narrative says the indicators do not cover all relevant outcomes and explicitly highlights the lack of systematic longitudinal tracking of some long-term patient outcomes after resistant infections (p. 5). Goal 2, objectives 3–5, describes desired interoperability, computational analysis and high-quality patient-outcome metadata. Goal 3, objective 3, proposes study of diagnostic effects on clinical outcomes and prescribing (p. 8). These are documentary policy statements, not measured interoperability results.

The full reproducible 21-item indicator matrix is supplied at `/IML_US_CARB_2026_2031_21_Indicator_Analysis.md` and linked from the IML research page. **Official plan indicators are not IML H1–H3 outcomes.** In particular, human AMR death counts (1), human resistant infection counts (2) and hospital HAI counts (7) are health-burden observations, not merely administrative outputs. Human isolate testing counts (5) are a possible laboratory coverage input; respiratory prescription appropriateness (8) does not specify UTI care; regulatory diagnostic clearances (14) do not prove tests are used at decision time; and supported clinical research studies (16) do not prove longitudinal real-world follow-up.

### 12.2 A documentary indicator contract, not an inferred database result

For each U.S. CARB indicator, a comparative research registry *could* preserve the following fields without inventing their values:

| Contract field | Definition and rule |
| --- | --- |
| `indicator_id` | Official integer 1–21, never renumbered by IML. |
| `title_original` / `iml_paraphrase` | Official wording and separately identified scientific shorthand. |
| `document_ref` / `page_no` | Dated ASPE/HHS source, PDF pp. 11–12. |
| `sector` / `unit` | Human, animal, food, plant, environment, funding etc.; person, infection, isolate, prescription, authorization, study or engagement. |
| `period` / `catchment` | Observed reporting time and source geographic/organisational coverage, **UNKNOWN until documented**. |
| `numerator` / `denominator` | Exact published values and eligibility rules, when available. Indicator labels alone do not supply them. |
| `source_register` / `ascertainment` | Underlying program/data source and record capture evidence, where permitted. |
| `linkage` / `timeliness` | Whether patient/specimen/isolate/AST/therapy/outcome associations and decision-time availability are verifiable. |
| `uncertainty` / `limitations` | Reported missingness, comparability restrictions and whether a link was never assessed. |
| `evidence_status` | Distinguish POLICY_DEFINED, SOURCE_DOCUMENTED, MEASURED and EXTERNALLY_VALIDATED; do not infer states from federal branding. |

This proposed registry is a **logical specification only**. No `CARB` data table, API integration, population estimate or H1–H3 observation has been inserted into Neon. Do not silently substitute ordinal national maturity scores for absent numerators.

### 12.3 Proposed testing sequence

**Step A, documentary:** lock the exact 21 indicator definitions and the eventual dashboard specifications with publication date, source and version. Request clarification from ASPE on program-level units, reporting coverage, source denominators and missing-data definitions. An unanswered enquiry is UNKNOWN, not a negative result.

**Step B, independent E*:** for a permitted microbiology catchment, define the independently accessible urine-culture accession source frame including **negative cultures**, period and coverage; do not reuse the official count of *isolates tested* as though it were all eligible urine specimens. Keep event/specimen/person/isolate denominators separate.

**Step C, C adjudication:** define a frozen, blinded and versioned reference for clinically applicable pathways with source authority, disputed relations and temporal availability. Record C-evaluable fraction over E* before comparing systems. Correct lab transmission is not proof of clinical receipt or review.

**Step D, factorial comparisons:** perform A-D versus B-D to estimate additional authorised-source contribution (H2); B-D versus B-M to estimate incremental AI contribution (H3); and compare H1 unflagged event losses against a locked baseline control. Use identical patient eligibility and decision checkpoints, statistically justified samples, accepted S0 limits, sampled nonlinks and uncertainty. This is future study logic, not an ASPE-endorsed federal indicator.

**Step E, publication:** report separately official national AMR indicators, observed information reconstruction outcomes and unresolved data gaps. Avoid extrapolating one laboratory network to all states or rating entire countries on the evidence of a published strategy.

### 12.4 Operational boundaries

IML Health's dedicated `iml_study` schema is qualified on the **Neon research PREVIEW** branch for synthetic data-metadata integrity only. Its existence does not establish that the U.S. CARB dashboard is ingested or that any CARB indicator has been measured by IML. The source-reconciliation or eventual evaluation of patient-level pathways requires independent permission, privacy review and expert adjudication; no live clinical records are read or written by this documentary assessment.

**Source:** Federal Task Force on Combating the Antimicrobial Resistance Burden. *National Action Plan for Combating the Antimicrobial Resistance Burden, 2026–2031*. ASPE/HHS, December 2026. https://aspe.hhs.gov/reports/carb-plan-2026. Official correspondence address (PDF p. 15): `carbplan@hhs.gov`. A methodological enquiry does not imply federal partnership or endorsement.


**Implementation statement:** The H1–H3 research metadata schema has been installed and technically checked **only on Neon PREVIEW**. No production migration, patient data import, clinical write, experimentally confirmed H1–H3 outcome, or public deployment of a study API has occurred.
