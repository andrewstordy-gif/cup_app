// Actual repository/lifecycle with an isolated real SQLite database. Candidate
// form seeded directly because production setup/NFC activation is still held.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const {canonicalize,sha256}=require('../src/features/forms/contract/canonical');
const root=path.resolve(__dirname,'..'),loader=require('./helpers/load-project-module');
const helper=path.join(__dirname,'custom-square-mile-storage-check.js'),moduleFixture=new Module(helper,module);moduleFixture.filename=helper;moduleFixture.paths=Module._nodeModulePaths(__dirname);
const source=fs.readFileSync(helper,'utf8');moduleFixture._compile(source.slice(0,source.indexOf('\nasync function main(){'))+'\nmodule.exports={environment,seed,defaults,S,M,A,B,pin,time,id,snapshot};',helper);
const {environment,seed,defaults,S,M,A,B,pin,time,id,snapshot}=moduleFixture.exports;
async function fresh(mode='blind',role='creator'){
 const env=environment();await env.initialize();seed(env);let actor=A,serial=100,afterCommit=null;
 env.native.prepare(`UPDATE sessions SET status='pending',cupping_mode=?,local_creator_profile_id=?,local_creator_activation_policy=1,local_setup_locked_at=?,local_setup_lock_snapshot=?`).run(mode,A,time,'b'.repeat(64));
 env.native.prepare('UPDATE samples SET cupping_mode=?').run(mode);
 env.native.prepare('INSERT INTO local_creator_sample_activations(session_id,local_profile_id,sample_id,sample_code,lock_snapshot,scanned_at) VALUES(?,?,?,?,?,?)').run(S,A,M,'A1','b'.repeat(64),time);
 if(role==='participant'){
  const incarnation=id(77),binding=sha256(canonicalize(['participant-selection-v1',S,A,incarnation,3,pin.form_key,pin.form_version,pin.form_hash]));
  env.native.exec('DELETE FROM local_creator_sample_activations');
  env.native.prepare('UPDATE sessions SET local_creator_profile_id=NULL,local_creator_activation_policy=NULL,local_setup_locked_at=NULL,local_setup_lock_snapshot=NULL').run();
  env.native.prepare('INSERT INTO local_participant_tasting_enrollments(session_id,local_profile_id,incarnation,binding_snapshot,enrolled_at) VALUES(?,?,?,?,?)').run(S,A,incarnation,binding,time);
  env.native.prepare('INSERT INTO local_participant_sample_activations(session_id,local_profile_id,sample_id,sample_code,binding_snapshot,scanned_at) VALUES(?,?,?,?,?,?)').run(S,A,M,'A1',binding,time);
 }
 const bridge={...env.db,withExclusiveTransactionAsync:async work=>{const result=await env.txn(work);const callback=afterCommit;afterCommit=null;callback?.();return result;}};
 const load=loader(root,{'./localDatabase':{getLocalDatabase:async()=>bridge},'./userProfileRepository':{getLocalProfileIdentity:async()=>actor,getOrCreateLocalProfileIdentity:async()=>actor},'../utils/secureIdentifiers':{generateDomainId:()=>id(serial++)}});
 return {...env,repo:load('src/data/sessionRepository.js'),actor:value=>actor=value,afterCommit:callback=>afterCommit=callback};
}
async function command(env,response){const value=await env.repo.getCustomSquareMileResponse(S,M);return {sessionId:S,sampleId:M,response,expectedRevision:value.revision,expectedIdentity:value.trusted.identity,expectedCupCount:value.n,expectedFingerprint:value.savedFingerprint,expectedTastingContextToken:value.tasting.contextToken,expectedRemovalGeneration:value.removalGeneration,expectedRecoveryRowToken:value.recoveryRowToken,expectedDraftRevision:value.draftRevision};}
async function historicalAggregateBytes(){
 const file=path.join(root,'src/data/localTastingState.js'),old=new Module(file,module);old.filename=file;old.paths=Module._nodeModulePaths(path.dirname(file));
 old._compile(require('node:child_process').execFileSync('git',['show','005cb03:src/data/localTastingState.js'],{cwd:root,encoding:'utf8'}),file);
 const current=require('../src/data/localTastingState'),registry=require('../src/features/forms/contract').REGISTRY;
 for(const form of [1,2]){const env=environment();await env.initialize();seed(env,form);const identity=registry.find(row=>row.f===form);
 env.native.prepare('UPDATE sessions SET form_key=?,form_version=?,form_hash=?').run(identity.form_key,identity.form_version,identity.form_hash);
 if(form===1)env.native.prepare('INSERT INTO cva_response_revisions VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id(400),S,M,1,identity.form_key,identity.form_version,identity.form_hash,3,'{"ratings":{"fragrance":7},"general_affective_notes":"raw orange"}',0,null,'exact','independent',time);
 else env.native.prepare('INSERT INTO legacy_responses VALUES(?,?,?,?,?,?,?,?,?)').run(M,S,identity.form_key,identity.form_version,identity.form_hash,3,'{"quality_ratings":{"fragrance_aroma":28},"notes":"raw lemon"}',0,time);
 const before=await old.exports.aggregateWithDb(env.db,S,A),after=await current.aggregateWithDb(env.db,S,A);assert.equal(after.json,before.json,'old SCA canonical aggregate bytes preserved');assert.equal(after.hash,before.hash);env.native.close();}
}
async function main(){
 await historicalAggregateBytes();
 for(const role of ['creator','participant'])for(const mode of ['open','blind']){
 const env=await fresh(mode,role),repo=env.repo;
 let value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.revision,0);assert.equal(value.identity.visible,mode==='open');
 const initial=snapshot(env.native);await repo.saveCustomSquareMileResponse(await command(env,defaults()));assert.equal(snapshot(env.native),initial,'untouched defaults create no owner/history/aggregate');
 await repo.saveCustomSquareMileRecoveryDraft(await command(env,{...defaults(),general_comments:'orange draft'}));value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.recoveryDraft.general_comments,'orange draft');assert.equal(env.native.prepare('SELECT COUNT(*) n FROM local_response_streams').get().n,0);
 const oldLeave=await command(env,defaults());await repo.saveCustomSquareMileRecoveryDraft(await command(env,{...defaults(),general_comments:'lemon draft'}));await assert.rejects(repo.discardCustomSquareMileRecoveryDraft(oldLeave),/stale/);
 await repo.discardCustomSquareMileRecoveryDraft(await command(env,defaults()));
 const partial={...defaults(),general_comments:'orange orange'};await repo.saveCustomSquareMileResponse(await command(env,partial));value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.complete,false);assert.equal(value.result,null);assert.equal(value.identity.visible,mode==='open');assert.equal(value.descriptors[0].keyword,'orange');
 assert.equal((await repo.getLocalTastingPresentation(S)).session.status,'in_progress');let presentation=await repo.getLocalTastingPresentation(S);assert.equal((await repo.completeLocalTasting(S,{expectedContextToken:presentation.tasting.contextToken})).status,'incomplete');
 const complete={...partial,overall:8};await repo.saveCustomSquareMileResponse(await command(env,complete));value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.result.display_score,'8');assert.equal(value.recoveryDraft,null);
 presentation=await repo.getLocalTastingPresentation(S);assert.equal((await repo.completeLocalTasting(S,{expectedContextToken:presentation.tasting.contextToken})).status,'complete');value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.identity.visible,true);assert.equal(value.tasting.completed,true);
 const completed=snapshot(env.native);await repo.saveCustomSquareMileResponse(await command(env,complete));assert.equal(snapshot(env.native),completed,'unchanged Save preserves completion/reveal/history');
 const stale=await command(env,complete);await repo.saveCustomSquareMileResponse(await command(env,{...complete,general_comments:'lemon edited'}));value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.tasting.completed,false);assert.equal(value.identity.visible,mode==='open');assert.equal(value.result.display_score,'8');assert.equal(value.everComplete,true);await assert.rejects(repo.saveCustomSquareMileResponse(stale),/stale/);
 await repo.saveCustomSquareMileResponse(await command(env,defaults()));value=await repo.getCustomSquareMileResponse(S,M);assert.equal(value.complete,false);assert.equal(value.result,null);assert.equal(value.everComplete,true);assert.equal(value.tasting.started,true);assert.equal(value.identity.visible,mode==='open');await repo.saveCustomSquareMileResponse(await command(env,complete));
 env.actor(B);await assert.rejects(repo.getCustomSquareMileResponse(S,M),/activate|actor|foreign/);env.actor(A);
 const before=snapshot(env.native);env.fail('INSERT INTO local_tasting_revisions');await assert.rejects(repo.saveCustomSquareMileResponse(await command(env,{...complete,overall:9})),/injected/);env.fail(null);assert.equal(snapshot(env.native),before,'aggregate failure rolls custom response/descriptor/source back');
 // Authority changes during aggregate work must roll back the known own append.
 const originalRows=env.native.prepare('SELECT COUNT(*) n FROM custom_square_mile_response_revisions').get().n;
 let altered=false;env.hook(sql=>{if(!altered&&sql.includes('FROM local_tasting_revisions')&&env.native.prepare('SELECT COUNT(*) n FROM custom_square_mile_response_revisions').get().n>originalRows){altered=true;env.native.prepare(`UPDATE ${role==='creator'?'local_creator_sample_activations':'local_participant_sample_activations'} SET scanned_at=?`).run('2026-12-04T10:01:00.000Z');}});
 const authorityBefore=snapshot(env.native);await assert.rejects(repo.saveCustomSquareMileResponse(await command(env,{...complete,overall:11})),/stale_authorization|stale_context/);env.hook(null);assert.equal(snapshot(env.native),authorityBefore);
 // A late completion/edit cannot resurrect a removed selection or its draft.
 await repo.saveCustomSquareMileRecoveryDraft(await command(env,{...complete,general_comments:'recovery before removal'}));
 const late=await command(env,complete),p=await repo.getLocalTastingPresentation(S),target=p.session.samples.find(sample=>sample.id===M);
 assert.equal(target.localRemoval.canRemove,true);
 const remove=role==='creator'?repo.removeCreatorTastingSample:repo.removeParticipantSample;
 await remove({sessionId:S,sampleId:M,expectedRemovalToken:target.localRemoval.removalToken});
 for(const table of ['custom_square_mile_response_revisions','custom_square_mile_recovery_drafts'])assert.equal(env.native.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n,0);
 await assert.rejects(repo.saveCustomSquareMileResponse(late),/scan_to_activate/);assert.equal((await repo.getLocalTastingPresentation(S)).tasting.started,true,'removal never erases started history');
 env.native.close();
 }
 for(const role of ['creator','participant']){const readRace=await fresh('blind',role);await readRace.repo.saveCustomSquareMileResponse(await command(readRace,{...defaults(),overall:8,general_comments:'PRIVATE ACTOR A NOTES'}));readRace.afterCommit(()=>readRace.actor(B));await assert.rejects(readRace.repo.getCustomSquareMileResponse(S,M),/actor_changed/);readRace.actor(A);assert.equal((await readRace.repo.getCustomSquareMileResponse(S,M)).response.general_comments,'PRIVATE ACTOR A NOTES');readRace.native.close();}
 const race=await fresh();const raceCommand=await command(race,{...defaults(),overall:10});race.afterCommit(()=>race.actor(B));await assert.rejects(race.repo.saveCustomSquareMileResponse(raceCommand),/actor_changed/);race.actor(A);assert.equal((await race.repo.getCustomSquareMileResponse(S,M)).result.display_score,'10','saved source remains private despite withheld wrong-actor acknowledgement');race.native.close();
 const deleted=await fresh();await deleted.repo.saveCustomSquareMileResponse(await command(deleted,{...defaults(),overall:9}));await deleted.repo.saveCustomSquareMileRecoveryDraft(await command(deleted,{...defaults(),overall:10}));await deleted.repo.deleteSessionById(S);for(const table of ['custom_square_mile_response_revisions','custom_square_mile_recovery_drafts'])assert.equal(deleted.native.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n,0);deleted.native.close();
 console.log('PASS Custom Square Mile actual repository Open/Blind: zero-default no start/ownership, recovery CAS, partial/complete, descriptors/manual result, active completion/reopen/re-hide, foreign actor and aggregate rollback. Production setup/NFC remains held; no device/app data.');
}
main().catch(error=>{console.error(error);process.exitCode=1});
