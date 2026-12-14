# CPRI registry ingestion

Run with Node 24 and npm ci.

- Tests: `node --test scripts/cpri-import-clinicaltrials.test.mjs`
- Dry run (default): `node scripts/cpri-import-clinicaltrials.mjs`
- Explicit database import: set IML_CPRI_DATABASE_URL securely in the execution environment, then run `node scripts/cpri-import-clinicaltrials.mjs --write --init-schema` for the first import. Never put credentials in the repository or command logs.
- Subsequent imports: `node scripts/cpri-import-clinicaltrials.mjs --write`.

This is a manual research operation, not a Vercel build step. The search is a pilot candidate query, not yet validated for sensitivity. Check search syntax against API documentation and verify known eligible trials before freezing the corpus. Dry run prints IDs and counts but does not modify Neon. The import preserves selected scientific fields, not complete historical registry records as of the cutoff; later updates may differ. Existing screening decisions are preserved. No automatic inclusion, exclusion, CPRI scoring or independent validation. The registry run records exact query URL, data version, counts and links to immutable content hashes. Prior manually added candidates may not belong to a particular search run; use run membership for the screening flow diagram.
