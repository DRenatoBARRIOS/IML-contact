# INTEROPERABILITY MATURITY LAB (IML)
## Technical Manuscript — December 2026 extension
### Operational interoperability, scientific visibility and clinical-event reconstruction

**19 December 2026 — technical working edition, revision 2**  
Dr Renato Barrios | Editorial and analytical assistance: OpenAI ChatGPT  
https://imlhealth.org

This edition preserves all 26 pages of the previously published Technical Manuscript (6 September 2026 header; original Git blob aa755a6efc7c4618fa245d57831ac14a656907a0). The extension follows the preserved reference architecture, which remains normative for the workspace design. The new sections augment its data foundation (§4), clinical model (§5), interoperability (§8), learning (§10), AI/evidence (§§11–14), testing (§16), implementation matrix (§17) and roadmap (§18). It accompanies the Founding Manuscript, 19 December 2026 revision 2.

**Implementation status:** the existing clinical workspace architecture and evidence-retrieval scaffold are described in the original document. The following extension is a proposed engineering specification. It does not create database tables, deploy new services, grant access to data or certify medical software. Existing historical observations and protocol identifiers remain unchanged. The public website continues to read country data from PostgreSQL; no static JSON data store is introduced.

## 19. Architecture: one evidence chain, two distinct research frames

The clinical core, terminology layer, country packs, consent, audit, portability, recovery and AI service boundaries of §§2–15 remain applicable. Operational interoperability is a measured capability, not a document transfer count. Both a research evidence representation and a routine-care information representation need original reference frames, observable units, time windows, provenance, uncertainty and reproducibility.

- Scientific evidence: one trial, prespecified outcome, analysis set, time point and report version. A = ordinary bibliographic representation; B = enriched representation (registry, protocol, published article, accessible regulatory source/clinical study report); C = independently enumerated and adjudicated cohort, with unresolved states.
- Clinical event: one eligible pre-enumerated examination/admission/episode and applicable information requirements. A = ordinary authorised access; B = authorised linkage and reconciliation of the same pre-existing traces; C = clinical reference adjudication. A/B must share frame, cutoff and requirements; reference-only clarification never silently enters either.
- Research and clinical workflows remain isolated. Raw personal health data must not enter the public country-profile database. No research result automatically alters a clinical record or issues a clinical recommendation.
- Audit data and code can be published only within lawful rights and licensing limits. Synthetic cases and approved aggregates are preferred for public reproducibility.

### 19.1 Canonical measurement objects

The following are logical contracts, not actual table names. Before creating or modifying a PostgreSQL relation, inspect existing keys, constraints, views, roles and migration history. Extend established objects rather than duplicate them.

| Logical object | Required fields and function |
| --- | --- |
| protocol_version | Stable protocol and indicator code, version, scope, definition, method, reviewer status, supersedes reference; immutable version after freeze |
| reference_frame | Frame ID, unit, place, time window, source inventory, eligibility rules, coverage, inclusion probabilities, unknown eligibility, freeze date; no patient identifiers in public projection |
| audit_run | Frame ID, protocol version, config A/B/C, cutoff, source manifests, authorised purpose, time budget, software/mapping hashes, status and provenance |
| source_object | Persistent ID, source type, version, URL/locator, date, hash, licensing/access class, source-run status; no secret or credential |
| requirement_check | Audit unit, requirement/version, configuration, applicability, verification result, reference evidence, conflicted state, actor/model, review and correction |
| measurement | Numerator and denominator, unit, eligible frame, unresolved counts, design/weights, CI/bounds, calculation version, scope and validation |
| review_and_correction | Decision, source and reason, reviewer role, independent status, superseded record and date; append rather than overwrite |

Preserve separate representations for trial, publication, clinical study report, outcome and event. Every evidence relationship must retain source-specific content, original terminology and mapping version. No many-to-many join may silently multiply an event or trial. Use strong identifiers or an explicit candidate-match review queue. Publication and source discovery are not proof of study identity or outcome existence.

