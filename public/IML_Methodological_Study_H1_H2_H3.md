# Measuring Health Information Loss and Clinical Reconstructibility: An Event-Anchored Framework for Evaluating the Incremental Value of Artificial Intelligence

**Article type:** Methodological framework and prospective evaluation protocol  
**Working manuscript:** IML-INFOLOSS-ARTICLE-v0.1  
**Date:** 29 December 2026  
**Status:** Author-review draft; not submitted, peer-reviewed, or empirically validated  
**Proposed author:** Renato Barrios, MD  
**Proposed affiliation:** Interoperability Maturity Lab (IML Health), France [author to confirm formal affiliation]  
**Corresponding author:** [to be confirmed by author]

## Abstract

**Background:** Electronic health records and data exchanges may appear complete relative to the information they contain, yet fail to represent eligible clinical events or correctly link the evidence needed to reconstruct a care pathway. Expanded access to data and artificial intelligence (AI) may improve retrospective reconstruction, but can introduce clinically consequential false associations. Existing work on electronic health record data quality, record linkage, and language-model matching establishes the need for careful assessment of these distinct properties.

**Objective:** To specify a falsifiable framework that separately measures (H1) externally verified information losses not detected by within-system quality controls, (H2) the gain in exact pathway reconstruction from additional authorized information sources, and (H3) the incremental performance and safety of AI-assisted reconstruction relative to a strong non-AI comparator at identical information access.

**Methods:** We define an independently enumerated event frame (E*) and a provenance-preserving, blinded adjudication reference (C). A prospective 2 × 2 paired design crosses ordinary versus additionally authorized source access (A/B) with conventional versus AI-assisted reconstruction (D/M). Primary outcomes are unflagged event losses for H1 and exact pathway reconstruction at a prespecified clinical decision checkpoint for H2 and H3. Secondary outcomes include link precision and recall, unavailable or indeterminate evidence, J0–J28 follow-up reconstructibility, time and provenance fidelity, abstention, review burden, and clinically consequential errors. Verification sampling must include both proposed links and candidate nonlinks. Inferential analyses will account for repeated specimens within individuals and site-level dependence.

**Interpretation:** This is a methodological proposal and prospective evaluation specification, not a report of study findings. Source overlap, reference uncertainty, incomplete event frames, differential verification, temporal leakage and unsafe false links can undermine apparent performance gains. Synthetic validation may test implementation fidelity but cannot establish clinical utility or safety. Independent empirical validation will require an operational event frame, source permissions, blinded adjudication, prespecified thresholds, and appropriate governance.

**Keywords:** health information loss; electronic health records; interoperability; data quality; record linkage; evidence provenance; clinical pathways; artificial intelligence; microbiology; research methods.

## 1. Introduction

Interoperability is often evaluated through the availability of interfaces, adherence to technical standards, transmitted document counts or the internal quality of the data stored in receiving systems. These are valuable indicators, but they do not establish whether the records available to a clinician or researcher adequately represent the events that actually occurred. An electronic health record can satisfy internal format and plausibility checks while lacking examinations performed elsewhere, containing an outdated laboratory report, or associating an otherwise accurate result with an incorrect clinical episode. Measures restricted to recorded observations cannot, by themselves, identify all events absent from their sampling frame.

Electronic health record (EHR) quality is a mature research field, not a new problem introduced by the present proposal. Weiskopf and Weng identified completeness, correctness, concordance, plausibility and currency as distinct dimensions; subsequent research demonstrated that the measured completeness of a repository changes with the operational definition and intended use [1,2]. Kahn and colleagues formalized a harmonized quality-assessment terminology [3], and large-scale quality dashboards provide extensive checks of standardized observational datasets [4]. These methods remain important comparators. However, internal conformity checks cannot establish the number of source events never ingested unless an external event frame is available.

