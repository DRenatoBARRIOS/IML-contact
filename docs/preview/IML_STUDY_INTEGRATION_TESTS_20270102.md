# IML Health | H1–H3 Integration Qualification

**Executed:** 2 January 2027  
**Environment:** Neon research project `rapid-mode-86992856`, isolated existing test branch `br-broad-resonance-zayqybc1`.  
**Protected targets:** research PREVIEW `br-patient-waterfall-zaphim6s` and research `production` `br-raspy-bonus-za9hmxzp` remained read-only during this suite; IMLCare clinical project untouched.  
**Privileges:** no roles, RLS policies or grants created, changed or evaluated for operational access.

## 1. Scope and meaning

This is a PostgreSQL-backed end-to-end **integration test of the scientific metadata workflow**, not a browser/API test, test with real patient records, or evidence that AI has achieved an H1–H3 gain. Testing uses existing database-owner test credentials restricted to a pre-existing, isolated test branch, no new accounts. The reference reviewer labels are synthetic, not actual external clinical reviewers.

## 2. Positive transaction

One atomic transaction comprising **19 SQL statements** created and validated a synthetic chain:

1. One new study protocol, digest and eligible event frame E* (`IT-20270102-ECBU`, fictitious four urinary cultures including negative culture).
2. Two source-manifest records, one C snapshot `IT-C01`, six independent-reference assertions in CONFIRMED, REFUTED_WITH_EVIDENCE, UNKNOWN and CONFLICTING states, twelve simulated role decisions (two per assertion).
3. Five planned runs: A-D, A-M, B-D, B-M and baseline QC. All linked by `reference_snapshot_id` to **their own** C version and E* frame.
4. Prespecified outside-blocking negative-link sample (`p=0.1`), one result-link row with `measurement_id=NULL` and `validation_status=NOT_EVALUATED` (no forged outcome).
5. Frozen protocol, E* frame, six C assertions, full C snapshot and all five run configurations.
6. Simulated one **intercepted** S0 incident in A-M and one **accepted** S0 incident in B-M.
7. Runs A-M/B-M progressed to EXECUTED and REVIEWED. Safety view returned:
   - `IT-20270102-A_M` → `NOT_CLINICALLY_VALIDATED`, intercepted S0 count **1**.
   - `IT-20270102-B_M` → `BLOCKED_ACCEPTED_S0`.
   - Remaining runs → `NOT_CLINICALLY_VALIDATED`.

All 19 operations succeeded as one transaction, including all ten domain tables. The records are synthetic fixture values and **not study observations**.

## 3. Negative integration suite

All **ten** expected rejections succeeded:

- C append after frozen snapshot.
- C assertion rewrite after freeze.
- Nonlink sampling plan insert after run freeze.
- Source cutoff change after method freeze.
- REVIEWED → EXECUTED illegal transition.
- S0 accepted incident rewritten as intercepted.
- Incident appended after final review.
- C reference from a different event frame (composite FK).
- Invalid nonlink inclusion probability (negative test on planned run; CHECK constraint).
- State of methods or inputs cannot silently change after lock.

All expected error SQLSTATE values were consistent with `23514` CHECK/trigger checks and `23503` foreign-key enforcement. No rejected negative-test mutation was committed.

## 4. Non-interference

Read-only final checks:
- **Isolated test branch:** one IT protocol, one IT frame, six IT-C01 assertions, twelve synthetic reviewer-role decisions, five run configurations, two incident records, one result-link.
- **Research PREVIEW:** zero study protocols, zero runs and zero C assertions; pre-existing 220 empirical measurement records preserved.
- **Research production:** `iml_study` schema absent; 220 empirical measurement records preserved.
- **Research PREVIEW security policies:** 0 `pg_policies` rows for `iml_study` (no change).

## 5. Conclusion and boundaries

**PASS:** synthetic database integration of E* → sources → C snapshot/assessments → reviewer-recorded attestations → arms → run freezing → sampling/results → incident gate.

**NOT TESTED:** REST/React API, independent identities and RLS privilege workflows (intentionally deferred), clinical content, a representative real-world event cohort, algorithmic precision/recall, clinical safety performance and genuine external expert adjudication.

**Decision:** integration of the research schema is technically qualified on the isolated test branch. Remain in PREVIEW, no production changes and no claims of measured H1–H3 effects.
