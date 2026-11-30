// Actual Sessions component, loader/card/callbacks; native/repository hosts mocked.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const {parse}=require('@babel/parser'),generate=require('@babel/generator').default,{transformSync}=require('@babel/core');
const root=path.resolve(__dirname,'..'),file='src/features/cupping/screens/CuppingSessionScreen.js',source=fs.readFileSync(path.join(root,file),'utf8');
const tree=parse(source,{sourceType:'module',plugins:['jsx']}),base=parse(require('node:child_process').execFileSync('git',['show','0d10e7c:'+file],{cwd:root,encoding:'utf8'}),{sourceType:'module',plugins:['jsx']});
function all(n,p){if(!n||typeof n!=='object')return[];return[...(p(n)?[n]:[]),...Object.values(n).flatMap(v=>(Array.isArray(v)?v:[v]).flatMap(c=>all(c,p)))];}
const constants=parse(fs.readFileSync(path.join(root,'src/features/cupping/constants/sessionDetails.js'),'utf8'),{sourceType:'module'});
const functions=['hasLocalSessionCompletion','getSessionStatusBadgeLabel'].map(name=>generate(all(constants,n=>n.type==='FunctionDeclaration'&&n.id?.name===name)[0]).code).join('\n');
const {formIdentity}=require('../src/features/forms/sessionFormRoute');
const getBadge=new Function(functions+';return getSessionStatusBadgeLabel;')();
const themes=require('./helpers/load-project-module')(root),{colors}=themes('src/theme/colors.js'),{typography}=themes('src/theme/typography.js'),{spacing}=themes('src/theme/spacing.js');
let hooks=[],cursor=0,effects=[],rows=[],presentations={},statuses={},calls=[],opened=[],created=0;
const React={createElement:(type,props,...children)=>({type,props:{...props,children}}),useState(value){const index=cursor++;if(!(index in hooks))hooks[index]=value;return[hooks[index],next=>hooks[index]=typeof next==='function'?next(hooks[index]):next];},useRef(value){const index=cursor++;return hooks[index]||(hooks[index]={current:value});},useMemo(fn){cursor++;return fn();},useEffect(fn,deps){const index=cursor++;if(!hooks[index]){hooks[index]={deps};effects.push(fn);}}};
const mocks={react:React,'react-native':{Pressable:'Pressable',ScrollView:'ScrollView',TextInput:'TextInput',View:'View',StyleSheet:{create:v=>v},useWindowDimensions:()=>({width:375})},'@expo/vector-icons/Ionicons':'Ionicons',
 '../../../components/ui/IconButton':{IconButton:'IconButton'},'../../../components/ui/TypographyAuditText':{TypographyAuditText:'Text'},'../../../components/ui/Header':{Header:'Header'},'../../../components/ui/ScreenFooter':{ScreenFooter:'ScreenFooter'},'../../../components/ui/WarningDialog':{WarningDialog:'WarningDialog'},'../../../theme/colors':{colors},'../../../theme/spacing':{spacing},'../../../theme/typography':{typography},
 '../../../data/sessionRepository':{listSessions:async()=>{calls.push('list');return rows;},getLocalTastingPresentation:async id=>{calls.push('presentation');return presentations[id];},getSessionSampleFinalStatus:async id=>{calls.push('scores');return statuses[id]||{};},getSessionSetupAccess:async()=>{calls.push('setup');return{canManageSetup:false};},deleteSessionById:async id=>{calls.push('delete');assert(rows.some(r=>r.id===id));}},'../../../services/errorLogger':{logAppError:()=>{}},'../constants/sessionDetails':{getSessionStatusBadgeLabel:getBadge},'../../style-guide/components/SessionStatusBadge':{SessionStatusBadge:'Badge'},'./savedSessionIdentity':{projectSavedSessionIdentity:session=>({sessionName:session.sessionName,sessionType:'Quality Control',sessionDate:'24 Oct 2026',identityHidden:Boolean(session.hidden)})},'../../forms/sessionFormRoute':require('../src/features/forms/sessionFormRoute')};