Record linkage is likewise a mature discipline. The Fellegi–Sunter model explicitly accommodates match, nonmatch and unresolved decisions [5], while epidemiological work has shown that missed and false links may bias the analysis of linked data [6]. Studies comparing exchange networks have found complementary yet discordant records for the same patients [7]. Recently, open-weight language models have been compared with probabilistic matching on real patient records; numerical gains for fine-tuned models did not translate into statistically significant superiority in that study [8]. These findings caution against assuming that an AI-generated association is inherently more trustworthy than a conventional one.

We propose that health-information continuity be assessed as an **event-anchored, task-specific chain of evidence** rather than inferred from the apparent completeness of the final dataset. The contribution sought here is an integrated evaluation architecture, not a novel record-matching algorithm. It combines independent event enumeration, source-attributed adjudication, the separation of access effects from method effects, and explicit accounting for clinically important erroneous assertions and justified uncertainty.

This approach can be applied to multiple domains, including the publication and restitution of research results or assessment of publicly financed information infrastructure. Such applications have different source populations, legal access conditions and causal mechanisms. They cannot inherit estimates from a clinical demonstration without domain-specific definitions. The first proposed application is an adult urinary-culture pathway, including negative cultures, clinically relevant resistant organisms and a prespecified pregnancy stratum, because it exposes patient identity, specimen, isolate, antimicrobial susceptibility, treatment and follow-up as distinct but related entities.

## 2. Research questions and hypotheses

### 2.1 H1: ascertainment blind spots

**H1.** Some eligible source events that are missing or incorrectly represented within the target system are not flagged by its prespecified baseline quality-control process.

This hypothesis is not the tautology that an external registry will identify entries absent from the target system. Its testable component is the **incremental detection of verified losses over an independently recorded baseline**, and the characterization of those losses. If no comparable baseline quality-control mechanism exists, H1 is restricted to descriptive event coverage; no confirmatory superiority claim is made.

### 2.2 H2: recoverability from additional authorized sources

**H2.** On the same adjudicable pathways, access to additional legally authorized sources, using an otherwise identical non-AI reconstruction process, increases the proportion of exactly reconstructed clinical pathways compared with ordinary source access.

H2 may fail if additional documents are redundant, contradictory or insufficiently attributable. Source availability and reconciliation accuracy are measured separately. Additional access does not imply information was available contemporaneously to the treating professional.

### 2.3 H3: incremental value and safety of AI

**H3.** At identical source access, and with comparable human review resources, a locked AI-assisted reconstruction method provides a clinically meaningful increase in exact reconstruction relative to a strong, appropriately tuned non-AI method **without violating a prospectively defined safety constraint** for clinically consequential false associations.

A statistically superior recall without acceptable precision or with an unsafe false link does not establish a favorable H3 outcome. A zero or negative difference is an interpretable and publishable result.

## 3. Conceptual definitions

### 3.1 Events, traces, and reconstruction

An **eligible event** is an occurrence falling within a prespecified source catchment, time interval, and event-type definition. A **trace** is a source-specific representation of an event, such as a laboratory accession, electronic report, prescription line, clinical note, dispense confirmation, or audit event. A trace is not the event itself. Multiple traces can refer to one event, and one trace can summarize multiple events. A trace may be accurate but lack the links required for longitudinal interpretation.

A **pathway** is a time-ordered, typed evidence graph anchored to an eligible event, with entity nodes and explicit, source-attributed relations. The graph preserves patient identity, clinical episode, specimen, report and version, isolate, susceptibility result, prescription, actual dispensing, documented administration or intake, decision, and follow-up when each is applicable and evidenced. The graph does not assume that every pathway contains every node.

We distinguish (i) *representability*, the system's capacity to encode evidence, uncertainty, source versions and relations; (ii) *exact reconstructibility*, the correct restitution of all applicable, independently established mandatory relations at a defined checkpoint without unsupported clinically material assertions; and (iii) *clinical evaluability*, the availability in the reference of enough evidence to classify a clinical decision or outcome. A system can faithfully reproduce an unknown status without making the underlying outcome clinically evaluable.

### 3.2 Event inventory E*

