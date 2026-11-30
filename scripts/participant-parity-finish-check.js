// Real isolated SQLite devices + actual existing form/queue/navigation callbacks.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),Module=require('node:module');
const {fixture}=require('./helpers/sample-code-fixture');
const file=path.join(__dirname,'completed-tasting-edit-check.js'),mod=new Module(file,module);mod.filename=file;mod.paths=Module._nodeModulePaths(__dirname);
const source=fs.readFileSync(file,'utf8');mod._compile(source.slice(0,source.indexOf('\nasync function main(){'))+'\nmodule.exports={fresh,scan,full,canonicalUi,legacyUi,command,gate,tick,snapshot,ast,find,all,evaluate};',file);
const {fresh,full,canonicalUi,legacyUi,command,gate,tick,snapshot,ast,find,all,evaluate}=mod.exports;
const S='nfzyy8y0pqizn6',root=path.resolve(__dirname,'..');
const cva=require('../src/features/cupping/data/cvaResponse');
const tag=(form,code='A4',mode=form===1?'b':'o')=>({u:S,f:form,m:mode,y:1,z:code,n:'Synthetic fixture',p:1,e:'Synthetic session',t:4,d:261019,i:8});
const scan=(env,metadata,cup=`TAG-${metadata.z}`)=>env.repo.resolveActiveSampleFromCupMetadata({cupUUID:cup,metadata});
const presentation=env=>env.repo.getLocalTastingPresentation(S);
const get=(env,s,form)=>form===1?env.repo.getCvaResponse(S,s.id):env.repo.getLegacyResponse(S,s.id);
async function save(env,s,form,response){const saved=await get(env,s,form);return (form===1?env.repo.saveCvaResponse:env.repo.saveLegacyResponse)({...command(saved,s,response),...(form===2?{complete:true}:{})});}
async function remove(env,s,token){const p=await presentation(env);return env.repo.removeParticipantSample({sessionId:S,sampleId:s.id,expectedRemovalToken:token||p.session.samples.find(row=>row.id===s.id).localRemoval.removalToken});}
const record=(env,table)=>JSON.stringify(env.sqlite.prepare(`SELECT * FROM ${table} ORDER BY rowid`).all());
function predecessor(env){const file=path.join(root,'src/data/sessionRepository.js'),old=require('node:child_process').execFileSync('git',['show','e548a57:src/data/sessionRepository.js'],{cwd:root,encoding:'utf8'}),read=fs.readFileSync;fs.readFileSync=function(name,...args){return String(name)===file?old:read.call(this,name,...args);};try{env.reload();}finally{fs.readFileSync=read;}}

