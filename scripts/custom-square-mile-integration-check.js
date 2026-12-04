// Actual setup callbacks, database and metadata routing. Native NFC is a fake
// transport; this is not physical-device or tag-write evidence.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const {fixture}=require('./helpers/sample-code-fixture'),loader=require('./helpers/load-project-module');
const root=path.resolve(__dirname,'..'),file=path.join(__dirname,'sample-code-screen-check.js'),m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
const source=fs.readFileSync(file,'utf8');m._compile(source.slice(0,source.indexOf('async function main(){'))+'\nmodule.exports={harness};',file);const {harness}=m.exports;
const forms=require('../src/features/forms/sessionFormRoute'),contract=require('../src/features/forms/contract');
const snapshot=env=>JSON.stringify(Object.fromEntries(env.sqlite.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all().map(({name})=>[name,env.sqlite.prepare(`SELECT * FROM "${name}" ORDER BY rowid`).all()])));
function patchHarness(env,mode,S){const h=harness(env,3,S),deps=h.dependencies;h.isCustom=true;h.sheetCuppingMode=mode;h.dependencies=()=>({...deps(),setSessionMode:value=>{h.sessionMode=value;}});return h;}
async function add(h,index,mode){h.run('handleOpenAddSheet');h.sheetCoffeeNameOrigin=`Custom coffee ${index}`;h.sheetProcess='1';h.sheetCupNumber=3;h.sheetCuppingMode=mode;h.isSheetCuppingModeDefault=false;h.tagId=`CUSTOM-${index}`;h.physicalPayload=null;await h.run('handleScanCup');assert(h.pendingAdditionRef.current,'actual write stages pending assignment');assert.equal((await h.env.repo.getOwnedSessionSetup(h.sessionUUID)).cuppingMode,index===1?null:mode,'unverified first write does not bind mode');await h.run('handleScanToCheckCup');assert.equal(h.samples.length,index);assert.equal((await h.env.repo.getOwnedSessionSetup(h.sessionUUID)).cuppingMode,mode);}
async function command(env,S,sample,response){const v=await env.repo.getCustomSquareMileResponse(S,sample.id);return{sessionId:S,sampleId:sample.id,response,expectedRevision:v.revision,expectedIdentity:v.trusted.identity,expectedCupCount:v.n,expectedFingerprint:v.savedFingerprint,expectedTastingContextToken:v.tasting.contextToken,expectedRemovalGeneration:v.removalGeneration,expectedRecoveryRowToken:v.recoveryRowToken,expectedDraftRevision:v.draftRevision};}
const response=()=>({indicators:{sweetness:0,acidity:0,mouthfeel:0,aftertaste:0,structure:0,cooling:0},overall:8,general_comments:'orange'});
function routeChecks(){
 const {parse}=require('@babel/parser'),generate=require('@babel/generator').default,{transformSync}=require('@babel/core');
 const ast=parse(fs.readFileSync(path.join(root,'src/navigation/AppNavigator.js'),'utf8'),{sourceType:'module',plugins:['jsx']});
 const find=(node,predicate)=>!node||typeof node!=='object'?null:predicate(node)?node:Object.values(node).flatMap(value=>Array.isArray(value)?value:[value]).map(child=>find(child,predicate)).find(Boolean);
 const branch=find(ast,node=>node.type==='IfStatement'&&node.test.type==='BinaryExpression'&&node.test.left.name==='route'&&node.test.right.value==='Cupping');
 const code=transformSync(`function render(){${generate(branch).code}}`,{babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx']}).code;
 for(const form of [1,2,3,4,null]){const deps={React:{createElement:(type,props,...children)=>({type,props,children})},route:'Cupping',selectedCupContext:{cuppingForm:form,sessionId:'customopen0001',sampleId:'sample',sampleCode:'A1',coffeeNameOrigin:'PRIVATE RAW'},LegacyCuppingScreen:'Legacy',CustomSquareMileCuppingScreen:'Custom',CuppingScreen:'CVA',View:'View',Text:'Text',spacing:{lg:24},UNSUPPORTED_MESSAGE:'Unsupported',handleScanNextCupFromCupping(){},setSelectedSessionId(){},setRoute(){},cuppingReturnRoute:'Details',selectedSessionId:null,isScanInProgress:false,sessionSampleContexts:[],handleCuppingSampleSwipe(){}};
 const result=new Function(...Object.keys(deps),code+';return render();')(...Object.values(deps));assert.equal(result.type,form===1?'CVA':form===2?'Legacy':form===3?'Custom':'View');if(form===3){assert.equal(result.props.sampleCode,'A1');assert.equal(result.props.coffeeNameOrigin,undefined,'wrapper cannot receive untrusted identity');}}
 const file=path.join(root,'src/features/forms/contract/index.js'),old=new Module(file,module);old.filename=file;old.paths=Module._nodeModulePaths(path.dirname(file));old._compile(require('node:child_process').execFileSync('git',['show','005cb03:src/features/forms/contract/index.js'],{cwd:root,encoding:'utf8'}),file);assert.equal(old.exports.resolveForm(old.exports.PROFILE,3).ok,false,'historical client rejects new form instead of guessing SCA');
}
async function activeRouteChecks(env,S){
 const {parse}=require('@babel/parser'),generate=require('@babel/generator').default;
 const ast=parse(fs.readFileSync(path.join(root,'src/features/cupping/screens/ActiveSessionScreen.js'),'utf8'),{sourceType:'module',plugins:['jsx']});
 const find=(node,predicate)=>!node||typeof node!=='object'?null:predicate(node)?node:Object.values(node).flatMap(value=>Array.isArray(value)?value:[value]).map(child=>find(child,predicate)).find(Boolean);
 const callback=find(ast,node=>node.type==='VariableDeclarator'&&node.id?.name==='loadActiveSession').init;
 const card=find(ast,node=>node.type==='JSXOpeningElement'&&node.name?.name==='CustomSquareMileSampleCard');
 for(const mode of ['pending','complete']){
  if(mode==='complete'){const p=await env.repo.getLocalTastingPresentation(S);assert.equal((await env.repo.completeLocalTasting(S,{expectedContextToken:p.tasting.contextToken})).status,'complete');}
  const state={},deps={...env.repo,sessionId:S,isCancelled:false,completionBusyRef:{current:null},isPinnedForm:forms.isPinnedForm,isPinnedCva:forms.isPinnedCva,getLocalProfileIdentity:async()=>JSON.parse(env.storage.get('cup_app:user_profile')).uuid};
  for(const name of ['IsMarkingComplete','SetupAccess','TastingPresentation','Session','Cups','IsLoading','LoadError','MarkCompleteDialogVisible','MarkCompleteDialogMessage','ExpandedCupId'])deps['set'+name]=value=>state[name]=value;
  for(const name of ['getSampleFeedback','getSampleDefects','getSampleFlavourObservations'])deps[name]=()=>assert.fail('custom active route must not call SCA reader');
  const run=new Function(...Object.keys(deps),`return (${generate(callback).code});`)(...Object.values(deps));await run();assert.equal(state.LoadError,'');assert.equal(state.Session.cuppingForm,3);assert(state.Cups.some(cup=>cup.finalScore==='8'));
  const props={cup:state.Cups.find(cup=>cup.finalScore==='8'),index:0,scale:1,loadedSession:state.Session,mode,reloadCount:0,getCustomSquareMileResponse:env.repo.getCustomSquareMileResponse,onSamplePress(){},cups:state.Cups};
  for(const key of ['defaultExpanded','readSavedAssessment','sessionId']){const expression=card.attributes.find(attr=>attr.name?.name===key).value.expression;const value=new Function(...Object.keys(props),`return (${generate(expression).code});`)(...Object.values(props));assert.equal(value,key==='defaultExpanded'?mode==='complete':key==='sessionId'?S:env.repo.getCustomSquareMileResponse);}
 }
 // Whole-load actor guard catches a profile switch after the safe status read.
 const state={},getStatus=env.repo.getSessionSampleFinalStatus,deps={...env.repo,sessionId:S,isCancelled:false,completionBusyRef:{current:null},isPinnedForm:forms.isPinnedForm,isPinnedCva:forms.isPinnedCva,getLocalProfileIdentity:async()=>JSON.parse(env.storage.get('cup_app:user_profile')).uuid,getSessionSampleFinalStatus:async id=>{const value=await getStatus(id);env.actor(env.actorB);return value;}};
 for(const name of ['IsMarkingComplete','SetupAccess','TastingPresentation','Session','Cups','IsLoading','LoadError','MarkCompleteDialogVisible','MarkCompleteDialogMessage','ExpandedCupId'])deps['set'+name]=value=>state[name]=value;
 await new Function(...Object.keys(deps),`return (${generate(callback).code});`)(...Object.values(deps))();assert.equal(state.Session,null);assert.deepEqual(state.Cups,[]);assert.equal(state.LoadError,'Could not load active session.');env.actor(env.actorA);
 const identity=loader(root)('src/features/cupping/screens/activeSessionIdentity.js');const message=identity.buildActiveSessionShareMessage({sessionName:'Example'},[{cuppingForm:3,finalScore:'8',coffeeNameOrigin:'Sample'}]);assert(message.includes('Sample  8'));assert(!message.includes('8.00'));
}

async function main(){
 routeChecks();
 assert.deepEqual(contract.REGISTRY.map(row=>row.f),[1,2,3]);assert.equal(contract.REGISTRY.filter(row=>row.f===3).length,1);
 for(const mode of ['open','blind']){
  const S=mode==='open'?'customopen0001':'customblind001',directory=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'custom-full-')),host=fixture(path.join(directory,'host.db')),h=patchHarness(host,mode,S);await add(h,1,mode);
  const beforeMismatch=snapshot(host),writes=h.writes.length;h.run('handleOpenAddSheet');h.sheetCoffeeNameOrigin='Wrong mode';h.sheetProcess='1';h.sheetCuppingMode=mode==='open'?'blind':'open';h.tagId='WRONGMODE';h.physicalPayload=null;await h.run('handleScanCup');assert.equal(h.writes.length,writes,'wrong second mode cannot dispatch a write');assert.equal(snapshot(host),beforeMismatch,'wrong second mode cannot mutate database');
  await add(h,2,mode);const setup=await host.repo.getOwnedSessionSetup(S);const preparation=await host.repo.getSessionSampleFinalStatus(S);assert(Object.values(preparation).every(item=>item.response===null&&!item.hasAnyFeedback),'preparation statuses never invoke active-only private reads');assert.equal(setup.cuppingForm,3);assert.equal(setup.cuppingMode,mode);assert.equal(forms.requireFormRoute(setup,setup.samples[0],JSON.parse(setup.samples[0].metadataJson)),3);assert.throws(()=>forms.requireFormRoute(setup,{...setup.samples[0],cuppingMode:mode==='open'?'blind':'open'}),/mode/);assert.throws(()=>forms.requireFormRoute(setup,setup.samples[0],{f:3,m:mode==='open'?'b':'o'}),/mode/);
  const ready=await host.repo.getSessionLockReadiness(S);
  for(const badMode of [null,mode==='open'?'blind':'open']){host.sqlite.prepare('UPDATE sessions SET cupping_mode=? WHERE id=?').run(badMode,S);const badState=snapshot(host);await assert.rejects(host.repo.getSessionLockReadiness(S),/verified draft/);await assert.rejects(host.repo.lockSessionSetup({sessionId:S,expectedSnapshot:ready.snapshot}),/verified draft/);assert.equal(snapshot(host),badState,'malformed custom mode cannot acquire a lock or mutate state');host.sqlite.prepare('UPDATE sessions SET cupping_mode=? WHERE id=?').run(mode,S);}
  await host.repo.lockSessionSetup({sessionId:S,expectedSnapshot:ready.snapshot});
  assert.equal((await host.repo.getLocalTastingPresentation(S)).session.samples[0].tastingActive,false);await assert.rejects(host.repo.getCustomSquareMileResponse(S,setup.samples[0].id),/scan_to_activate/);
  const tag=JSON.parse(setup.samples[0].metadataJson),target=await host.repo.resolveActiveSampleFromCupMetadata({cupUUID:setup.samples[0].cupUUID,metadata:tag});assert.equal(target.cuppingForm,3);
  const saved=await host.repo.saveCustomSquareMileResponse(await command(host,S,setup.samples[0],response()));assert.equal(saved.result.display_score,'8');await activeRouteChecks(host,S);
  const participant=fixture(path.join(directory,'participant.db'));const imported=await participant.repo.resolveActiveSampleFromCupMetadata({cupUUID:'PARTICIPANT-READ',metadata:tag});assert.equal(imported.cuppingForm,3);
  const local=await participant.repo.getSessionById(S);assert.equal(local.cuppingMode,mode);assert.equal(local.samples.length,1,'cold participant only discovers scanned sample');assert.equal((await participant.repo.getCustomSquareMileResponse(S,imported.sampleId)).response,null,'separate phone source is independent');
  const pBefore=snapshot(participant);await participant.repo.resolveActiveSampleFromCupMetadata({cupUUID:'PARTICIPANT-READ',metadata:tag});assert.equal(snapshot(participant),pBefore,'repeat scan preserves source and membership');
  await assert.rejects(participant.repo.resolveActiveSampleFromCupMetadata({cupUUID:'OTHER',metadata:{...tag,z:'ZZ',m:mode==='open'?'b':'o'}}),/mode|conflict/);assert.equal(snapshot(participant),pBefore);
  const pSample=local.samples[0];await participant.repo.saveCustomSquareMileResponse(await command(participant,S,pSample,{...response(),overall:10,general_comments:'lemon'}));assert.equal((await host.repo.getCustomSquareMileResponse(S,setup.samples[0].id)).result.display_score,'8');
  const own=await participant.repo.getCustomSquareMileResponse(S,pSample.id);assert.equal(own.identity.visible,mode==='open');assert.equal(own.result.display_score,'10');
  const statuses=await host.repo.getSessionSampleFinalStatus(S);assert.equal(statuses[setup.samples[0].id].customSquareMile,true);assert.equal(statuses[setup.samples[0].id].finalScore,'8');assert.equal(statuses[setup.samples[1].id].hasAnyFeedback,false);
  host.restart();participant.restart();assert.equal((await host.repo.getCustomSquareMileResponse(S,setup.samples[0].id)).result.display_score,'8');assert.equal((await participant.repo.getCustomSquareMileResponse(S,pSample.id)).response.general_comments,'lemon');
  host.sqlite.close();participant.sqlite.close();fs.rmSync(directory,{recursive:true,force:true});
 }
 console.log('PASS full custom actual setup/write-check/lock/creator scan and cold participant bootstrap, per-session mode binding/mismatch rejection, repeated scans, independent results and typed statuses. Fake native transport only; no physical test.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