**E*** is a versioned set of eligible index events enumerated independently of the records held by the target system being assessed. In the proposed microbiology application, its initial unit is an eligible **urine-culture specimen/examination**, not a patient, positive culture, bacterial isolate, prescription or community urinary infection. E* would originate from laboratory accession accounting or another auditable event-source registry. Inclusion and exclusion, deduplication, corrections, participating laboratories, referral coverage and the sampling interval are fixed before analysis.

A second source may be used to audit the completeness of E*, but a second registry does not magically confer population completeness. If laboratories or encounters are outside the verified source catchment, inference is restricted accordingly. An exhaustive frame of cultured specimens is not a frame of all symptomatic urinary infections, because many infections are never cultured.

### 3.3 Independent adjudication reference C

**C** is a version-controlled graph of events, clinically meaningful relations, source evidence, and adjudicated uncertainty. It is assembled by a separately governed reference team using a prespecified protocol, with adjudicators blinded to algorithm outputs. Original sources are assigned an explicit scope of evidentiary authority: a laboratory can attest a validated culture; a pharmacy can attest a documented dispensing event; neither alone demonstrates ingestion, clinician comprehension, or causal treatment success.

Independence is both procedural and source-specific. **Procedural independence** requires no exposure to A/B algorithm decisions, matched-pair suggestions, model confidence or explanations before C is locked. **Source independence** is assessed, not presumed: some primary reports may be visible both to C and to the B arm. All overlap is logged in a source-access matrix, with leave-one-source-out or alternative-source adjudication where feasible. This cannot eliminate every incorporation or shared-source bias, but it exposes the dependence to examination.

At least two trained assessors should independently adjudicate the designated ambiguous and safety-critical subset, with a third-party or prespecified consensus procedure for disagreements. Reviewer disagreement is preserved, rather than erased after adjudication. C may be `KNOWN`, `UNKNOWN`, `CONFLICTING`, `NOT_APPLICABLE` or `NOT_EVALUABLE` at the attribute or relation level. A reasoned lack of evidence cannot be recoded as a confirmed negative. Post-lock changes require a dated amendment, original label retention and sensitivity analysis; algorithm results must never silently rewrite the reference.

### 3.4 Missingness and loss mechanisms

Absence is not a single category. A compatible coding scheme distinguishes: `NOT_PRODUCED` (affirmative evidence that the event or datum was never generated), `NOT_COLLECTED`, `NOT_RECORDED`, `NOT_PRESERVED`, `NOT_TRANSMITTED`, `NOT_ACCESSIBLE` (including lawful restrictions), `NOT_LINKABLE`, `SEMANTICALLY_UNUSABLE`, `CONFLICTING`, `NOT_INDICATED`, `NOT_APPLICABLE`, and `UNKNOWN`. The categories may co-occur along distinct transitions; any causal attribution to an organizational or technical mechanism requires evidence. An unanswered request establishes the request's documentary status, not the existence, accessibility or clinical quality of the underlying records.

### 3.5 Clinical time and historical availability

We separate event time, source creation, validation, transmission, availability to the intended professional, documented opening or acknowledgement, decision, dispensing, administration, follow-up, and later correction. A record discovered months after an encounter may support retrospective reconstruction but does not establish that it was available when the clinical decision was made. No missing timestamp is replaced by a convenient neighbouring timestamp without an explicit, independently justified transformation. Preserved historical interpretation is essential for antibiotic susceptibility data, particularly when breakpoints and the meaning of categories change over time [9].

## 4. Study design

### 4.1 Paired factorial comparison

We cross two source-access conditions with two reconstruction approaches, holding the set of index events and adjudication reference constant:

| Arm | Source access | Reconstruction approach |
|---|---|---|
| A-D | Ordinary authorized clinical access (A) | Strong non-AI method (D) |
| A-M | Same ordinary access (A) | AI-assisted method (M) |
| B-D | Additional authorized source snapshot (B) | Same non-AI method (D) |
| B-M | Same additional source snapshot (B) | AI-assisted method (M) |

A is not necessarily a single computer system, but the access normally available for the specified workflow. B contains only lawfully accessible additional sources, with acquisition date and operational burden documented. C is a reference standard, **not a fifth algorithmic arm**. E* is the sampling frame, **not an input granted to matching methods unless stipulated identically**.