async function lifecycle(form){
 const creator=await fresh(form),wire=creator.raw.samples.map(row=>JSON.parse(row.metadataJson)),ownerBefore=snapshot(creator.env);
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cup-participant-parity-')),env=fixture(path.join(dir,'test.db'));env.actor(env.actorB);
 const first=await scan(env,wire[0],creator.raw.samples[0].cupUUID),a=(await presentation(env)).session.samples[0];
 let p=await presentation(env);assert.equal(p.session.samples.length,1,'no unseen roster imported');assert.equal(p.tasting.isLocalCreator,false);assert.equal(p.tasting.canManageSetup,false);assert.equal(p.tasting.activeSelection,true);assert.equal(p.session.status,'pending');assert.equal(p.session.samples[0].tastingActive,true);assert.equal(first.sampleCode,wire[0].z);
 assert.equal(env.sqlite.prepare('SELECT local_creator_profile_id AS creator,local_setup_locked_at AS lock FROM sessions').get().creator,null);assert.equal(env.sqlite.prepare('SELECT local_setup_locked_at AS value FROM sessions').get().value,null);assert.equal((await env.complete(S)).status,'incomplete');
 const blank=await get(env,a,form),token=p.tasting.contextToken;await save(env,a,form,full(env,a,form));assert.equal((await env.complete(S)).status,'complete');
 const noOp=snapshot(env);await scan(env,wire[0],creator.raw.samples[0].cupUUID);assert.equal(snapshot(env),noOp,'active rescan keeps scores, COMPLETE, order and evidence');
 const ui=form===1?canonicalUi(env,a):legacyUi(env,a);await ui.load();assert.equal(form===1?ui.deps().disabled:ui.readOnly,false,'actual completed participant form editable');
 const old=await get(env,a,form);await save(env,a,form,old.response);assert.equal((await presentation(env)).tasting.completed,true,'no-op Save retains completion');
 if(form===1){ui.run('update',r=>({...r,general_affective_notes:'UNSAVED'}));ui.run('goBack');ui.alerts.at(-1)[2][0].onPress();assert.equal(ui.back,0);ui.run('goBack');ui.alerts.at(-1)[2][1].onPress();}
 else{ui.run('edit',r=>({...r,notes:'UNSAVED'}));await ui.saveQueue.current.drain();assert.equal((await presentation(env)).tasting.completed,true);ui.run('goBack');ui.alerts.at(-1)[2][0].onPress();ui.run('goBack');await ui.alerts.at(-1)[2][1].onPress();assert.equal((await get(env,a,form)).recoveryDraft,null);}
 assert.equal(ui.back,1);assert.equal((await presentation(env)).tasting.completed,true,'Leave/Stay preserves committed state');
 await save(env,a,form,{...old.response,...(form===1?{general_affective_notes:'SAVED NOTES'}:{notes:'SAVED NOTES'})});p=await presentation(env);assert.equal(p.tasting.completed,false);assert.equal(p.session.status,'in_progress');assert.equal(p.session.samples[0].identityHidden,form===1);await env.complete(S);
 await scan(env,wire[1],creator.raw.samples[1].cupUUID);p=await presentation(env);const b=p.session.samples[1];assert.equal(p.session.samples.length,2);assert.equal(p.session.status,'in_progress');assert.equal(p.tasting.completed,false);assert.equal((await get(env,b,form)).response,null);assert.equal((await get(env,a,form)).response.general_affective_notes||(await get(env,a,form)).response.notes,'SAVED NOTES');await assert.rejects(env.repo.completeLocalTasting(S,{expectedContextToken:token}));
 const priorA=await get(env,a,form),neighbour=await get(env,b,form),before=snapshot(env),permission=p.session.samples[0].localRemoval;
 env.failAt('DELETE FROM local_participant_sample_activations');await assert.rejects(remove(env,a,permission.removalToken),/injected/);env.failAt(null);assert.equal(snapshot(env),before,'failed removal atomic rollback');
 await remove(env,a,permission.removalToken);p=await presentation(env);assert.equal(p.session.samples.length,2);assert.equal(p.session.samples[0].tastingActive,false);assert.equal(p.session.samples[0].sampleCode,a.sampleCode);assert.deepEqual((await get(env,b,form)).response,neighbour.response);assert.deepEqual((await get(env,b,form)).identity,neighbour.identity,'target-only neighbour data preserved');
 await assert.rejects(get(env,a,form),/scan_to_activate/);await assert.rejects((form===1?env.repo.saveCvaResponse:env.repo.saveLegacyResponse)(command(priorA,a,priorA.response)));await assert.rejects(env.repo.adoptSavedTasting({sessionId:S,sampleId:a.id,expectedSourceToken:'stale'}));
 env.restart();p=await presentation(env);assert.equal(p.session.samples[0].tastingActive,false);await scan(env,wire[0],creator.raw.samples[0].cupUUID);const reset=await get(env,a,form);assert.equal(reset.response?.notes||reset.response?.general_affective_notes||'','');assert.deepEqual(reset.response?.ratings||reset.response?.quality_ratings||{},{});await assert.rejects((form===1?env.repo.saveCvaResponse:env.repo.saveLegacyResponse)(command(priorA,a,priorA.response)));
 await save(env,a,form,full(env,a,form));await remove(env,b);await env.complete(S);const completedToken=(await presentation(env)).tasting.contextToken,history=record(env,'local_participant_tasting_completion_events');await scan(env,wire[1],creator.raw.samples[1].cupUUID);await remove(env,b);p=await presentation(env);assert.equal(p.tasting.completed,false,'known membership ABA never revives completion');assert.notEqual(p.tasting.contextToken,completedToken);assert.equal(record(env,'local_participant_tasting_completion_events'),history);await assert.rejects(env.repo.completeLocalTasting(S,{expectedContextToken:completedToken}));
 await remove(env,a);p=await presentation(env);assert.equal(p.session.status,'pending');assert.equal(p.tasting.canComplete,false);assert.equal(p.tasting.canManageSetup,false);await assert.rejects(env.complete(S));assert.equal(p.session.samples.length,2);
 assert.equal(snapshot(creator.env),ownerBefore,'separate creator device DB untouched');
 await env.repo.deleteSessionById(S);for(const table of ['local_participant_tasting_enrollments','local_participant_sample_activations','local_participant_sample_removals','local_participant_tasting_completion_events'])assert.equal(env.sqlite.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n,0);await scan(env,wire[0],creator.raw.samples[0].cupUUID);await assert.rejects((form===1?env.repo.saveCvaResponse:env.repo.saveLegacyResponse)(command(blank,a,form===1?cva.createCvaDraft(a.cupNumber):{})),'delete/reimport cannot borrow old context');env.sqlite.close();
 console.log(`PASS R1-130 form${form} two-device ownership/known-only scans, completed form/edit/discard, target clear+grey, restart/blank reactivation, ABA/history/delete; no NFC simulation claims.`);
}

