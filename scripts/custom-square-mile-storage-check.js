// Real isolated SQLite only. No phone, application database, profile or NFC used.
const assert = require('node:assert/strict');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const loadProject = require('./helpers/load-project-module');
const schema = require('../src/data/integratedSessionSchema');
const store = require('../src/features/forms/square-mile/customResponseStore');
const forms = require('../src/features/forms/contract');
const {canonicalize} = require('../src/features/forms/contract/canonical');
const plainRows = value => value == null ? value : JSON.parse(JSON.stringify(value));
const root = path.resolve(__dirname, '..');
const rowsSql = "SELECT type,name,tbl_name,sql FROM sqlite_master WHERE name NOT GLOB 'sqlite_*' ORDER BY type,name";
const id = n => `${n.toString(16).padStart(8,'0')}-1111-4111-8111-111111111111`;
const S='nfzyy8y0pqizn6', M=id(2), A=id(3), B=id(4), time='2026-12-04T10:00:00.000Z';
const pin={form_key:'custom_square_mile_cupapp',form_version:'1.0.0',form_hash:'7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff'};
const registry=forms.REGISTRY;
const defaults=()=>({indicators:{sweetness:0,acidity:0,mouthfeel:0,aftertaste:0,structure:0,cooling:0},overall:null,general_comments:''});
function environment() {
 const native=new DatabaseSync(':memory:'); native.exec('PRAGMA foreign_keys=ON');
 let failAt=null, hook=null;
 const db={async execAsync(sql){native.exec(sql);if(failAt&&sql.includes(failAt))throw Error('injected');},
  async getFirstAsync(sql,args=[]){const value=native.prepare(sql).get(...args)||null;if(hook)await hook(sql);return plainRows(value);},
  async getAllAsync(sql,args=[]){return plainRows(native.prepare(sql).all(...args));},
  async runAsync(sql,args=[]){const value=native.prepare(sql).run(...args);if(failAt&&sql.includes(failAt))throw Error('injected');return value;}};
 const txn=async callback=>{native.exec('BEGIN IMMEDIATE');try{const result=await callback(db);native.exec('COMMIT');return result;}catch(error){native.exec('ROLLBACK');throw error;}};
 const bridge={...db,withExclusiveTransactionAsync:txn};
 const load=loadProject(root,{'expo-sqlite':{openDatabaseAsync:async()=>bridge}});
 return {native,db,txn,load,initialize:()=>load('src/data/localDatabase.js').getLocalDatabase(),fail(value){failAt=value;},hook(value){hook=value;}};
}
function snapshot(native){return JSON.stringify({version:native.prepare('PRAGMA user_version').get(),schema:native.prepare(rowsSql).all(),data:native.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all().map(({name})=>[name,native.prepare(`SELECT * FROM "${name}" ORDER BY rowid`).all()])});}
function copySchema(env,template){for(const type of ['table','index'])for(const row of template.filter(r=>r.type===type))env.native.exec(row.sql);env.native.exec('INSERT INTO cup_session_store_schema VALUES(5);INSERT INTO local_session_state_schema VALUES(1);PRAGMA user_version=9;');}
function seed(env,form=3){env.native.prepare(`INSERT INTO sessions(id,session_uuid,session_display_id,session_name,session_type,session_date,cupping_form,form_key,form_version,form_hash,cupping_mode,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(S,'synthetic-session','S','Synthetic','4','4 Dec 2026',form,pin.form_key,pin.form_version,pin.form_hash,'open',time,time);
 env.native.prepare(`INSERT INTO samples(id,session_id,cup_uuid,cup_number,cupping_form,cupping_mode,sample_code,sample_metadata_json,coffee_name_origin,process,position_index,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(M,S,'synthetic-cup',3,form,'open','A1','{}','Example','Washed',0,time,time);}
function bind(env,actor=A){env.native.prepare('INSERT INTO local_response_streams(session_id,sample_id,local_profile_id,bound_at) VALUES(?,?,?,?)').run(S,M,actor,time);}
async function migrationChecks(template,load){
 for(const version of [1,2,3,4]){
  const env=environment();copySchema(env,template);seed(env,1);
  env.native.exec('DROP TABLE custom_square_mile_recovery_drafts;DROP TABLE custom_square_mile_response_revisions;');
  if(version<4){env.native.exec('DROP TABLE local_direct_reassignment_receipts;DROP TABLE local_pending_direct_reassignments;');if(version===3)env.native.exec(load('src/data/directCupReassignmentStore.js').V3_SCHEMA);}
  if(version===1)env.native.exec('DROP TABLE local_pending_cup_reassignments;DROP TABLE local_cup_reassignment_receipts;');
  env.native.exec(`DROP TABLE cup_session_store_schema;${schema[`V${version}_MARKER_DDL`]};INSERT INTO cup_session_store_schema VALUES(${version});PRAGMA user_version=${version+4};`);
  assert.equal(await schema.recognize(env.db),version,'exact historical fingerprint recognized before DDL');
  env.native.prepare('INSERT INTO cva_response_revisions VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id(50),S,M,1,'sca_cva_affective','1.0.0','historical-cva-hash',3,'{ "historical": "CVA bytes" }',0,null,'historical calculation','historical defect',time);
  env.native.prepare('INSERT INTO legacy_responses VALUES(?,?,?,?,?,?,?,?,?)').run(M,S,'sca_legacy','1.0.0','historical-legacy-hash',3,'{ "historical": "Legacy bytes" }',0,time);
  const oldResponses=JSON.stringify([env.native.prepare('SELECT * FROM cva_response_revisions').all(),env.native.prepare('SELECT * FROM legacy_responses').all()]);
  const oldSource=JSON.stringify(env.native.prepare('SELECT * FROM sessions').all());const oldSamples=JSON.stringify(env.native.prepare('SELECT * FROM samples').all());
  const before=snapshot(env.native);env.fail('CREATE TABLE custom_square_mile_response_revisions');
  await assert.rejects(env.txn(db=>schema.upgrade(db,version)),/injected/);assert.equal(snapshot(env.native),before,'migration failure rolls all schema and source back');
  env.fail(null);await env.txn(db=>schema.upgrade(db,version));assert.equal(await schema.recognize(env.db),5);
  assert.equal(schema.fingerprint(env.native.prepare(rowsSql).all()),schema.SCHEMA_HASH);
  assert.equal(JSON.stringify(env.native.prepare('SELECT * FROM sessions').all()),oldSource);assert.equal(JSON.stringify(env.native.prepare('SELECT * FROM samples').all()),oldSamples);
  assert.equal(JSON.stringify([env.native.prepare('SELECT * FROM cva_response_revisions').all(),env.native.prepare('SELECT * FROM legacy_responses').all()]),oldResponses,'raw historical SCA source/result/policy bytes are never rewritten');
  assert.equal(env.native.prepare('SELECT COUNT(*) n FROM custom_square_mile_response_revisions').get().n,0);
  env.native.close();
 }
 const bad=environment();copySchema(bad,template);bad.native.exec('ALTER TABLE samples ADD COLUMN unexpected TEXT');const before=snapshot(bad.native);
 await assert.rejects(bad.txn(db=>schema.upgrade(db,4)),/incompatible/);assert.equal(snapshot(bad.native),before,'unknown/tampered schema unchanged');bad.native.close();
}
async function storageChecks(env){
 seed(env);let allowed=true,actor=A,contextToken='a'.repeat(64),generation=0,authorizationCalls=0,intercept=null;
 const capability={registry,async authorize(db,ctx){authorizationCalls++;if(intercept)await intercept(ctx);return {allowed,actor,sessionId:S,sampleId:M,contextToken,removalGeneration:generation,binding:{role:'creator',incarnation:'synthetic'}};}};
 const scope={sessionId:S,sampleId:M,actor:A,capability};
 const read=()=>env.txn(db=>store.readWithDb(db,scope));
 const recovery=()=>env.txn(db=>store.readRecoveryWithDb(db,scope));
 async function command(response){const state=await read(),draft=await recovery();return {...scope,response,expectedRevision:state.revision,expectedIdentity:pin,expectedCupCount:state.n,expectedFingerprint:state.savedFingerprint,expectedTastingContextToken:state.contextToken,expectedRemovalGeneration:state.removalGeneration,expectedRecoveryRowToken:draft.rowToken,expectedDraftRevision:draft.draftRevision};}
 let counter=100;const save=cmd=>env.txn(db=>store.saveWithDb(db,cmd,()=>id(counter++),()=>[]));const draft=cmd=>env.txn(db=>store.writeRecoveryWithDb(db,cmd));const discard=cmd=>env.txn(db=>store.discardRecoveryWithDb(db,cmd));
 const initial=snapshot(env.native);await assert.rejects(env.txn(db=>store.readWithDb(db,{...scope,capability:null})),/authorization_required/);
 await assert.rejects(env.txn(db=>store.readWithDb(db,{...scope,sessionId:id(1)})),/invalid_scope/);
 allowed=false;await assert.rejects(read(),/authorization_denied/);allowed=true;actor=B;await assert.rejects(read(),/authorization_denied/);actor=A;assert.equal(snapshot(env.native),initial);
 assert.equal((await read()).revision,0);assert.equal((await read()).response,null);
 assert.equal((await save(await command(defaults()))).noChange,true);assert.equal((await draft(await command(defaults()))).noChange,true);assert.equal(snapshot(env.native),initial,'untouched zero defaults create no source/owner/progress/recovery');
 const notes={...defaults(),general_comments:'Orange'};await assert.rejects(save(await command(notes)),/ownership_required/);
 await draft(await command(notes));const r1=await recovery();assert.equal(r1.response.general_comments,'Orange');
 const nativeRow=env.native.prepare('SELECT * FROM custom_square_mile_recovery_drafts').get();assert.equal(Object.getPrototypeOf(nativeRow),null);
 const rawRecovery=await env.txn(db=>store.readRecoveryWithDb({...db,getFirstAsync:async(sql,args=[])=>env.native.prepare(sql).get(...args)||null},scope));assert.equal(rawRecovery.rowToken,r1.rowToken,'null-prototype database row has the exact same canonical token');assert.equal(env.native.prepare('SELECT COUNT(*) n FROM local_response_streams').get().n,0,'recovery never binds ownership');
 const staleLeave=await command(notes);await draft(await command({...defaults(),general_comments:'Lemon'}));await assert.rejects(discard(staleLeave),/stale_recovery/);
 await draft(await command(defaults()));assert.deepEqual((await recovery()).response,defaults(),'intentional clearing remains recoverable');await discard(await command(defaults()));assert.equal((await recovery()).rowToken,null);
 bind(env);const partial={...defaults(),indicators:{...defaults().indicators,sweetness:1}};let saved=await save(await command(partial));assert.equal(saved.complete,false);assert.equal(saved.result,null);assert.equal(saved.revision,1);
 const complete={...notes,overall:8};const frozen=await command(complete);saved=await save(frozen);assert.equal(saved.result.display_score,'8');assert.deepEqual(saved.result.exact_score,{numerator:8,denominator:1});
 assert.deepEqual((await read()).response,complete);await assert.rejects(save(frozen),/stale_context/);assert.equal((await save(await command(complete))).noChange,true);
 const recorded=[{keyword:'orange',label:'orange',colour:'#ff8800',sourceField:'general_comments'}];
 const descriptorCommand=await command(complete);await env.txn(db=>store.saveWithDb(db,descriptorCommand,()=>id(counter++),()=>recorded));
 assert.deepEqual((await read()).descriptors,recorded,'recorded descriptor revision read without re-extraction');
 await save(await command(defaults()));assert.equal((await read()).complete,false);assert.equal((await read()).everComplete,true,'clearing preserves committed completion history');
 // Every concurrency dimension rejects before writes.
 for(const mutation of [{expectedRevision:99},{expectedCupCount:8},{expectedFingerprint:'b'.repeat(64)},{expectedTastingContextToken:'b'.repeat(64)},{expectedRemovalGeneration:2},{expectedRecoveryRowToken:'b'.repeat(64)},{expectedDraftRevision:99}]){const cmd={...await command(complete),...mutation};const before=snapshot(env.native);await assert.rejects(save(cmd),/stale_/);assert.equal(snapshot(env.native),before);}
 let cmd=await command(complete);const beforeFailure=snapshot(env.native);env.fail('INSERT INTO custom_square_mile_response_revisions');await assert.rejects(save(cmd),/injected/);env.fail(null);assert.equal(snapshot(env.native),beforeFailure,'failed append rolls source back');
 await assert.rejects(env.txn(db=>store.saveWithDb(db,cmd,()=>id(counter++),()=>{throw Error('descriptor failure')})),/descriptor/);assert.equal(snapshot(env.native),beforeFailure);
 // Change authority after an asynchronous row read: no payload and no write.
 let changed=false;env.hook(sql=>{if(!changed&&sql.includes('ORDER BY revision DESC')){changed=true;contextToken='c'.repeat(64);}});await assert.rejects(read(),/stale_authorization/);env.hook(null);contextToken='a'.repeat(64);
 cmd=await command(complete);let count=0;intercept=()=>{if(++count===4)allowed=false;};await assert.rejects(save(cmd),/authorization_denied/);intercept=null;allowed=true;assert.equal(snapshot(env.native),beforeFailure,'post-write authority failure rolls transaction back');
 // An allowed-but-different context at final acknowledgement also rolls back.
 cmd=await command(complete);count=0;intercept=()=>{if(++count===4)contextToken='d'.repeat(64);};await assert.rejects(save(cmd),/stale_authorization/);intercept=null;contextToken='a'.repeat(64);assert.equal(snapshot(env.native),beforeFailure);
 // Trusted session/sample invariants are independently checked, not delegated.
 for(const [sql,restore] of [["UPDATE samples SET cupping_mode='blind'","UPDATE samples SET cupping_mode='open'"],["UPDATE samples SET cup_number=9","UPDATE samples SET cup_number=3"],["UPDATE sessions SET form_hash='bad'",`UPDATE sessions SET form_hash='${pin.form_hash}'`]]){env.native.exec(sql);await assert.rejects(read(),/invalid_context|unsupported_session/);env.native.exec(restore);}
 await assert.rejects(env.txn(db=>store.readWithDb(db,{...scope,sampleId:id(999),capability:{registry,authorize:async()=>({allowed:true,actor:A,sessionId:S,sampleId:id(999),contextToken,removalGeneration:0,binding:{}})}})),/unsupported_session/);
 // Frozen command is captured before the first await.
 cmd=await command(complete);let first=true;intercept=()=>{if(first){first=false;cmd.response.general_comments='mutated after await';}};saved=await save(cmd);intercept=null;assert.equal(saved.response.general_comments,'Orange');assert.equal((await read()).response.general_comments,'Orange');
 await draft(await command({...complete,general_comments:'draft'}));generation=1;assert.equal((await recovery()).response,null,'stale context recovery is never leaked or silently restored');assert.notEqual((await recovery()).rowToken,null);generation=0;await discard(await command(complete));
 env.native.prepare('UPDATE local_response_streams SET local_profile_id=?').run(B);await assert.rejects(read(),/foreign_stream/);env.native.prepare('UPDATE local_response_streams SET local_profile_id=?').run(A);
 const raw=env.native.prepare('SELECT response_json FROM custom_square_mile_response_revisions ORDER BY revision DESC LIMIT 1').get().response_json;
 const damaged=JSON.parse(raw);delete damaged.indicators.cooling;env.native.prepare('UPDATE custom_square_mile_response_revisions SET response_json=? WHERE revision=(SELECT MAX(revision) FROM custom_square_mile_response_revisions)').run(canonicalize(damaged));await assert.rejects(read(),/invalid_saved_response/);
 assert(authorizationCalls>20);assert.deepEqual(forms.REGISTRY.map(row=>row.f),[1,2,3]);assert.equal(forms.resolveForm(forms.PROFILE,3).ok,true);
}
async function main(){const env=environment();await env.initialize();assert.equal(await schema.recognize(env.db),5);const template=env.native.prepare(rowsSql).all();await migrationChecks(template,env.load);await storageChecks(env);env.native.close();console.log('PASS Custom Square Mile isolated real SQLite: exact v1/v2/v3/v4 → v5/user9, rollback/fingerprints/source bytes, guarded partial/complete revisions, independent manual score, recovery CAS/clearing/isolation, frozen input and authority races. Full isolated candidate has one active f3 identity. No app data/device used.');}
main().catch(error=>{console.error(error);process.exitCode=1;});