const {code}=transformSync(source,{filename:path.join(root,file),babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx','@babel/plugin-transform-modules-commonjs']});const mod=new Module(path.join(root,file),module);mod.require=request=>{assert(Object.hasOwn(mocks,request),`unexpected import ${request}`);return mocks[request];};mod._compile(code,path.join(root,file));
function expand(node){if(Array.isArray(node))return node.map(expand);if(!node||typeof node!=='object')return node;if(typeof node.type==='function')return expand(node.type(node.props));return{...node,props:{...node.props,children:expand(node.props.children)}};}
function nodes(n,p){if(Array.isArray(n))return n.flatMap(c=>nodes(c,p));if(!n||typeof n!=='object')return[];return[...(p(n)?[n]:[]),...nodes(n.props?.children,p)];}
const props={onBackPress(){},onNewSessionPress(){created++;},onSessionPress:item=>opened.push(item)};
const render=()=>{cursor=0;return expand(mod.exports.CuppingSessionScreen(props));};
async function load(fixture){
 hooks=[];effects=[];calls=[];opened=[];
 rows=fixture.map((f,i)=>({id:'row-'+i,status:f.status,sessionDisplayId:'fallback',cuppingForm:f.rowForm}));
 presentations=Object.fromEntries(fixture.map((f,i)=>{const pin=f.pin===undefined?formIdentity(f.form||1):f.pin;return ['row-'+i,{session:{id:'row-'+i,status:f.status,sessionName:Object.hasOwn(f,'title')?f.title:'Session '+i,hidden:f.hidden,
 cuppingForm:pin?.f,formKey:pin?.form_key,formVersion:pin?.form_version,formHash:pin?.form_hash,samples:f.status==='new'?[]:[{id:'sample'}]},tasting:f.flags}];}));
 statuses=Object.fromEntries(fixture.map((f,i)=>['row-'+i,f.status==='in_progress'?{sample:{hasAnyFeedback:true}}:{}]));render();effects.forEach(fn=>fn());await new Promise(resolve=>setImmediate(resolve));return render();
}
function cards(tree){return nodes(tree,n=>n.type==='Pressable'&&n.props.accessibilityLabel?.startsWith('Open session'));}
function deletes(tree){return nodes(tree,n=>n.type==='IconButton'&&n.props.accessibilityLabel?.startsWith('Delete session'));}
async function main(){
 const fixture=['pending','in_progress','complete','new'].map(status=>({status,flags:{activeSelection:true,isLocalCreator:true}}));fixture.push(...[undefined,{}, {activeSelection:true,isLocalCreator:false},{activeSelection:false,isLocalCreator:true},{activeSelection:'true',isLocalCreator:true},{activeSelection:true,isLocalCreator:'true'}].map(flags=>({status:'pending',flags})));
 let rendered=await load(fixture),items=cards(rendered);assert.equal(items.length,fixture.length);assert.deepEqual(calls,['list',...rows.flatMap(()=>['presentation','scores']),...rows.map(()=>'setup')],'same existing four load operations, no upload query');
 for(let i=0;i<items.length;i++){
  const card=items[i],labelled=i<3||i===6;
  assert.equal(card.props.accessibilityLabel,'Open session Session '+i+', SCA CVA, Quality Control, 24 Oct 2026, '+(['Pending','In Progress','Complete','Draft'][i]||'Pending')+(labelled?', Not uploaded':''));
  assert.equal(nodes(card,n=>n.type==='Text'&&n.props.children.includes('Not uploaded')).length,0,'routine status remains accessible, not a visual paragraph');
  assert.equal(nodes(card,n=>n.type==='Badge').length,1);
  assert.equal(nodes(card,n=>n.type==='IconButton').length,0,'delete is never nested in open');
  const row=nodes(rendered,n=>n.type==='View'&&n.props.children?.includes(card))[0];assert(row);assert.equal(deletes(row).length,1,'separate delete belongs to same row');
  assert.equal(card.props.style({pressed:false})[0].minHeight,44);
 }

 const order=items.map(c=>c.props.accessibilityLabel);items[0].props.onPress();assert.equal(opened.length,1);assert.equal(opened[0].uploadStatusLabel,'Not uploaded');let stopped=0;deletes(rendered)[0].props.onPress({stopPropagation(){stopped++;}});assert.equal(stopped,1);assert.equal(opened.length,1,'delete cross does not open card');rendered=render();let dialog=nodes(rendered,n=>n.type==='WarningDialog'&&n.props.title==='Delete Session?')[0];assert.equal(dialog.props.visible,true);dialog.props.onOk();assert.equal(calls.filter(c=>c==='delete').length,0);assert.equal(nodes(render(),n=>n.type==='WarningDialog'&&n.props.title==='Delete Session?')[0].props.visible,false);
 items=cards(render());deletes(render())[1].props.onPress({stopPropagation(){}});dialog=nodes(render(),n=>n.type==='WarningDialog'&&n.props.title==='Delete Session?')[0];await dialog.props.onSecondary();assert.equal(cards(render()).length,fixture.length-1);assert.equal(calls.filter(c=>c==='delete').length,1);
 const search=nodes(render(),n=>n.type==='TextInput')[0];search.props.onChangeText('SESSION 2');assert.equal(cards(render()).length,1);search.props.onChangeText('Not uploaded');assert.equal(cards(render()).length,0,'search fields unchanged, display status not injected into filter');search.props.onChangeText('');assert.deepEqual(cards(render()).map(c=>c.props.accessibilityLabel),order.filter((_,i)=>i!==1),'load ordering unaffected');
 const footer=nodes(render(),n=>n.type==='ScreenFooter')[0];assert.strictEqual(footer.props.onPress,props.onNewSessionPress);footer.props.onPress();assert.equal(created,1);assert.strictEqual(nodes(render(),n=>n.type==='Header')[0].props.onBackPress,props.onBackPress);assert.equal(nodes(render(),n=>n.type==='Header')[0].props.debugTag,undefined);
 rendered=await load([]);assert.equal(cards(rendered).length,0);assert(nodes(rendered,n=>n.type==='Text'&&n.props.children.includes('No sessions')).length);
 const imports=ast=>ast.program.body.filter(n=>n.type==='ImportDeclaration').map(n=>generate(n).code);assert.deepEqual(imports(tree).filter(code=>!code.includes('../../forms/sessionFormRoute')),imports(base),'only existing pure pin resolver import added');
 for(const name of ['closeDeleteDialog','handleConfirmDelete']){const get=ast=>all(ast,n=>n.type==='VariableDeclarator'&&n.id?.name===name)[0];assert.equal(generate(get(tree)).code,generate(get(base)).code,`${name} unchanged`);}
 // Filter differs only by the approved visible form metadata; no private source.
 const filterNode=ast=>all(ast,n=>n.type==='VariableDeclarator'&&n.id?.name==='filteredSessions')[0];
 const normalized=JSON.parse(JSON.stringify(filterNode(tree)));
 for(const array of all(normalized,n=>n.type==='ArrayExpression'))array.elements=array.elements.filter(node=>generate(node).code!=='session.formLabel');
 const priorFilter=JSON.parse(JSON.stringify(filterNode(base)));for(const array of all(priorFilter,n=>n.type==='ArrayExpression'))array.elements=array.elements.filter(node=>generate(node).code!=='session.code');
 assert.equal(generate(normalized).code,generate(priorFilter).code,'search adds only form label and removes generated ordinal');
 const longTitle='A long session title with enough words to wrap on a narrow phone without losing its ending';
 rendered=await load([{status:'pending',form:1,title:longTitle,hidden:true},{status:'complete',form:2},
  {status:'pending',pin:null,rowForm:1},{status:'pending',pin:{...formIdentity(1),form_hash:'invalid'},rowForm:1}]);
 items=cards(rendered);const titleNode=nodes(items[0],n=>n.type==='Text'&&n.props.children.includes(longTitle))[0];assert(titleNode);assert.equal(titleNode.props.numberOfLines,undefined);assert.equal(titleNode.props.style.fontSize,18);
 assert(nodes(items[0],n=>n.type==='Text'&&n.props.children.includes('SCA CVA · Quality Control')).length);assert(nodes(items[1],n=>n.type==='Text'&&n.props.children.includes('SCA Legacy · Quality Control')).length);
 for(const item of items.slice(2))assert.equal(nodes(item,n=>n.type==='Text'&&String(n.props.children).includes('SCA')).length,0,'invalid loaded pin never borrows list row form');
 assert.equal(nodes(items[0],n=>n.type==='Text'&&n.props.children.includes('Session 1')).length,0,'hidden identity does not create ordinal text');assert(!items[0].props.accessibilityLabel.includes('Session 1'));assert(!deletes(rendered)[0].props.accessibilityLabel.includes('Session 1'));
 const ordinalSearch=nodes(rendered,n=>n.type==='TextInput')[0];ordinalSearch.props.onChangeText('Session 1');assert.equal(cards(render()).length,1,'only actual second title Session 1 matches; no generated first-row alias');ordinalSearch.props.onChangeText('');
 const formSearch=nodes(rendered,n=>n.type==='TextInput')[0];formSearch.props.onChangeText('sca legacy');assert.equal(cards(render()).length,1);formSearch.props.onChangeText('sca cva');assert.equal(cards(render()).length,1);formSearch.props.onChangeText('');
 items=cards(render());items[0].props.onPress();assert.equal(opened[0].title,longTitle);
 items[1].props.onPress();assert.equal(opened[1].title,'Session 1');assert.equal(nodes(items[1],n=>n.type==='Text'&&n.props.children.includes('Session 1')).length,1);
 deletes(render())[1].props.onPress();const namedDialog=nodes(render(),n=>n.type==='WarningDialog'&&n.props.title==='Delete Session?')[0];assert(namedDialog.props.message.startsWith('Delete \"Session 1\"?'));assert(!namedDialog.props.message.includes('(Session'));namedDialog.props.onOk();
 // A meaningful future modeled label is preserved; no new upload state is read.
 hooks[0]=[{...opened[0],uploadStatusLabel:'Upload needs attention'}];rendered=render();assert(nodes(cards(rendered)[0],n=>n.type==='Text'&&n.props.children.includes('Upload needs attention')).length);assert(cards(rendered)[0].props.accessibilityLabel.includes('Upload needs attention'));
 rendered=await load([{status:'pending',title:'',hidden:true}]);assert(cards(rendered)[0].props.accessibilityLabel.startsWith('Open session fallback,'),'existing public display fallback remains');assert(nodes(cards(rendered)[0],n=>n.type==='Text'&&n.props.children.includes('fallback')).length);
 assert(!source.includes('item.code')&&!source.includes('session.code')&&!source.includes('deleteCandidate.code')&&!source.includes('code: visibleIdentity.identityHidden'),'all generated code references removed');
 const badgeArgs=ast=>generate(all(ast,n=>n.type==='CallExpression'&&n.callee?.name==='getSessionStatusBadgeLabel')[0]).code;assert.equal(badgeArgs(tree),badgeArgs(base),'existing badge logic/arguments unchanged');
 const methods=['listSessions','getLocalTastingPresentation','getSessionSampleFinalStatus','getSessionSetupAccess'];for(const name of methods){const get=ast=>all(ast,n=>n.type==='CallExpression'&&n.callee?.name===name).map(n=>generate(n).code);assert.deepEqual(get(tree),get(base));}
 assert(!/Upload queued|Uploaded|cloud-clock|cloud-check|experimentalUploadSnapshot/.test(source));assert(!fs.existsSync(path.join(root,'src/data/experimentalUploadSnapshot.js')),'R1-120 remains parked');
 console.log('PASS R1-121 actual loader/cards: scoped3states/absent roles, token Text/accessibility, Quiet rows, valid pinned metadata/search, wrapped names, sibling controls, truthful accessible upload labels, unchanged queries/order/open/delete/cancel/footer/empty/badge and no upload/R120 integration.');
}
main().catch(error=>{console.error(error);console.error('FAIL R1-121 card checks');process.exitCode=1;});