async function compatibility(form){
 const env=fixture();predecessor(env);for(const code of ['A4','B7'])await scan(env,tag(form,code));const known=(await presentation(env)).session.samples;
 for(const s of known)await save(env,s,form,full(env,s,form));await env.complete(S);const tables=['sessions','samples','cva_response_revisions','legacy_responses','local_response_streams','local_tasting_revisions','local_tasting_completion_events','local_session_foundations'],before=tables.map(table=>record(env,table));env.reload();await scan(env,tag(form));
 const p=await presentation(env);assert.equal(p.tasting.completed,true);assert(p.session.samples.every(row=>row.tastingActive));for(const [i,table]of tables.entries())assert.equal(record(env,table),before[i],`proven old participant ${table} unchanged on enrollment`);
 const current=await get(env,known[0],form);assert.equal(current.sessionComplete,false,'raw closure metadata unchanged by enrollment');assert.equal(current.tasting.completed,true);assert.equal(current.access.canEditCompleted,true);const untouched=snapshot(env);await save(env,known[0],form,current.response);assert.equal(snapshot(env),untouched,'upgrade completed no-op does not append revision/reopen');
 if(form===2){const ui=legacyUi(env,known[0]);await ui.load();ui.run('edit',r=>({...r,notes:'RECOVERY'}));await ui.saveQueue.current.drain();assert.equal((await presentation(env)).tasting.completed,true);ui.run('goBack');assert(ui.alerts.length);ui.alerts.at(-1)[2][0].onPress();ui.run('goBack');await ui.alerts.at(-1)[2][1].onPress();assert.equal(ui.back,1);assert.equal((await get(env,known[0],form)).recoveryDraft,null);assert.equal((await presentation(env)).tasting.completed,true);}
 await scan(env,tag(form,'C8'));assert.equal((await presentation(env)).tasting.completed,false,'new known sample invalidates preserved full completion');assert.equal((await presentation(env)).session.samples.length,3);
 console.log(`PASS R1-130 form${form} exact predecessor proven scans: saved bytes/revisions/history/qualified completion preserved; later roster growth safely reopens.`);
}