The primary H2 contrast is B-D versus A-D; the primary H3 contrast is B-M versus B-D. The A-M contrast and access-by-method interaction are secondary. If B cannot be legally assembled, corresponding empirical comparisons are not estimable. Synthetic source expansion cannot be used to claim real-world recoverability.

The study must also record (a) raw event visibility under A and B before automated linkage, and (b) additional linkage accuracy within each access condition. Without this distinction, a gain arising from additional records could be incorrectly attributed to the algorithm.

### 4.2 Strong comparators and controlled resources

The conventional comparator D will use an implemented, tuned combination of deterministic rules and probabilistic or validated entity-resolution techniques rather than a deliberately weak exact-string matcher. Candidate generation, blocking, handling of homonyms, threshold selection and ambiguity routing must be prespecified. M will use a locked model version, configuration, prompts and structured output contract, including an abstention option. The same source snapshot, information fields, candidate-generation budget or explicitly comparable end-to-end search, clinical terminology resources and human review allocation are required in each paired method contrast.

A model trained on publicly available documents or previously exposed to cases in the evaluation set may leak information; patient-, source- and temporal separation, auditable model provenance and holdout checks are therefore essential. If a proprietary model cannot disclose relevant training exposure, this uncertainty is a reported limitation.

### 4.3 Initial clinical application: urine cultures

The prospective pilot will enumerate eligible adult urine cultures within a defined laboratory catchment. Negative, positive, contaminated, polymicrobial and uninterpretable results belong to the initial frame. Resistant isolates are a prespecified subgroup defined by versioned microbiological criteria, not the starting denominator. Pregnancy, instrumentation, repeated cultures and transitions between community and hospital care require prespecified strata; the actual clinical inclusion logic must not substitute a single demographic field for anatomical or pregnancy-related eligibility.

For each eligible index specimen, the pathway assessment will distinguish: specimen collection and report version; culture finding; isolate and isolate-specific susceptibility test **when performed**; source-reported breakpoint standard and interpretation; clinical symptoms or documented absence/unknown; patient and episode links; antibiotic decision, including justified no treatment; dispensing if documented; and subsequent clinically meaningful outcome if ascertainable. A positive culture does not establish symptomatic infection, and asymptomatic bacteriuria in pregnancy requires separate clinical consideration [10]. Duplicated reports, corrected results, multiple isolates, repeat episodes and overlapping care settings are prespecified challenges.

`J0` is the index collection date if known. The illustrative `J0–J28` interval defines follow-up ascertainment rather than a universal biological definition of cure, treatment failure or recurrence. Follow-up evaluability is measured separately; no return visit is not evidence of recovery.

### 4.4 Decision and follow-up checkpoints

The **primary decision checkpoint** requires correct reconstruction of all applicable *C-known* links necessary to understand the index specimen and documented clinical decision, including evidence-supported timing of result availability. It does not demand an AST for a negative culture, a dispense for a nonprescribed medicine, or a follow-up culture when none was indicated.

The **secondary follow-up checkpoint** adds outcome-related evidence through the prespecified window. A prescription is not a dispensing event; dispensing is not drug ingestion; no recorded follow-up is not a verified favorable outcome. Separate measures address (a) strict exact reconstruction among reference-evaluable cases, (b) faithful reporting of `UNKNOWN` and other epistemic states for all E* cases, and (c) the reference-evaluability fraction itself. These are not merged into a single global quality score.

## 5. Estimands, outcomes, and denominators

### 5.1 H1: externally verified but unflagged loss

For each event e in E*, `V_A(e)=1` when a correctly attributed representation appears in A; otherwise `V_A(e)=0`. Let `Q(e)=1` if a *frozen, independently run target-system baseline quality check* had already identified the missing or incorrectly represented event, without access to the labels of E*. The primary descriptive estimand is:

`U_H1 = Σ[e∈E*] I{V_A(e)=0 and Q(e)=0} / N_E`.