### 19.2 Status vocabulary and visibility register

Use orthogonal dimensions rather than a single overloaded score.

| Dimension | Example controlled values |
| --- | --- |
| Retrieval execution | success, no_results, partial, unavailable, rate_limited, failed, cancelled; as in AI-EVIDENCE-01 |
| Information existence | attested_present, attested_not_produced, attested_not_retained, unknown |
| Access | public, approved_restricted, request_pending, reasoned_refusal, no_response_at_cutoff, unknown |
| Reconstruction | verified_correct, verified_incomplete_or_incorrect, unresolved, not_applicable |
| Clinical use | documented_review, documented_decision, justified_no_change, execution_verified, non_use_verified, unknown; separately track dates and applicable states |
| Review | not_reviewed, single_review, independent_double_review, adjudicated, independently_reproduced |

A zero-result successful source run is not an unavailable source. Missingness is a finding about the question and context, not a clinical zero. Not applicable is assigned only by a frozen rule independent of retrieval success. Record source scope, contact date, reply, reason, and correction for a research question; a no-response state cannot prove non-collection or fragmentation. A reasoned restriction is not a technical failure. All classifications should allow explicit unknowns.

## 20. Scientific evidence visibility: extend AI-EVIDENCE-01/02

AI-EVIDENCE-01 already provides the source registry, evidence query, source run, canonical record, identifier, query-result relations and access profile. Preserve those contracts. The new trial representation and comparison belongs in the proposed appraisal/review layer of AI-EVIDENCE-02. It is not a change to the original retrieval contract.

### 20.1 Frozen registry corpus and ingestion contract

The archived December projection contains 120 unique NCTs, 98 labelled randomised, 38 completed and six terminated. The 120 are selected search candidates, not an exhaustive frame of all research. The projected outcomes are protocol specifications. The snapshot does not contain actual results, sponsor, primary completion or results-posting dates. No number of unpublished trials can be calculated from it.

For a new authorised import:
- Preserve the original result manifest, query, extraction date, run identifier, pagination tokens, expected versus received count and digest of each snapshot. Do not overwrite or delete the original 120 or historical screening decisions. Compare new and previous versions explicitly.
- Obtain and separately type protocol metadata (NCT, design, eligibility, planned/actual enrolment, planned endpoints, versions, lead sponsor, primary completion and study completion actual/estimated), registry results metadata (presence, submitted/posted dates, status), and result modules (participant flow, analysed populations, outcomes, adverse events and denominators) where provided. API field paths are to be checked against the current source contract before implementation.
- Distinguish missing field, not applicable, result not present, denied access, parse failure, source failure, outcome not reported and zero measured events. Capture raw permitted source artifact hashes; restrict source artifacts according to terms of use. No raw registry projection becomes a second production datastore.
- Link multiple articles and reports to the same trial via NCT and other persistent identifiers; require verified match for weaker title/author links. Preserve ambiguous matches, protocol history and deviations.
- Compare primary completion, due-date rules and publication cutoff for eligible studies only. Store applicable reporting rule, exceptions and actual outcome classification from a reference document; no implicit classification of invisible results or universal deadline.
- The initial 120 may be useful for requirement mining. A separate verified source frame (e.g. defined regulator dossier or ethics cohort) is needed for an unbiased denominator of publication availability. A registry-only frame cannot include trials never registered.

### 20.2 Trial outcome and harms object

Each extraction identifies trial, source representation, original endpoint text, normalized concept, prespecified role/version, comparison/arm, unit (patient, event, person-time, endpoint), analysis set, at-risk denominator, time origin/window, count/estimate, uncertainty, source location, extraction/reviewer version and discrepancy class. Keep benefit, harm, non-conclusive and other outcomes distinct; not significant does not imply equivalent. Preserve serious events, withdrawals and events reported under thresholds/censoring as source-specific fields; a registry results table is not an individual event census. When a result differs, adjudicate definitions, arms, analysis populations and time windows before comparing.