async function negatives(){for(const form of [1,2]){
 const env=fixture();await scan(env,tag(form));const s=(await presentation(env)).session.samples[0],old=await get(env,s,form),before=snapshot(env);env.actor(env.actorB);await assert.rejects(scan(env,tag(form)));await assert.rejects(get(env,s,form));await assert.rejects(presentation(env),/foreign_activation/);await assert.rejects(env.repo.getSessionSampleFinalStatus(S),/foreign_activation/);await assert.rejects(remove(env,s));await assert.rejects(env.complete(S));env.actor(env.actorA);assert.equal(snapshot(env),before,'foreign enrollment never falls back');
 const malformed=fixture();predecessor(malformed);const first=await scan(malformed,tag(form)),sample=(await presentation(malformed)).session.samples[0];malformed.reload();malformed.sqlite.exec('CREATE TABLE sample_feedback(sample_id TEXT,session_id TEXT)');malformed.sqlite.prepare('INSERT INTO sample_feedback VALUES (?,NULL)').run(sample.id);const untouched=snapshot(malformed);await assert.rejects(scan(malformed,tag(form)));assert.equal(snapshot(malformed),untouched,'unknown child evidence not promoted');assert.equal(malformed.sqlite.prepare('SELECT COUNT(*) AS n FROM local_participant_tasting_enrollments').get().n,0);
 const recovered=fixture();predecessor(recovered);await scan(recovered,tag(form));await scan(recovered,tag(form,'B7'));recovered.reload();recovered.sqlite.prepare('DELETE FROM physical_code_observations WHERE code=?').run('B7');const missing=snapshot(recovered);await assert.rejects(scan(recovered,tag(form)));assert.equal(snapshot(recovered),missing,'other known missing scan provenance not inferred');
 const race=fixture();await scan(race,tag(form));const target=(await presentation(race)).session.samples[0];await save(race,target,form,full(race,target,form));await race.complete(S);const current=await get(race,target,form);race.afterCommit(()=>race.actor(race.actorB));await assert.rejects((form===1?race.repo.saveCvaResponse:race.repo.saveLegacyResponse)(command(current,target,{...current.response,...(form===1?{general_affective_notes:'CHANGE'}:{notes:'CHANGE'})})),/actor_changed/);race.actor(race.actorA);
 const canceled=fixture();await scan(canceled,tag(form));let live=true;canceled.hook(sql=>{if(sql.startsWith('SELECT status, local_creator_profile_id'))live=false;});const unchanged=snapshot(canceled);await assert.rejects(canceled.repo.resolveActiveSampleFromCupMetadata({cupUUID:'OTHER',metadata:tag(form,'B7'),isScanCurrent:()=>live}),/scan_cancelled/);canceled.hook(null);assert.equal(snapshot(canceled),unchanged,'revoked scan commits no new sample/activation');
 const stale=fixture();await scan(stale,tag(form));const a=(await presentation(stale)).session.samples[0],saved=await get(stale,a,form);stale.actor(stale.actorB);await assert.rejects((form===1?stale.repo.saveCvaResponse:stale.repo.saveLegacyResponse)(command(saved,a,saved.response||{})));stale.actor(stale.actorA);
 assert(first.sampleId);assert(old.tasting.activeSelection);
 }console.log('PASS R1-130 both-form foreign actor, unproven/corrupt import, stale write and postcommit actor/cancelled scan fences.');}

async function queue(){const env=fixture();await scan(env,tag(2));const a=(await presentation(env)).session.samples[0];await save(env,a,2,full(env,a,2));await env.complete(S);const ui=legacyUi(env,a);await ui.load();const held=gate();ui.makeQueue({},()=>held.wait);const oldEdit=ui.capture('edit');oldEdit(r=>({...r,notes:'STALE'}));await remove(env,a);await scan(env,tag(2));held.release();const result=await ui.saveQueue.current.drain();assert.equal(result.ok,false);assert.equal((await get(env,a,2)).recoveryDraft,null);
 await save(env,a,2,full(env,a,2));await env.complete(S);await ui.load();const token=ui.savedContext.tasting.contextToken,edit=ui.capture('edit'),saveOld=ui.capture('saveAssessment');await ui.load();assert.equal(ui.savedContext.tasting.contextToken,token);const value=JSON.stringify(ui.responseRef.current);edit(r=>({...r,notes:'STALE HANDLER'}));await saveOld();assert.equal(JSON.stringify(ui.responseRef.current),value);console.log('PASS R1-130 actual participant Legacy queue generation and same-token reload callback fences.');}

async function scanCaptureRaces(){for(const form of [1,2])for(const role of ['participant','creator']){
 const setup=role==='creator'?await fresh(form):{env:fixture()},env=setup.env,metadata=role==='creator'?JSON.parse(setup.raw.samples[0].metadataJson):tag(form),cup=role==='creator'?setup.raw.samples[0].cupUUID:`TAG-${metadata.z}`;
 await scan(env,metadata,cup);let sample=(await presentation(env)).session.samples[0];const removeTarget=async()=>{const p=await presentation(env);return (role==='creator'?env.repo.removeCreatorTastingSample:env.repo.removeParticipantSample)({sessionId:S,sampleId:sample.id,expectedRemovalToken:p.session.samples[0].localRemoval.removalToken});};
 // Establish a previously cleared blank source: Legacy semantic hash remains
 // null->null, so aggregate-only optimistic comparison would miss this race.
 await removeTarget();await scan(env,metadata,cup);const transact=env.bridge.withExclusiveTransactionAsync;let intervened=false;
 env.bridge.withExclusiveTransactionAsync=async work=>{const result=await transact(work);if(!intervened){intervened=true;await removeTarget();}return result;};
 await assert.rejects(scan(env,metadata,cup),/stale_membership/);env.bridge.withExclusiveTransactionAsync=transact;assert.equal((await presentation(env)).session.samples[0].tastingActive,false);await scan(env,metadata,cup);assert.equal((await presentation(env)).session.samples[0].tastingActive,true);
 if(role==='participant'){
  let changed=false;env.bridge.withExclusiveTransactionAsync=async work=>{const result=await transact(work);if(!changed){changed=true;await env.repo.deleteSessionById(S);await scan(env,metadata,cup);}return result;};await assert.rejects(scan(env,metadata,cup),/stale_membership/);env.bridge.withExclusiveTransactionAsync=transact;assert.equal((await presentation(env)).session.samples.length,1);
 }
 }console.log('PASS R1-130 both roles/forms actual inter-transaction blank removal generation and delete/reimport scan capture fences without external callbacks.');}

