import { createHash, randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';

export const VERSION = 'cpri-import-0.1.0';
export const CORPUS = 'AMR-UTI-2020-2026';
export const TERM = '("urinary tract infection" OR cystitis OR pyelonephritis) AND ("Escherichia coli" OR "E. coli" OR Enterobacterales OR Enterobacteriaceae OR ESBL OR "extended spectrum beta lactamase" OR multidrug resistant OR antimicrobial resistance OR antibiotic resistance) AND AREA[StudyType]INTERVENTIONAL AND AREA[StudyFirstPostDate]RANGE[2020-01-01,2026-12-14]';
const BASE = 'https://clinicaltrials.gov/api/v2/';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
export async function fetchJson(url, fetcher = fetch) {
  for (let attempt=0; attempt<5; attempt++) {
    let r;
    try { r = await fetcher(url, {headers:{Accept:'application/json'}, signal:AbortSignal.timeout(60000)}); }
    catch (e) { if(attempt===4) throw e; await wait(1000*2**attempt); continue; }
    if(r.ok) return r.json();
    if(![429,500,502,503,504].includes(r.status)||attempt===4) throw Error('Registry HTTP '+r.status);
    const retry=Number(r.headers.get('retry-after'));
    await wait(Math.max(1000*2**attempt,Number.isFinite(retry)?Math.min(retry*1000,120000):0));
  }
}
function canonical(x) {
  if(Array.isArray(x)) return '['+x.map(canonical).join(',')+']';
  if(x && typeof x==='object') return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
  return JSON.stringify(x);
}
export function normalize(study) {
  const p=study.protocolSection||{}, id=p.identificationModule?.nctId;
  const first=p.statusModule?.studyFirstPostDateStruct?.date;
  if(!/^NCT\d{8}$/.test(id||'') || !/^\d{4}-\d{2}-\d{2}$/.test(first||'')) throw Error('Missing or invalid registry identity/date');
  if(first<'2020-01-01'||first>'2026-12-14'||p.designModule?.studyType!=='INTERVENTIONAL') throw Error('Unexpected record outside registry filters: '+id);
  // Retain scientific modules only; exclude contact and investigator modules.
  const data={nctId:id,briefTitle:p.identificationModule.briefTitle,officialTitle:p.identificationModule.officialTitle??null,
    firstPosted:first,lastUpdate:p.statusModule?.lastUpdatePostDateStruct?.date??null,
    studyStart:p.statusModule?.startDateStruct?.date??null,overallStatus:p.statusModule?.overallStatus??null,
    conditions:p.conditionsModule??{},design:p.designModule??{},description:p.descriptionModule??{},
    eligibility:p.eligibilityModule??{},interventions:p.armsInterventionsModule??{},outcomes:p.outcomesModule??{}};
  return {id,title:data.briefTitle,first, start:/^\d{4}-\d{2}-\d{2}$/.test(data.studyStart||'')?data.studyStart:null,
    data,hash:createHash('sha256').update(canonical(data)).digest('hex')};
}
export async function collect(fetcher=fetch) {
  const versionBefore=await fetchJson(BASE+'version',fetcher);
  if(!versionBefore.dataTimestamp) throw Error('Missing registry data timestamp');
  const url=new URL(BASE+'studies');
  url.searchParams.set('query.term',TERM);url.searchParams.set('pageSize','100');url.searchParams.set('countTotal','true');
  const queryUrl=url.href, seen=new Map(), tokens=new Set();
  let pages=0, expected;
  do {
    const page=await fetchJson(url.href,fetcher);pages++;
    if(pages===1){expected=page.totalCount;if(!Number.isSafeInteger(expected)||expected<0)throw Error('Missing totalCount');}
    if(!Array.isArray(page.studies)) throw Error('Invalid studies page');
    for(const study of page.studies){const row=normalize(study);if(seen.has(row.id))throw Error('Duplicate NCT across pages: '+row.id);seen.set(row.id,row);}
    const token=page.nextPageToken;
    if(!token)break;
    if(tokens.has(token))throw Error('Repeated page token');
    tokens.add(token);url.searchParams.set('pageToken',token);url.searchParams.delete('countTotal');
  } while(true);
  if(seen.size!==expected)throw Error('Registry count mismatch: '+seen.size+' / '+expected);
  const versionAfter=await fetchJson(BASE+'version',fetcher);
  if(versionBefore.dataTimestamp!==versionAfter.dataTimestamp)throw Error('Registry changed during pagination; retry entire run');
  return {queryUrl,version:versionBefore,pages,expected,rows:[...seen.values()]};
}
export async function main(){
  const args=process.argv.slice(2);
  if(args.some(a=>!['--write','--init-schema'].includes(a)))throw Error('Supported flags: --write --init-schema');
  if(args.includes('--init-schema')&&!args.includes('--write'))throw Error('--init-schema requires --write');
  const started=new Date().toISOString();
  const result=await collect();
  console.log(JSON.stringify({version:VERSION,query:result.queryUrl,registryVersion:result.version,expected:result.expected,pages:result.pages,ids:result.rows.map(r=>r.id)},null,2));
  if(!args.includes('--write'))return;
  if(!process.env.IML_CPRI_DATABASE_URL)throw Error('IML_CPRI_DATABASE_URL required; no production URL fallback');
  const {neon}=await import('@neondatabase/serverless');
  const sql=neon(process.env.IML_CPRI_DATABASE_URL);
  const corp=await sql`SELECT id,status,protocol_version,window_start::text,window_end::text FROM iml_cpri_corpus WHERE corpus_code=${CORPUS}`;
  if(corp.length!==1||corp[0].status!=='screening'||corp[0].protocol_version!=='CPRI-0.1'||corp[0].window_start!=='2020-01-01'||corp[0].window_end!=='2026-12-14')throw Error('Wrong database, corpus or state; frozen corpus never modified');
  if(args.includes('--init-schema')){
    const ddl=await readFile(new URL('../db/migrations/20261214_cpri_registry_ingest.sql',import.meta.url),'utf8');
    await sql.transaction(ddl.split(';').map(s=>s.trim()).filter(Boolean).map(s=>sql.query(s)));
  }
  const run=randomUUID(), corpusId=corp[0].id;
  // One transaction: lock corpus and fail closed if frozen concurrently.
  const payload=JSON.stringify(result.rows.map(r=>({nct:r.id,title:r.title,first:r.first,start:r.start,hash:r.hash,data:r.data})));
  await sql.transaction([
    sql`SELECT id FROM iml_cpri_corpus WHERE id=${corpusId} FOR UPDATE`,
    sql`INSERT INTO iml_cpri_registry_run(id,corpus_id,query_url,started_at,completed_at,registry_version,expected_count,retrieved_count,page_count,importer_version)
      VALUES(${run},(SELECT id FROM iml_cpri_corpus WHERE id=${corpusId} AND status='screening'),${result.queryUrl},${started},now(),${JSON.stringify(result.version)}::jsonb,${result.expected},${result.rows.length},${result.pages},${VERSION})`,
    sql`INSERT INTO iml_cpri_trial(corpus_id,registry_id,registry_url,title,first_posted,study_start,screening_status,screening_reason)
      SELECT ${corpusId},x.nct,'https://clinicaltrials.gov/study/'||x.nct,x.title,x.first::date,x.start::date,'pending','Imported from systematic registry search; manual screening required'
      FROM jsonb_to_recordset(${payload}::jsonb) AS x(nct text,title text,first text,start text)
      ON CONFLICT(corpus_id,registry_id) DO NOTHING`,
    sql`INSERT INTO iml_cpri_registry_snapshot(trial_id,content_sha256,scientific_fields)
      SELECT t.id,x.hash,x.data FROM jsonb_to_recordset(${payload}::jsonb) AS x(nct text,hash text,data jsonb)
      JOIN iml_cpri_trial t ON t.corpus_id=${corpusId} AND t.registry_id=x.nct ON CONFLICT(trial_id,content_sha256) DO NOTHING`,
    sql`INSERT INTO iml_cpri_registry_run_item(run_id,snapshot_id)
      SELECT ${run},s.id FROM jsonb_to_recordset(${payload}::jsonb) AS x(nct text,hash text)
      JOIN iml_cpri_trial t ON t.corpus_id=${corpusId} AND t.registry_id=x.nct
      JOIN iml_cpri_registry_snapshot s ON s.trial_id=t.id AND s.content_sha256=x.hash`
  ]);
  console.log('Committed registry run '+run+' with '+result.expected+' candidates; no eligibility decisions changed.');
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