### 20.3 Documentary estimands

For N unique confirmed eligible trials at a fixed cutoff, n_A and n_B are trials with verified accessible results in A and B. Report each n/N, counts with uncertain availability and eligibility, and paired discordance. Only if the reference establishes outcome direction independently, compare the rates by prespecified result class with its own denominator, including unknown classifications separately. Compare effect estimates only with harmonised endpoints, clinical scope, time, arms and analysis approach; no synthetic average across incompatible trials. Apply missing-evidence assessment (e.g. ROB-ME) separately from within-study risk of bias. Enriched sources may improve precision, change interpretation or change nothing. Do not calculate a sponsor intention score.

## 21. Clinical-event reconstruction and harms in routine care

The proposed clinical extension consumes permitted historical records from laboratory, clinical workspace, pharmacy, claims and other systems. An event frame must be independent of the success of query/linkage. For an AMR tracer, use all eligible examinations including negatives, contaminated, mixed, repeated and missing results. For a harms tracer, use a defined admissions/exposure frame including cases without a reported event. Census is possible only when the frame has verified coverage; otherwise sample probabilistically, record inclusion probabilities and clusters.

### 21.1 Clinical minimum chain

| Stage | Timestamp/evidence to preserve |
| --- | --- |
| Frame and event | Accession/admission/episode ID, setting, inclusion rule, period |
| Test and exposure | Original result and units; medication order, dispensation, administration and reported intake separately |
| Clinical context | Indication, baseline comorbidity, accompanying treatment, timing and symptoms as recorded |
| Transmission | Release, send, successful receipt/import, target, original and mapped content |
| Clinical action | Review, interpretation, justified decision/no-change, execution and follow-up as distinct evidence |
| Outcome and safety | Event definition, observation window, detection method, suspected or adjudicated event/reaction, severity and avoidability status |

CPRI-07 is a linked result-to-decision pathway, not a proof of execution. A clinician may justifiably take no new action; an undocumented action is unknown, not necessarily absent. The 28-day CPRI definition and existing 30/90-day EVP indicators are separate. A harms investigation should distinguish temporal association, assessed causality, preventability and notification. A notification alone is not an incidence numerator without the population/time at risk.

### 21.2 Paired reconstruction and uncertainty

In RIR, calculate verified completion per configuration on the same eligible frame: R_A = 100*n_A/N and R_B = 100*n_B/N. Δ = R_B - R_A is a paired difference in percentage points, not a health outcome or automatically a difference caused solely by technology. Report both complete, A only, B only, neither and unresolved states. Use same sampling weights and design-consistent uncertainty if sampled. Unknowns remain in the denominator for verified success and contribute to sensitivity bounds [n/N, (n+u)/N]; separately analyse unknown eligibility and frame undercoverage. Validate link precision and recall against an authorised adjudicated subset; a source missing from C does not count as known true negative. Separate retrieval time from what a clinician knew at the historical decision time.

### 21.3 Reference and security boundary

Do not publish individual events, linkage keys, free-text clinical records, direct identifiers or credentials to public repositories, country-profile endpoints or AI providers. Use governed secure computation, purpose limitation, minimisation, role-based access, approved linkage and disclosure checks including small-cell/reidentification risk. Synthetic identifiers do not make real data anonymous. The clinical reference C may be incomplete: record reference uncertainty, adjudication rules and reviewer independence. If no independent evidence or reviewer is available, label feasibility or single-review only. No causal inference or clinical deployment is authorised by a successful audit.

## 22. Integration with the IML assessment programme

| Existing instrument | Technical extension and status |
| --- | --- |
| IAF-1.0 | Source reliability, accessibility, precision, attribution, limitations, correction and adverse findings. Existing scoring remains separate from operational ability. |
| CPRI-0.1 | Versioned information requirements with concept, applicability, unit, provenance, time window and validation; no automatic score from field presence. |
| EVP-1.0 | Indicator-specific empirical measurement, denominator, population, dates, source/run, uncertainty and review status. Keep context figures separate. |
| RIR-0.1 | Paired clinical audit A/B/C, frame and reconstruction checks; 11 core measures preserved. The documentary visibility audit is analogous but distinct. |