Also report uncovered coverage loss `L_A = Σ I{V_A(e)=0} / N_E`, counts of Q alerts, verified missed events by mechanism, and ascertainment across participating laboratories. If there is no event-level Q baseline capable of generating meaningful alerts, `U_H1` is marked *not estimable* and only `L_A` is reported. A claim of confirmatory H1 evidence requires a prospectively specified substantive threshold and a valid comparator, rather than inference from the definition alone.

### 5.2 H2: effect of expanded authorized access

Let `Y_{x,m}(e,k)=1` if method m reconstructs exactly all applicable mandatory reference-established relations for index event e at checkpoint k using access x; otherwise `0` for an evaluable C case. Then:

`Δ_H2(k) = P(Y_{B,D}=1 | C evaluable at k) − P(Y_{A,D}=1 | C evaluable at k)`.

The primary k is the decision checkpoint. The denominator is common to both arms, and the difference is paired by index specimen. The fraction evaluable in C, `N_C_DEC/N_E`, must accompany the estimate; it cannot be concealed by reporting accuracy only in well-documented patients.

### 5.3 H3: incremental AI effect under safety constraints

At identical B source access and the same decision checkpoint:

`Δ_H3 = P(Y_{B,M}=1 | C evaluable at decision) − P(Y_{B,D}=1 | C evaluable at decision)`.

A favorable interpretation requires an effect meeting a prespecified clinically meaningful threshold and statistical criterion **and**, separately, an adequately precise estimate of serious errors compatible with a pre-agreed safety ceiling for the *intended level of automation*. These values are deliberately not invented in this paper. They must be established by study governance before unlocking reference labels or the holdout set. Neither technical feasibility nor observational performance licenses autonomous clinical use.

### 5.4 Additional metrics

Report link-level true positives, false positives and false negatives against C in the **defined candidate-pair universe**, with precision and recall and their uncertainty. If a universe of all negative pairs cannot be exhaustively reviewed, select nonlinks and out-of-block pairs by documented probability sampling and use design-corrected estimates; do not assume unreviewed candidate negatives are true negatives. Report abstentions, unsupported assertions, uncertain links, source coverage, time-of-availability fidelity, clinically relevant subgroup results and reviewer burden.

A strict all-or-nothing exact-pathway score may be sensitive to the number of applicable relationships; therefore also report link-type performance and a prespecified *information-fidelity* metric for correct preservation of uncertainty. Avoid post hoc reweighting that conceals patient-identity or isolate-assignment errors.

### 5.5 Safety-critical errors

The safety taxonomy separates **S0: critical false assertions or links**, **S1: potentially consequential ambiguity requiring human adjudication**, and **S2: minor documentary or presentational defects**. S0 includes wrong-patient links, wrong-isolate susceptibility assignment, unsupported claims that an AST was reviewed before it was available, fabricated therapeutic administration or recovery, and unauthorized release of patient information. An S0 *proposed* by an algorithm and blocked by human review is counted separately from an S0 *accepted or propagated* into a downstream clinical artifact. Both are reported. This taxonomy is a protocol-defined risk classification, not a substitute for clinical safety certification.

## 6. Reference construction, verification, and leakage prevention

1. **Enumerate and lock E*.** Identify the laboratory source, dates, accession rules, duplicate corrections, missing accession identifiers and independent secondary-ledger cross-checks. Preserve exclusions and unresolved records in the flow diagram.
2. **Build the C evidence inventory.** Store protected references and cryptographic hashes for source versions, evidence locators, event and availability timestamps, relevant terminology rules, and permitted reviewer access. Keep research pseudonyms separate from reidentification keys.
3. **Adjudicate without algorithm exposure.** Assessors independently label required events and relations, including negative controls and justified abstentions. Use a prespecified third-assessor reconciliation process. Record agreement and the original disagreements before consensus.
4. **Audit source overlap.** For every relation type, publish which primary evidence sources were visible to C and which to A/B; test sensitivity to alternative source authority or withheld shared source when feasible.
5. **Lock the graph C.** Version the source snapshots, protocol, label decisions and output hashes before primary model comparison. Subsequent corrections are append-only and evaluated in a separate sensitivity run.
6. **Verify nonlinks and omitted candidates.** Review an independently selected probability sample of candidate nonlinks, out-of-block pairs, cases with missing identifiers and high-risk ambiguous records. Count missed true matches rather than verifying only algorithm-proposed matches.
7. **Preserve blindness through evaluation.** A separate analysis team accesses locked A/B outputs and C only at the prespecified comparison step. Contamination by a model-generated suggestion shown to C assessors triggers documented re-adjudication and a sensitivity analysis.