async function uiChecks(){
 const details=ast('src/features/cupping/screens/CuppingSessionDetailsScreen.js'),list=ast('src/features/cupping/screens/CuppingSessionScreen.js');
 const active=find(details,n=>n.type==='VariableDeclarator'&&n.id?.name==='usesActiveCompletion').init;assert.equal(evaluate(active,{sessionId:S,tastingPresentation:{session:{id:S},tasting:{activeSelection:true,isLocalCreator:false}}}),true);
 const label=find(list,n=>n.type==='ObjectProperty'&&n.key?.name==='uploadStatusLabel').value;assert.equal(evaluate(label,{presentation:{tasting:{activeSelection:true,isLocalCreator:false}},statusLabel:'Complete'}),'Not uploaded');assert.equal(evaluate(label,{presentation:{tasting:{activeSelection:false,isLocalCreator:false}},statusLabel:'Complete'}),null);
 const screenFile='src/features/cupping/screens/CuppingSessionDetailsScreen.js',current=fs.readFileSync(path.join(root,screenFile),'utf8'),prior=require('node:child_process').execFileSync('git',['show','e548a57:'+screenFile],{cwd:root,encoding:'utf8'}),priorAst=require('@babel/parser').parse(prior,{sourceType:'module',plugins:['jsx']});
 const render=tree=>find(tree,n=>n.type==='CallExpression'&&n.callee?.object?.name==='samples'&&n.callee?.property?.name==='map'&&all(n,x=>x.type==='JSXOpeningElement'&&x.name?.name==='CoffeeSampleCard').length),currentRender=render(details),priorRender=render(priorAst),normalized=JSON.parse(JSON.stringify(currentRender));assert(currentRender&&priorRender);
 const code=node=>require('@babel/generator').default(node).code;
 for(const name of ['LegacySampleCard','CoffeeSampleCard']){const binding=tree=>find(tree,n=>n.type==='JSXOpeningElement'&&n.name?.name===name),now=binding(currentRender),old=binding(priorRender),copy=binding(normalized);const attr=(node,key)=>node.attributes.find(a=>a.name?.name===key);let opened=0;const sample={id:'fixture',cupUUID:'tag',localRemoval:{canRemove:true}},deps={sample,index:0,samples:[sample],lockOperationRef:{current:null},isRemovingParticipantSample:false,isCompletingSession:false,canEditSessionSetup:true,showInProgressFooter:false,isSessionDirty:false,onOpenSample(){opened++;},requestSetupExit:fn=>fn(),savedSessionIdRef:{current:S},sampleStatusById:{},handleOpenEditSheet(){opened++;}};
  for(const key of ['canRemove','showRemove',...(name==='CoffeeSampleCard'?['onEditSample']:[])]){const actual=attr(now,key),original=attr(old,key);assert.equal(evaluate(actual.value.expression,{...deps,sessionStatusBadgeLabel:'Draft'}),key==='onEditSample'?undefined:false,'DRAFT appearance grants no deferred action');for(const status of ['Pending','In Progress','Complete']){const a=evaluate(actual.value.expression,{...deps,sessionStatusBadgeLabel:status}),b=evaluate(original.value.expression,{...deps,sessionStatusBadgeLabel:status});assert.equal(typeof a,typeof b);if(typeof a!=='function')assert.equal(a,b);else a();}attr(copy,key).value=JSON.parse(JSON.stringify(original.value));}
  const pinFixture={formKey:'fixture',formVersion:'version',formHash:'hash'};assert.strictEqual(evaluate(attr(now,'formPin').value.expression,{sessionForm:pinFixture}),pinFixture,'existing trusted pin forwarded unchanged');
  assert.equal(evaluate(attr(now,name==='LegacySampleCard'?'onPress':'onOpenSample').value.expression,{...deps,sessionStatusBadgeLabel:'Draft'}),undefined,'DRAFT cannot open tasting');
  if(name==='LegacySampleCard'){
   // UI-LEGACY-002 adds display-only saved-response inputs. Assert each exact
   // binding before excluding only those four additions from historical parity.
   const expected={formPin:'sessionForm',sessionId:"sessionStatusBadgeLabel === 'Draft' ? null : sessionId",refreshKey:'presentationRevision',fontScale:'fontScale',readSavedAssessment:'getLegacyResponse',defaultExpanded:'isSessionComplete'};
   for(const [key,expression] of Object.entries(expected)){
    assert.equal(now.attributes.filter(attribute=>attribute.name?.name===key).length,1,`exactly one Legacy ${key} binding`);
    assert.equal(attr(old,key),undefined,`Legacy ${key} is an intentional addition`);
    assert.equal(code(attr(now,key).value.expression),expression,`exact intended Legacy ${key} expression`);
   }
   const reader=()=>{},readDeps={sessionId:S,presentationRevision:17,fontScale:1.5,getLegacyResponse:reader};
   assert.equal(evaluate(attr(now,'sessionId').value.expression,{...readDeps,sessionStatusBadgeLabel:'Draft'}),null,'DRAFT suppresses saved assessment reads');
   for(const status of ['Pending','In Progress','Complete'])assert.equal(evaluate(attr(now,'sessionId').value.expression,{...readDeps,sessionStatusBadgeLabel:status}),S,'non-DRAFT reads retain exact session identity');
   assert.equal(evaluate(attr(now,'refreshKey').value.expression,readDeps),17,'note-only presentation refresh is forwarded');
   assert.equal(evaluate(attr(now,'fontScale').value.expression,readDeps),1.5,'native text scale is forwarded');
   assert.equal(evaluate(attr(now,'readSavedAssessment').value.expression,readDeps),reader,'existing trusted read function is forwarded unchanged');
   for(const isSessionComplete of [false,true])assert.equal(evaluate(attr(now,'defaultExpanded').value.expression,{isSessionComplete}),isSessionComplete,'initial expansion forwards exact explicit session completion');
   copy.attributes=copy.attributes.filter(attribute=>!Object.hasOwn(expected,attribute.name?.name));
  }
  if(name==='CoffeeSampleCard'){
   const expected={formPin:'sessionForm',sessionId:"sessionStatusBadgeLabel === 'Draft' ? null : sessionId",refreshKey:'presentationRevision',detailStatusState:'cvaDetailStatusState'};
   for(const [key,expression] of Object.entries(expected)){
    assert.equal(now.attributes.filter(attribute=>attribute.name?.name===key).length,1,`exactly one CVA ${key} binding`);
    assert.equal(attr(old,key),undefined,`CVA ${key} is an intentional addition`);
    assert.equal(code(attr(now,key).value.expression),expression,`exact intended CVA ${key} expression`);
   }
   assert.equal(evaluate(attr(now,'sessionId').value.expression,{sessionId:S,sessionStatusBadgeLabel:'Draft'}),null,'CVA DRAFT has no saved detail read');
   for(const label of ['Pending','In Progress','Complete'])assert.equal(evaluate(attr(now,'sessionId').value.expression,{sessionId:S,sessionStatusBadgeLabel:label}),S);
   assert.equal(evaluate(attr(now,'refreshKey').value.expression,{presentationRevision:21}),21);
   for(const state of ['ready','loading','unavailable'])assert.equal(evaluate(attr(now,'detailStatusState').value.expression,{cvaDetailStatusState:state}),state);
   copy.attributes=copy.attributes.filter(attribute=>!Object.hasOwn(expected,attribute.name?.name));
  }
 }
 assert.equal(code(normalized),code(priorRender),'exact pre-R1-130 render structure and props except explicit DRAFT-only inert gates and individually asserted Legacy display-read inputs');assert(!current.includes('PreparationSampleCard'));assert(!fs.existsSync(path.join(root,'src/features/cupping/components/PreparationSampleCard.js')));
 console.log('PASS R1-131 exact pre-R1-130 card structure with DRAFT-only inert actions and four asserted Legacy display-read inputs and explicit initial-expansion default; non-DRAFT actions, CVA props and participant footer/list flags retained.');
}
async function main(){for(const form of [1,2]){await lifecycle(form);await compatibility(form);}await negatives();await queue();await scanCaptureRaces();await uiChecks();}
main().catch(error=>{console.error(error);process.exitCode=1;});
