# IML Health / IMLCare: repository separation

Status: architecture-only, 27 December 2026. **No production deployment authorized.**

## Separate products
- **IML Health** (this repository, `DRenatoBARRIOS/IML-contact`): public scientific website, country comparisons, publications, IAF / EVP / CPRI / RIR research methodology and public country-profile APIs.
- **IMLCare** (proposed independent repository `DRenatoBARRIOS/IMLCare`, not yet created): authenticated clinical software, clinical backend API, practitioner workflows, laboratory, pharmacy, longitudinal care, AI-assisted review and dedicated clinical CI/CD.
- **Clinical Neon**: project `late-cloud-80048742`. Clinical authoritative PostgreSQL database; tested corrections only in isolated branch `br-curly-sound-b2jkbiki`. Its production branch remains unchanged.
- **Research Neon**: project `rapid-mode-86992856`, distinct from the clinical record.

## Contract
No patient-identifying data, patient identifiers, clinical credentials, clinical connection strings or clinical API traffic may be routed through the public IML Health site. No direct browser access to the clinical database. The products share versioned **methodological requirements**, not a shared application runtime or database.

The IMLCare package may reference CPRI-07 (culture → treatment → actual dispense → outcome), RIR reference layers A/B/C, EVP numerators and denominators, and IAF auditability, with requirement code, version, provenance and test evidence. Clinical facts, inferred links and AI suggestions must remain distinguishable. Neon is the source of truth; no parallel JSON clinical database.

## Implementation gates
1. Establish new repository and independent deployment target. No modification to `main` until review.
2. Reconcile source-controlled SQL migrations with the complete existing Neon schema.
3. Two non-owner application identities in separate database sessions, RLS cross-patient rejection, authenticated clinical APIs and append-only attribution.
4. Implement interface to patient identity, consultations, prescriptions, laboratory, pharmacy and outcomes, with negative and correction tests.
5. Official source/profile validation before any external laboratory or pharmacy integration. No use of patient data until applicable safety, legal and hosting requirements are fulfilled.
6. Separately approve every clinical production migration or release.

## Public-site cleanup to review separately
- The Technical Manuscript is directly linked and stored under `public/IML_Technical_Manuscript.pdf`. Its removal from a public build is a *separate* explicit publication decision; no PDF changed in this architecture branch.
- `npm run build` triggers `scripts/sync-production-country-data.mjs`, which may write territory data during production Vercel deployments. Separate build from data synchronization in a dedicated reviewed change.
- Do not use the clinical workspace descriptive page as evidence of functioning authenticated clinical software.

This file is an architecture decision note. It does not create or publish the clinical application.