The reference is deliberately **imperfect but auditable**. Overlap between original evidence and B may be unavoidable; procedural blindness reduces incorporation of algorithm outputs but does not guarantee independent evidence generation. External confirmation is sought in selected high-stakes cases. `UNKNOWN` is retained when a source cannot resolve disagreement. Performance estimates conditional on C evaluability are accompanied by verification fractions and sensitivity bounds, including extreme-case analyses where appropriate.

## 7. Statistical analysis plan

The primary descriptive H1 rate uses the E* eligible-specimen denominator with stratified uncertainty where appropriate. H2 and H3 compare *paired binary exact-reconstruction outcomes* on identical C-evaluable index events. Clustering arises because multiple specimens may belong to the same person, and events may share laboratory or care sites. Confidence intervals will use patient-cluster resampling or an appropriate hierarchical/marginal approach; site strata and the effective number of clusters must be stated. A conventional unclustered McNemar test is insufficient when repeated patients contribute correlated pairs.

If H2 and H3 are each subjected to confirmatory statistical tests, the familywise testing plan, such as a prespecified Holm correction, must be specified before evaluating holdout outcomes. Safety is an additional decision constraint, not a post hoc subgroup. Sample size requires empirical or conservatively justified estimates of baseline exactness, paired discordance, effect size of interest, clustering, C non-evaluability, expected number of critical errors, and precision required for their upper confidence limit. No numerical sample size can responsibly be supplied yet.

Missingness is not assumed to be random. Sensitivity analyses will address nonparticipating laboratories, unresolved C classifications, cases outside blocking rules, shared-reference-source bias, document corrections after the index clinical decision, and alternative clinically justified matching criteria. Results will be reported by laboratory, result type, culture complexity, repeated-episode status and pregnancy when sample sizes permit. Null, negative and contradictory results are retained.

## 8. Feasibility and staged validation

**Stage 0: methodological external review.** Independent epidemiologists/biostatisticians, linkage specialists, clinical microbiologists and clinical safety/data-protection reviewers assess the frozen protocol. Reviews are dated, signed, and accompanied by conflict declarations. This article was drafted without asserting that such an appraisal has occurred.

**Stage 1: synthetic stress testing.** Completely fictitious, prespecified event graphs and adversarial examples test structural representability, reference versioning, chronology, patient/episode mislinkage, isolate-specific AST, contradictory reports and abstention. A prior IML specification proposes 32 distinct synthetic scenarios; the number is a test-plan target, not a completed evaluation or an adequacy-based sample size. Synthetic success indicates implementation correctness within test boundaries, not clinical sensitivity, generalizability or safety.

**Stage 2: empirical study readiness.** Specify a participating laboratory catchment and actual sampling, professional assessors, data permissions, ethics and legal basis, secure infrastructure, D/M implementations, source-overlap matrix, prospective clinical safety thresholds, holdout separation and pilot-informed sample size. Pre-register the finalized study-specific protocol before opening the empirical labels.

**Stage 3: independent empirical validation.** Under an approved governance framework, enumerate E*, adjudicate C, compare all viable arms, report errors and verification fractions, and reproduce results in an independent site or time period if feasible. No operational claims arise until this stage is actually completed and independently appraised.

## 9. Relationship to established methods and standards

