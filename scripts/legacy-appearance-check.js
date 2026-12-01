// Actual Legacy screen callbacks; shared native leaves are explicit adapters.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), Module = require('node:module');
const { transformSync } = require('@babel/core');
const root = path.resolve(__dirname, '..');
const contract = require('../src/features/forms/contract');
const hooks = []; let cursor = 0, effects = [], saves = [], failure = null, loadFailure = false, focused = 0, blurred = 0;
const react = {
 createElement(type, props, ...children) { return { type, props: { ...props, children } }; },
 useRef(value) { const i=cursor++; return hooks[i] || (hooks[i]={current:value}); },
 useState(value) { const i=cursor++; if(!(i in hooks)) hooks[i]=typeof value==='function'?value():value; return [hooks[i],next=>{hooks[i]=typeof next==='function'?next(hooks[i]):next;}]; },
 useEffect(effect,deps) { const i=cursor++,old=hooks[i]; if(!old || deps.some((d,j)=>d!==old.deps[j])) {old?.cleanup?.(); const record={deps};hooks[i]=record;effects.push(()=>{record.cleanup=effect();});} },
};
let dimensions = {width:375,fontScale:1};
const theme = require('./helpers/load-project-module')(root);
const native = {View:'View',Text:'Text',Pressable:'Pressable',ScrollView:'ScrollView',Modal:'Modal',KeyboardAvoidingView:'KeyboardAvoidingView',Platform:{OS:'ios'},Alert:{alert(){}},StyleSheet:{create:x=>x},useWindowDimensions:()=>dimensions};
const leaf = name => ({[name]:name});
const initial = {response:{quality_ratings:{},consistent_cups:null},savedFingerprint:'fingerprint',identity:{visible:false,name:'SECRET',process:'SECRET'},access:{canWrite:true},errors:[]};
const repository = {getLegacyResponse:async()=>{if(loadFailure) throw Error('Load unavailable');return {...initial};},saveLegacyResponse:async command=>{saves.push(command);return failure || {ok:true,savedFingerprint:'fingerprint',result:score(command.response),access:{canWrite:true}};},discardLegacyRecoveryDraft:async()=>{}};
const mocks = {react,'react-native':native,'../../../components/ui/TypographyAuditText':{TypographyAuditText:'Text'},'../../../components/ui/NotesInput':leaf('NotesInput'),'../../../components/ui/AppIcon':leaf('AppIcon'),
 '../../../theme/colors':theme('src/theme/colors.js'),'../../../theme/spacing':theme('src/theme/spacing.js'),'../../../theme/typography':theme('src/theme/typography.js'),
 '../../../data/sessionRepository':repository,'../../cupping/constants/sessionDetails':{getProcessLabel:x=>x},
 '../../cupping/components/focusNotesAboveKeyboard':{focusNotesAboveKeyboard:()=>{focused++;return()=>blurred++;}},
 '../../cupping/components/ScoreBalloons':{ScoreBalloons:'ScoreBalloons',useScoreBalloons:()=>({animations:[],triggerBalloons(){}})},
 '../../cupping/components/DefectsSection':{BEAN_DEFECT_OPTIONS:['moldy','phenolic','potato','otherBean'].map(key=>({key})),ROAST_DEFECT_OPTIONS:['underdeveloped','baked','uneven','overdeveloped'].map(key=>({key})),DefectTypeDialog:'DefectTypeDialog',DesignCDefectTypeItem:'DesignCDefectTypeItem'},
};
for(const name of ['AssessmentHeader','AssessmentSampleIdentity','AssessmentCupSelector','LocalTastingActions','KeywordPillRow']) mocks[`../../cupping/components/${name}`]=leaf(name);
function load(file,extra='') {const filename=path.join(root,file),mod=new Module(filename,module);mod.filename=filename;mod.paths=Module._nodeModulePaths(path.dirname(filename));const original=mod.require.bind(mod);mod.require=request=>Object.hasOwn(mocks,request)?mocks[request]:request==='../../cupping/data/flavourKeywords'?load('src/features/cupping/data/flavourKeywords.js'):original(request);mod._compile(transformSync(fs.readFileSync(filename,'utf8')+extra,{filename,babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx','@babel/plugin-transform-modules-commonjs']}).code,filename);return mod.exports;}
const {LegacyCuppingScreen,NotesField}=load('src/features/forms/legacy/LegacyCuppingScreen.js','\nexports.NotesField=NotesField;');
const identity=contract.resolveForm(contract.PROFILE,2).identity;
function score(response,n=3){return contract.scoreResponse({profile:contract.PROFILE,f:2,identity,cup_count:n,response},{profile:contract.PROFILE,f:2,identity});}
let props={sessionId:'session',sampleId:'A',cupCount:3,sampleCode:'68',coffeeNameOrigin:'ROUTE SECRET',process:'ROUTE SECRET',onScanPress(){}};
function render(fn=LegacyCuppingScreen,input=props){cursor=0;effects=[];const tree=fn(input);effects.forEach(effect=>effect());return tree;}
function nodes(tree,predicate){if(!tree||typeof tree!=='object')return[];if(Array.isArray(tree))return tree.flatMap(t=>nodes(t,predicate));return [...(predicate(tree)?[tree]:[]),...nodes(tree.props?.children,predicate),...nodes(tree.props?.footer,predicate)];}
function find(tree,predicate){const node=nodes(tree,predicate)[0];assert(node,'expected node');return node;}
const label=(tree,value)=>find(tree,n=>n.props?.accessibilityLabel===value);
const byType=(tree,type)=>nodes(tree,n=>n.type===type);
const byName=(tree,name)=>nodes(tree,n=>n.type?.name===name);
const bytes=tree=>JSON.stringify(tree);
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function reset(){hooks.forEach(h=>h?.cleanup?.());hooks.length=0;cursor=0;effects=[];saves=[];failure=null;loadFailure=false;}
async function loaded(){render();await tick();return render();}
async function main(){
 reset();let tree=await loaded();assert(!bytes(tree).includes('SECRET'),'route identity never bypasses repository guard');assert.equal(byType(tree,'AssessmentHeader')[0].props.hideUnavailableTemperature,true);assert.equal(byType(tree,'DesignCDefectTypeItem').length,0);assert.equal(label(tree,'Defects').props.accessibilityState.expanded,false);assert(!bytes(tree).includes('Result'));assert(!bytes(tree).includes('adapted'));assert(byType(tree,'Text').some(n=>n.props.children.includes('Total score')));assert.equal(byName(tree,'QualityRuler').length,7);assert.equal(byName(tree,'VerticalRuler').length,4);assert.deepEqual(byName(tree,'CupSet').map(n=>n.props.label),['Uniformity','Clean Cup','Sweetness']);assert(byType(tree,'Text').some(n=>n.props.children.includes('—')));
 assert.deepEqual(byName(tree,'NotesField').map(n=>n.props.label),['Fragrance / Aroma notes','General tasting notes']);
 const untouched=JSON.stringify(initial.response);label(tree,'Defects').props.onPress();tree=render();assert.equal(byType(tree,'DesignCDefectTypeItem').length,2);assert.equal(JSON.stringify(initial.response),untouched,'opening does not mutate source');assert.deepEqual(byName(tree,'NotesField').map(n=>n.props.label),['Fragrance / Aroma notes','General tasting notes','Defect notes']);assert(!byType(tree,'DesignCDefectTypeItem').some(n=>n.props.description));
 // Actual existing typed selector and severity path; clean exclusion remains.
 byType(tree,'DesignCDefectTypeItem')[0].props.onSlotPress(1);tree=render();byType(tree,'DefectTypeDialog')[0].props.onSelect('moldy');await tick();tree=render();assert(byType(tree,'View').some(n=>n.props.accessibilityLabel==='Defect classification'));assert.equal(label(tree,'Defects').props.children[1].props.children[0],'—','missing severity stays unknown');
 byType(tree,'DefectTypeDialog')[0].props.onClose();label(tree,'Defects').props.onPress();tree=render();assert.equal(byType(tree,'DesignCDefectTypeItem').length,0);await label(tree,'Save Legacy assessment').props.onPress();tree=render();assert.equal(label(tree,'Defects').props.accessibilityState.expanded,true,'invalid hidden severity reopens controls');assert(saves.some(s=>s.intent==='save'));assert.equal(saves.at(-1).complete,false,'invalid form is not completed');
 // Failed repository Save with actionable defect validation also opens disclosure.
 label(tree,'Defects').props.onPress();tree=render();failure={ok:false,errors:['scored_defect.kind:invalid_enum']};byName(tree,'NotesField')[0].props.onChange('retry');await tick();tree=render();await label(tree,'Save Legacy assessment').props.onPress();tree=render();assert.equal(label(tree,'Defects').props.accessibilityState.expanded,true);assert(bytes(tree).includes('Could not save assessment'));
 // A-B-A resets disclosure/native dialogs and uses a new note key; no stale opening.
 const oldKey=byName(tree,'NotesField')[0].props.key;props={...props,sampleId:'B'};render();await tick();tree=render();assert.equal(label(tree,'Defects').props.accessibilityState.expanded,false);props={...props,sampleId:'A'};render();await tick();tree=render();assert.equal(label(tree,'Defects').props.accessibilityState.expanded,false);assert.notEqual(byName(tree,'NotesField')[0].props.key,oldKey);
 // Guarded identity, canonical total and note source mapping, readonly and load error.
 reset();initial.identity={visible:true,name:'Trusted coffee',process:'Washed'};initial.response={quality_ratings:Object.fromEntries(['fragrance_aroma','flavor','aftertaste','acidity','body','balance','overall'].map(k=>[k,32])),consistent_cups:[1,2,3],clean_cups:[1,2,3],sweet_cups:[1,2,3],aroma_qualities:'orange',notes:'apple',defect_description:'baked observation'};initial.result=score(initial.response);initial.access={canWrite:false};tree=await loaded();assert.equal(byType(tree,'AssessmentSampleIdentity')[0].props.appearance,'panel');assert(byType(tree,'Text').some(n=>n.props.children.includes(initial.result.display_score)));assert(byName(tree,'QualityRuler').every(n=>n.props.disabled));assert(byName(tree,'NotesField').every(n=>n.props.readOnly));assert.deepEqual(byName(tree,'NotesField').map(n=>n.props.value),['orange','apple']);label(tree,'Defects').props.onPress();tree=render();assert.equal(byName(tree,'NotesField').at(-1).props.value,'baked observation');
 reset();loadFailure=true;tree=await loaded();assert(bytes(tree).includes('Load unavailable'));assert.equal(byName(tree,'QualityRuler').length,0);
 // Actual compact notes: recorded source only, focus/blur, native height growth/shrink,
 // readonly forwarding, invalid event safety and geometry fencing.
 reset();let changes=[],np={label:'Fragrance / Aroma notes',value:'orange apple',onChange:t=>changes.push(t),onFocus(){focused++;},onBlur(){blurred++;},flavourPills:true,readOnly:false,scale:.6};let note=render(NotesField,np),input=byType(note,'NotesInput')[0];assert.equal(input.props.style.height,64);assert(byType(note,'KeywordPillRow')[0].props.pills.length>=2);input.props.onFocus({nativeEvent:{}});note=render(NotesField,np);assert.equal(byType(note,'KeywordPillRow').length,0);byType(note,'NotesInput')[0].props.onBlur();note=render(NotesField,np);assert(focused&&blurred);let released=false;input=byType(note,'NotesInput')[0];const stale=input.props.onContentSizeChange;input.props.onContentSizeChange({get nativeEvent(){assert(!released);return{contentSize:{height:180.2}};}});released=true;note=render(NotesField,np);assert.equal(byType(note,'NotesInput')[0].props.style.height,183);byType(note,'NotesInput')[0].props.onChangeText('');np={...np,value:''};note=render(NotesField,np);assert.equal(byType(note,'NotesInput')[0].props.style.height,64);assert.deepEqual(byType(note,'KeywordPillRow')[0].props.pills,[],'placeholder never produces flavour data');assert.deepEqual(changes,['']);dimensions={width:320,fontScale:2};render(NotesField,np);note=render(NotesField,{...np,value:'Long'});byType(note,'NotesInput')[0].props.onContentSizeChange({nativeEvent:{contentSize:{height:400}}});stale({nativeEvent:{contentSize:{height:999}}});note=render(NotesField,{...np,value:'Long'});assert.equal(byType(note,'NotesInput')[0].props.style.height,402,'old dimensions cannot overwrite new measurement');
 console.log('PASS actual Legacy appearance: guarded identity, canonical/unknown total, rulers/observations, notes source/pills/focus/growth, typed defects/severity/failed-Save opening, read-only/load failure and A-B-A reset. Software only.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
