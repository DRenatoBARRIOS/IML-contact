-- IML Health research Neon: bind each experimental run to one explicit C snapshot.
-- TESTED ON isolated qualification branch and applied ONLY to research PREVIEW branch.
-- DO NOT RUN ON PRODUCTION. NOT AN AUTOMATIC MIGRATION.
-- Precondition: iml_study schema and C snapshot hardening have already been applied.
BEGIN;
ALTER TABLE iml_study.reference_snapshot ADD CONSTRAINT c_snapshot_frame_id_id_uq UNIQUE(frame_id,id);
ALTER TABLE iml_study.evaluation_run ADD COLUMN reference_snapshot_id bigint;
ALTER TABLE iml_study.evaluation_run ADD CONSTRAINT run_snapshot_same_frame_fk
  FOREIGN KEY(frame_id,reference_snapshot_id) REFERENCES iml_study.reference_snapshot(frame_id,id);
CREATE OR REPLACE FUNCTION iml_study.guard_experimental_arm()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'pg_catalog', 'iml_study'
AS $function$
BEGIN
 IF TG_OP='INSERT' THEN
   IF NEW.status <> 'PLANNED' THEN RAISE EXCEPTION 'New evaluation run must begin PLANNED' USING ERRCODE='23514'; END IF;
   RETURN NEW;
 END IF;
 IF TG_OP='DELETE' THEN
  IF OLD.status <> 'PLANNED' THEN RAISE EXCEPTION 'Frozen or executed run cannot be deleted' USING ERRCODE='23514'; END IF;
  RETURN OLD;
 END IF;
 IF OLD.status <> 'PLANNED' AND (to_jsonb(NEW) - 'status') IS DISTINCT FROM (to_jsonb(OLD) - 'status') THEN
   RAISE EXCEPTION 'Experimental inputs are immutable after method freeze' USING ERRCODE='23514';
 END IF;
 IF NOT ((OLD.status = NEW.status) OR
      (OLD.status = 'PLANNED' AND NEW.status='FROZEN') OR
      (OLD.status = 'FROZEN' AND NEW.status='EXECUTED') OR
      (OLD.status = 'EXECUTED' AND NEW.status='REVIEWED')) THEN
   RAISE EXCEPTION 'Invalid evaluation run transition % to %', OLD.status, NEW.status USING ERRCODE='23514';
 END IF;
 IF OLD.status='PLANNED' AND NEW.status='FROZEN' THEN
   IF NEW.reference_snapshot_id IS NULL THEN
     RAISE EXCEPTION 'Bind specific C snapshot before freezing run' USING ERRCODE='23514';
   END IF;
  IF NOT EXISTS (SELECT 1 FROM iml_study.event_frame WHERE id=NEW.frame_id AND frozen_at IS NOT NULL) THEN
    RAISE EXCEPTION 'Freeze E* frame before evaluation method' USING ERRCODE='23514';
  END IF;
 END IF;
 IF OLD.status='EXECUTED' AND NEW.status='REVIEWED' THEN
  IF NOT EXISTS (SELECT 1 FROM iml_study.reference_snapshot WHERE id=NEW.reference_snapshot_id AND frame_id=NEW.frame_id AND state='FROZEN') THEN
    RAISE EXCEPTION 'Cannot review scored run before C snapshot frozen' USING ERRCODE='23514';
  END IF;
 END IF;
 RETURN NEW;
END $function$;
COMMIT;
-- A DRAFT run can be created before reference binding, but it cannot freeze until
-- its reference_snapshot_id is populated. REVIEWED requires that exact C snapshot FROZEN.
-- An existing reviewed run's method inputs/reference ID cannot be rewritten.