The proposal is complementary to, not a replacement for, established EHR data quality, observational common data models, or linkage evaluation. An OMOP-compatible Data Quality Dashboard can assess extensive internal consistency and completeness checks; E* adds an externally anchored denominator when external specimen accounting is available [3,4]. Existing probabilistic linkage, including explicit uncertain matches, supplies an essential non-AI comparator [5,6]. Studies of discordant health information exchange networks show that record availability and semantic identity are separate problems [7]. The current literature on language models applied to record linkage provides concrete baselines rather than proof of AI superiority [8].

For eventual reporting of empirical routine-data analyses, the RECORD extension to STROBE is relevant for linkage, source selection, code lists and reproducibility [11]. STARD 2015 supplies helpful principles for reference standards, sampling and participant flow, although this is not a diagnostic test-accuracy study [12]. QUADAS-3 targets risk-of-bias assessment of diagnostic test accuracy studies within systematic reviews and should **not** be presented as a certification instrument for IML [13]. TRIPOD-LLM offers relevant reporting elements for model specification and human oversight but does not validate any model by virtue of checklist adherence [14].

The framework measures **information reconstruction**, not causal clinical benefit. More complete observational information may improve the feasibility of subsequent target-trial emulation, but does not remove unmeasured confounding or establish the appropriateness of a clinical decision [15]. Similarly, revealing an historical report does not establish that a clinician had the report available or acted on it at the time.

## 10. Limits, falsification, and anticipated criticism

First, E* may itself be incomplete. The observed denominator applies to the participating source catchment, not to all community clinical events. Second, C may be partly dependent on primary documents visible in B, and blinded adjudication does not ensure perfect source independence. Third, differentially adjudicable cases may overrepresent well-documented encounters and inflate apparent accuracy. The proposed flow, probabilistic verification sampling and sensitivity bounds reduce, but do not erase, these issues.

Fourth, expanding access may produce noisy or contradictory evidence and diminish exact reconstruction (H2 ≤ 0). Fifth, AI may offer no improvement over a carefully tuned conventional comparator or produce clinically consequential false links (H3 ≤ 0 or safety gate failed). Sixth, an existing event-aware quality-control process may already detect all verifiable missing events, producing H1 = 0. None is a methodological failure; they are potentially informative outcomes.

Seventh, an exact graph-level metric can penalize complex pathways more heavily than short pathways. The analysis will present relation-specific accuracy, applicable-edge counts and case-mix distributions. Eighth, increasing retrospective reconstructibility does not establish real-time information availability, safer prescribing, lower antimicrobial resistance, reduced patient harm or superior public spending. Those claims require additional prospective or causal research designs. Finally, no algorithm or assessor can recover an event for which there is no surviving evidence, and an event not found in the accessible sources must not automatically be classified as absent in reality.

## 11. Conclusion

We specify an event-anchored evaluation framework that separates three questions frequently collapsed into a single claim of interoperability: **which eligible events are missing or misrepresented, how much accurate pathway information can be recovered from authorized additional sources, and whether AI offers incremental benefit without unacceptable false associations.** An independently enumerated event frame (E*), a blinded evidence-based reference (C), and paired access-by-method comparisons make those questions empirically testable while preserving uncertainty and the distinction between historical reconstruction and information available at the time of care. The framework is ready for independent methodological criticism; it is **not** an empirically validated instrument, a demonstrated advantage of AI, or a clinical-deployment authorization.

## Transparency and declarations

- **Study status:** methodological proposal and prospective protocol only; no empirical patient study conducted for this manuscript.
- **Ethics approval:** no patient-level research conducted for this article. Any future identifiable or pseudonymized clinical-data study requires its own ethical, legal and institutional assessment and appropriate authorization.
- **Data availability:** no individual-level patient dataset was analyzed or generated for this manuscript. The definitions and protocol can be shared as research documents; no real-event corpus or adjudicated C dataset is represented as available.
- **Code availability:** no independently verified benchmarking code or reproducible external performance package is claimed in this article. Any later code release should be versioned and separated from protected data.
- **Funding:** [author to confirm].
- **Competing interests:** [author to declare].
- **Author contributions:** conceptualization and clinical/methodological approval: [author to confirm]; literature synthesis, manuscript drafting and editorial assistance supported by OpenAI ChatGPT. The human author retains responsibility for source verification, scientific claims and submission.
- **External methodological review:** not yet obtained; an internal critical appraisal exists but is not independent peer review.
- **Registration and protocol control:** the underlying proposed H1–H3 protocol is versioned as `IML-INFOLOSS-H1H3-PROT-1.0`, dated 29 December 2026. A future empirical study would require study-specific preregistration before empirical outcome inspection.

