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

Read-only inspection on 1 January 2027 identified in the research Neon production branch: `public.iml_cpri_requirement`, `iml_cpri_corpus`, `iml_cpri_assessment`, `iml_empirical_study`, `iml_empirical_indicator`, `iml_empirical_measurement`, `iml_empirical_validation` and related protocol/source objects. There were 12 recorded CPRI requirements, 220 existing empirical-measurement rows and 12 validation rows. These existing records are **not** H1–H3 empirical observations. The `iml_catalog` schema was absent from the audited branch. The dedicated E*/C 2×2 study entities were not identified in the examined inventory.

The clinical Neon project contains `iml_pathway.event_link`, `iml_pathway.v_candidate_event`, `iml_pathway.v_clinical_event`, `iml_pathway.v_pathway_timeline` and `iml_audit` access/revision structures. These are engineering structures, not an adjudicated independent reference. Their existence does not establish integrity of all patient relationships, clinical security or verified outcomes.

## 8. Proposed minimal research metadata extension

A future isolated research namespace `iml_study` could hold `protocol`, `event_frame`, `source_manifest`, `evaluation_run`, `reference_assessment`, `review_decision`, `link_sampling_plan`, `error_incident` and `result_link`. The final item should link explicitly, not duplicate, an applicable existing empirical measurement. In the public research database only aggregate or fictitious units may be represented. Any patient-level validation and clinical linkage maps belong in a separate lawfully authorised protected analysis environment.

Enforce versioned protocol and source manifests; immutable frozen references; reviewer-blinding and source-overlap attestations; admissible status vocabularies; distinct source/event/decision times; no release with missing safety review. Proposed row-level security is deny-by-default pending explicit least-privilege policies. RLS alone is insufficient without correct ownership, privilege and application testing.

This is a candidate design, not an applied Neon schema. The site must not advertise these entities as implemented.

## 9. Validation and independent review gates

G0: document the existing schema, dependencies, constraints, permissions, source access, and reproducible protocol version. G1: run isolated synthetic fixtures on non-production branches, deliberately introducing cross-patient mismatches, multi-isolate AST confusion, duplicate documents, contradictory lab reports, time inversions and unknown follow-up. G2: test A-D/A-M/B-D/B-M on locked held-out synthetic or otherwise authorised records while preserving C independence. G3: obtain external methodological review, ethics/privacy and lawful access approvals, then validate on a prospectively defined clinical event cohort.

No automatic promotion across gates is permitted. Prior to an empirical claim, require credible E* source coverage, blinded and versioned C, review disagreement statistics, negative-link sampling, comparator lock, pre-specified power/safety thresholds and verified access controls. Prior to release of the public interface, require build, route and download-link verification, plus consistency with database actualities and publication status.

## 10. Monitoring, correction and reporting

Every reported measure must specify protocol ID and content hash, event frame, geography and time window, applicable-unit numerator and denominator, unknown and conflicting counts, source authority and coverage, method version, analyst/reviewer status, confidence interval, error taxonomy, and known limits. If no comparable evidence exists, show UNKNOWN rather than zero. An external review must be conducted by independent qualified experts, not merely described as such by a writing assistant.

Publish synthetic fixtures and permissible aggregates only where lawful. Do not publish patient-level data, secrets, source credentials or unapproved protected documents.

## 11. Research reproducibility and boundaries

Version-sensitive references include Weiskopf and Weng (2013) on EHR quality, Kahn and colleagues (2016) on data-quality terminology, Benchimol and colleagues (2015) on RECORD, Fellegi and Sunter (1969) on probabilistic linkage, Dixon and Apathy (2024) on interoperability, and Beheshti and colleagues (2026) on language-model-assisted record linkage. These precedents support methods but do not validate the current IML protocol.

The independent accompanying research paper is *Measuring Health Information Loss and Clinical Reconstructibility: An Event-Anchored Framework for Evaluating the Incremental Value of Artificial Intelligence*. It is a prospective methodological proposal. Any independent review and clinical evaluation are separate future research activities.

**Implementation statement:** No research migration, patient data import, public release, or clinical write operation is authorised by this manuscript.