A shared measurement is recorded once and mapped to relevant definitions only when estimands match. Do not add a fifth composite or translate ordinal context/evidence grades to performance percentages. Preserve historical France, USA, Illinois, New York and California profiles; scope federal, regional and local evidence separately. The prior 19 December audit found no measured RIR core indicators in NY/CA; no new observation is supplied by this release. Country API and database views are unchanged.

## 23. Operational interoperability and reproducibility gates

| Test family | Acceptance criterion before research result or migration |
| --- | --- |
| Ingestion and provenance | Full pagination or explicit partial status, no duplicate NCT count, frozen manifest hash, schema drift and retry test, zero vs absent outcome distinct |
| Identity and linkage | Correct unit and source keys; known false/ambiguous links flagged; one-to-many results deduplicated before numerator |
| Eligibility and missingness | Frame independent of A/B; unknowns retained, structural N/A rule frozen; denominator zero returns N/A |
| Paired metrics | A/B share units, cutoff and weights; discordant counts and bound arithmetic verified on synthetic fixtures; negative delta accepted |
| Harm exposure and use | Exposure and notification distinguished; timeline validated, justified no-change separated, no inferred treatment execution |
| Source comparison | Multiple reports per trial not multiplied; harmonised comparison before effect analysis; null/unpublished/unknown distinguished |
| AI quality | Source-grounded suggestions only; log model, input hash, prompt version, evidence locator, error, reviewer and correction; measure extraction/link precision and recall |
| Security/continuity | No unauthorised public data, secret handling, disclosure risk check, reproducible versioned export, backup/restore and rollback tested |

For any actual PostgreSQL extension, inspect schema and constraints and implement an additive migration on a non-production branch. Run fixture and rollback tests; confirm existing API responses and scores remain stable. Only after explicit review should a migration be promoted. The public site reports documentary status and aggregated verified results, never synthetic or unreviewed rates as actual clinical observations.

## 24. Roadmap, status and open correction

- Step 1: retain versions of the manuscript and original published files, publish the research specification and limits.
- Step 2: independently reproduce one historical trial-visibility cohort where access permits; enrich the frozen 120-NCT corpus using versioned contracts after a schema audit. Publish the outcomes, including negative findings and unknowns.
- Step 3: freeze and test a synthetic clinical RIR pilot for AMR and harms, then seek governed access to a real independently enumerated frame.
- Step 4: calculate individual operational indicators only when their denominator and evidence are defensible; test improvements using same frame and comparisons. Separate clinical impact study.
- Step 5: publish correction and review log. An externally reproduced result is stronger than an internally reproducible result, and neither implies institutional endorsement.

**Status at release:** documentary specifications and proposed tests only; no new production migration, trial result import, empirical clinical measurement or independent validation. Existing AI-EVIDENCE-01 architecture remains a scaffold; AI-EVIDENCE-02 and the new audit requirements are proposals. Related evidence is documented in Founding Manuscript §§2.5.7, 3.9.2, 5.10.5–6, 6.6.3, 7.12.1 and Annex N.

## References and technical dependencies

- ClinicalTrials.gov API https://clinicaltrials.gov/data-api/api — source contract to validate before coding.
- Cochrane Handbook, chapter 13 https://training.cochrane.org/handbook/current/chapter-13 — missing evidence in synthesis.
- CONSORT Harms 2022 https://doi.org/10.1136/bmj-2022-073725 — harm reporting requirements.
- Hernán and Robins https://doi.org/10.1093/aje/kwv254 — target-trial emulation and causal-design boundary.
- Founding Manuscript revision 2, Annex N — selected scientific sources on publication and routine-care harm.

**End of December extension.**