## References

1. Weiskopf NG, Weng C. Methods and dimensions of electronic health record data quality assessment: enabling reuse for clinical research. *J Am Med Inform Assoc.* 2013;20(1):144–151. https://pubmed.ncbi.nlm.nih.gov/22733976/
2. Weiskopf NG, Rusanov A, Weng C. Defining and measuring completeness of electronic health records for secondary use. *J Biomed Inform.* 2013;46(5):830–836. https://doi.org/10.1016/j.jbi.2013.06.010
3. Kahn MG, et al. A harmonized data quality assessment terminology and framework for the secondary use of electronic health record data. *eGEMs.* 2016;4(1). https://doi.org/10.13063/2327-9214.1244
4. Blacketer C, Schuemie MJ, Ryan PB, Rijnbeek PR. Increasing trust in real-world evidence through evaluation of observational data quality. *J Am Med Inform Assoc.* 2021;28:2251–2257. https://doi.org/10.1093/jamia/ocab132
5. Fellegi IP, Sunter AB. A theory for record linkage. *J Am Stat Assoc.* 1969;64(328):1183–1210. https://doi.org/10.1080/01621459.1969.10501049
6. Harron K, et al. A guide to evaluating linkage quality for the analysis of linked data. *Int J Epidemiol.* 2017;46(5):1699–1710. https://doi.org/10.1093/ije/dyx177
7. Dixon BE, Apathy NC. Interoperability in the wild: comparison of real-world electronic C-CDA documents from two sources. *Stud Health Technol Inform.* 2024;310:43–47. https://doi.org/10.3233/SHTI230924
8. Beheshti M, Gondara L, Popescu M, et al. Leveraging open-weight language models for automated patient record linkage. *BMC Med Inform Decis Mak.* Published 14 November 2026. https://doi.org/10.1186/s12911-026-03954-8
9. European Committee on Antimicrobial Susceptibility Testing (EUCAST). Definition of S, I and R. https://www.eucast.org/bacteria/clinical-breakpoints-and-interpretation/definition-of-s-i-and-r/ (accessed 29 December 2026).
10. Nicolle LE, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the Infectious Diseases Society of America. *Clin Infect Dis.* 2019;68(10):e83–e110. https://pubmed.ncbi.nlm.nih.gov/30895288/
11. Benchimol EI, et al. The REporting of studies Conducted using Observational Routinely-collected health Data (RECORD) Statement. *PLoS Med.* 2015;12(10):e1001885. https://doi.org/10.1371/journal.pmed.1001885
12. Bossuyt PM, et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. *BMJ.* 2015;351:h5527. https://doi.org/10.1136/bmj.h5527
13. Whiting PF, et al. QUADAS-3: a revised tool for the quality assessment of diagnostic test accuracy studies. *Ann Intern Med.* 2026;179(4):548–555. https://doi.org/10.7326/ANNALS-25-02104
14. Gallifant J, et al. The TRIPOD-LLM reporting guideline for studies using large language models. *Nat Med.* 2025. https://doi.org/10.1038/s41591-024-03425-5
15. Hernán MA, Robins JM. Using big data to emulate a target trial when a randomized trial is not available. *Am J Epidemiol.* 2016;183(8):758–764. https://doi.org/10.1093/aje/kwv254

---

**Editorial note (not for submission):** This manuscript is an author-review draft. Before submission confirm authorship and affiliation, select a journal and conform to its article category, clarify or remove any declaration that cannot be substantiated, update the literature cut-off and obtain independent methodological critique. No claim is made that the planned research has been conducted or that IMLCare has achieved clinical validation.