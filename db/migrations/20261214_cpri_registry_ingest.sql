-- CPRI registry ingestion: immutable snapshots of selected public scientific fields.
CREATE TABLE IF NOT EXISTS iml_cpri_registry_run (
 id uuid PRIMARY KEY, corpus_id bigint NOT NULL REFERENCES iml_cpri_corpus(id),
 query_url text NOT NULL, started_at timestamptz NOT NULL, completed_at timestamptz NOT NULL,
 registry_version jsonb NOT NULL, expected_count integer NOT NULL CHECK(expected_count>=0),
 retrieved_count integer NOT NULL CHECK(retrieved_count=expected_count),
 page_count integer NOT NULL CHECK(page_count>0), importer_version text NOT NULL
);
CREATE TABLE IF NOT EXISTS iml_cpri_registry_snapshot (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 trial_id bigint NOT NULL REFERENCES iml_cpri_trial(id),
 content_sha256 text NOT NULL CHECK(content_sha256 ~ '^[0-9a-f]{64}$'),
 scientific_fields jsonb NOT NULL, first_seen_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(trial_id,content_sha256)
);
CREATE TABLE IF NOT EXISTS iml_cpri_registry_run_item (
 run_id uuid NOT NULL REFERENCES iml_cpri_registry_run(id),
 snapshot_id bigint NOT NULL REFERENCES iml_cpri_registry_snapshot(id),
 PRIMARY KEY(run_id,snapshot_id)
);
