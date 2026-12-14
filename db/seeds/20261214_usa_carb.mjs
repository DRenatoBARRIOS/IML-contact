// Federal CARB documentary evidence only; no changes to scores or profile dates.
export const USA_CARB_URL = "https://aspe.hhs.gov/reports/carb-plan-2026";
export async function applyUsaCarbEvidence(sql) {
  const profiles = await sql`SELECT cp.id FROM country_profiles cp JOIN countries c ON c.id=cp.country_id WHERE c.iso3='USA' AND cp.status='published' ORDER BY cp.version DESC LIMIT 1`;
  if (profiles.length !== 1) throw new Error("Published USA profile not found");
  const profileId = profiles[0].id;
  const title = "National Action Plan for Combating the Antimicrobial Resistance Burden, 2026–2031";
  const publisher = "U.S. HHS / ASPE, Federal CARB Task Force";
  const note = "Goal 2 objectives 3–5 address interoperable AMR repositories, analytical tools, data standards and patient-outcome metadata. The plan acknowledges that long-term patient outcomes following resistant infections are not systematically tracked longitudinally.";
  const existing = await sql`SELECT id FROM country_profile_sources WHERE profile_id=${profileId} AND source_url=${USA_CARB_URL} ORDER BY id LIMIT 1`;
  const sourceId = existing.length ? existing[0].id : (await sql`INSERT INTO country_profile_sources (profile_id,title,publisher,source_url,publication_date,accessed_at,evidence_note,public_url,url_status,last_checked_at,replacement_reason) VALUES (${profileId},${title},${publisher},${USA_CARB_URL},'2026-12-02','2026-12-14',${note},${USA_CARB_URL},'verified','2026-12-14','Official ASPE publication verified on 14 December 2026; federal documentary scope.') RETURNING id`)[0].id;
  const summary = "Federal policy identifies longitudinal patient-outcome surveillance and data interoperability as priorities for continuous improvement.";
  const limitation = "Policy objectives are not evidence of implementation or effective linkage in individual states or outpatient practices; no score adjustment.";
  const linked = await sql`SELECT id FROM country_profile_source_indicators WHERE source_id=${sourceId} AND indicator_code='LRN-2' LIMIT 1`;
  if (!linked.length) await sql`INSERT INTO country_profile_source_indicators (source_id,indicator_code,evidence_level,support_type,evidence_summary,limitation_note,evidence_direction,evidence_scope,implementation_status) VALUES (${sourceId},'LRN-2','A','context_only',${summary},${limitation},'unknown','unknown','not_assessed')`;
  const verified = await sql`SELECT i.id FROM country_profile_sources s JOIN country_profile_source_indicators i ON i.source_id=s.id WHERE s.profile_id=${profileId} AND s.source_url=${USA_CARB_URL} AND i.indicator_code='LRN-2'`;
  if (!verified.length) throw new Error("USA CARB evidence mapping incomplete");
  return sourceId;
}
