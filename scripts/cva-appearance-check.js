// Actual canonical screen callbacks plus actual compact-input/info/shared leaves.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const {transformSync}=require('@babel/core'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),tools=require('../src/features/cupping/data/cvaResponse');
const {canonicalCvaDefectSummary}=require('../src/features/cupping/components/canonicalCvaDefectSummary');
const harnessFile=path.join(__dirname,'cva-response-ui-save-check.js');
let harnessSource=fs.readFileSync(harnessFile,'utf8').split('\nasync function main()')[0];
harnessSource=harnessSource.replace('mod._compile(code, filename);',"mod._compile(code+'\\nexports.CaptureNotes=CaptureNotes;', filename);");
harnessSource+=`\nmodule.exports={render,tick,nodes,find,initial,react,mocks,captureNotes:mod.exports.CaptureNotes,
 reset(){hooks.length=0;cursor=0;effects=[];calls=[];scrolls=[];readFailure=false;Object.assign(initial,{response:null,complete:false,result:null,sessionComplete:false,n:5,revision:0,identity:{visible:false},access:{canWrite:true},tasting:{contextToken:'context'}});props={sessionId:'session',sampleId:'A',tagType:'ntag_cup',startInFinalMode:true,onScanPress(){}};},
 state:()=>hooks, setProps(value){props={...props,...value};},calls:()=>calls,scrolls:()=>scrolls,ack:value=>pendingWrite.resolve(value),
 component(fn,props){cursor=0;effects=[];return fn(props);},clearHooks(){hooks.length=0;cursor=0;effects=[];}};`;
const hmod=new Module(harnessFile,module);hmod.filename=harnessFile;hmod.paths=Module._nodeModulePaths(__dirname);hmod._compile(harnessSource,harnessFile);const h=hmod.exports;
function compile(relative,source){const filename=path.join(root,relative),m=new Module(filename,module);m.filename=filename;m.paths=Module._nodeModulePaths(path.dirname(filename));const native=m.require.bind(m);
 const themeLoad=require('./helpers/load-project-module')(root);
 m.require=request=>request.endsWith('TypographyAuditText')?{TypographyAuditText:'Text'}:request==='react-native'?{...h.mocks['react-native'],TextInput:'TextInput',InputAccessoryView:'InputAccessoryView',Keyboard:{dismiss(){}}}:request.endsWith('/colors')?themeLoad('src/theme/colors.js'):request.endsWith('/spacing')?themeLoad('src/theme/spacing.js'):request.endsWith('/typography')?themeLoad('src/theme/typography.js'):request.endsWith('/iconography')?themeLoad('src/theme/iconography.js'):Object.prototype.hasOwnProperty.call(h.mocks,request)?h.mocks[request]:request.endsWith('/AssessmentCupSelector')?{AssessmentCupSelector:'AssessmentCupSelector'}:request.endsWith('/IconButton')?{IconButton:'IconButton',CloseButton:'CloseButton'}:request.endsWith('/AppIcon')?{AppIcon:'AppIcon'}:native(request);
 m._compile(transformSync(source||fs.readFileSync(filename,'utf8'),{filename,babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx','@babel/plugin-transform-modules-commonjs']}).code,filename);return m.exports;}
const snapshot=tree=>JSON.stringify(tree),text=(tree,value)=>h.nodes(tree,n=>n.type==='Text'&&n.props.children.includes(value));
async function loaded(){h.render();await h.tick();return h.render();}
async function main(){
 h.reset();const full={...tools.createCvaDraft(3),ratings:Object.fromEntries(Object.values(tools.RATINGS).map(key=>[key,7])),affective_notes:{fragrance_aroma:'Pineapple',acidity:'HIDDEN CATEGORY EXACT'},general_affective_notes:'General original',defect_description:'Retained note'};
 h.initial.n=3;h.initial.response=full;h.initial.complete=true;h.initial.result=tools.inspectCvaResponse(full,h.initial.trusted,3).result;
 h.initial.identity={visible:false,name:'PRIVATE COFFEE',process:'PRIVATE PROCESS'};h.setProps({coffeeNameOrigin:'ROUTE PRIVATE',process:'ROUTE PROCESS'});
 let tree=await loaded();assert(!snapshot(tree).includes('PRIVATE'));assert(!snapshot(tree).includes('Category notes'));assert(!snapshot(tree).includes('HIDDEN CATEGORY'));
 assert.equal(h.nodes(tree,n=>n.type==='AssessmentResultSection').length,0);assert(text(tree,'Total score · adapted').length);
 assert.deepEqual(h.find(tree,n=>n.type==='ScoreInformation').props.paragraphs,[h.initial.result.label]);
 assert.equal(h.nodes(tree,n=>n.type==='DefectsSection').length,0);assert(h.find(tree,n=>n.props?.accessibilityLabel?.startsWith('Defects,')).props.accessibilityState.expanded===false);
 const before=snapshot(full);h.find(tree,n=>n.props?.accessibilityLabel?.startsWith('Defects,')).props.onPress();tree=h.render();assert.equal(snapshot(full),before);
 const defect=h.find(tree,n=>n.type==='DefectsSection');assert.equal(defect.props.beanAssessment.value,'0.00');assert(defect.props.inlineHeadings.bean&&defect.props.inlineHeadings.roast);
 assert(h.nodes(tree,n=>n.type?.name==='CaptureNotes'&&n.props.label==='Defect notes').length);
 // Edits/Save preserve omitted category fields, never saving a mock result.
 h.find(tree,n=>n.props?.accessibilityLabel==='Fragrance 8 of 9').props.onPress();tree=h.render();const saving=h.find(tree,n=>n.type==='FooterButton').props.onPress();assert.equal(h.calls()[0].response.affective_notes.acidity,'HIDDEN CATEGORY EXACT');
 const committed=h.calls()[0].response;h.ack({saved:true,response:committed,revision:1,complete:true,result:tools.inspectCvaResponse(committed,h.initial.trusted,3).result,errors:[]});await saving;
 // Trusted visibility only, including reveal; opt-in cannot change other forms.
 for(const visible of [true,false]){h.initial.identity={visible,name:'Trusted coffee',process:'Washed'};h.setProps({scanRevision:visible?1:2});tree=await loaded();const identities=h.nodes(tree,n=>n.type==='AssessmentSampleIdentity');assert.equal(identities.length,visible?1:0);if(visible){assert.equal(identities[0].props.name,'Trusted coffee');assert.equal(identities[0].props.appearance,'panel');}}
 // Missing defects open first, then scroll only after measured expanded layout.
 h.reset();h.initial.response={...full,defective_cups:null,defect_type_masks:null};tree=await loaded();h.find(tree,n=>n.props?.children?.some?.(n=>n?.props?.children?.includes?.('Review first unfinished field'))&&n.type==='Pressable').props.onPress();tree=h.render();assert(h.nodes(tree,n=>n.type==='DefectsSection').length);assert.equal(h.scrolls().length,0,'no speculative scroll before expanded layout');h.find(tree,n=>n.props?.testID==='cva-defects').props.onLayout({nativeEvent:{layout:{y:820}}});assert.deepEqual(h.scrolls().at(-1),{y:820,animated:true});
 // A-expanded -> B-pending -> A cannot revive disclosure or pending validation.
 h.setProps({sampleId:'B'});h.render();h.setProps({sampleId:'A'});h.render();await h.tick();tree=h.render();assert.equal(h.nodes(tree,n=>n.type==='DefectsSection').length,0);const count=h.scrolls().length;h.find(tree,n=>n.props?.testID==='cva-defects').props.onLayout({nativeEvent:{layout:{y:900}}});assert.equal(h.scrolls().length,count);
 // Summary uses scored union once; Other/roast are observations, notes retained.
 for(const [r,unassessed,expected] of [[{...full,defect_type_masks:null,defective_cups:null},true,'Not assessed'],[full,false,'No scored defects'],[{...full,other_bean_cups:[1]},false,'Other · 1 cup · observation only'],[{...full,roast_defect_type_masks:{baked:[1],overdeveloped:[1]}},false,'Roast · 1 cup · observation only']]){const bytes=snapshot(r),summary=canonicalCvaDefectSummary(r,3,tools.sourceUnion(r.defect_type_masks),unassessed);assert(summary.text.includes(expected));assert(summary.notes);assert.equal(snapshot(r),bytes);}
 const multi={...full,defect_type_masks:{moldy:[1],potato:[1]}};assert(canonicalCvaDefectSummary(multi,3,tools.sourceUnion(multi.defect_type_masks),false).text.includes('Bean · 1 cup'));
 // Real compact notes: primitive captured before deferred native events; grow,
 // shrink, source reset and stale callback fencing. No font multiplication.
 h.clearHooks();const useState=h.react.useState;let nativeQueue=[];h.react.useState=initial=>{const [value,set]=useState(initial);return[value,next=>typeof next==='function'?nativeQueue.push(()=>set(next)):set(next)];};const drain=()=>{const queued=nativeQueue;nativeQueue=[];queued.forEach(fn=>fn());};let noteProps={label:'General tasting notes',value:'Short',context:'A'};let note=h.component(h.captureNotes,noteProps);let input=h.find(note,n=>n.type==='NotesInput');assert.equal(input.props.style.height,64);const old=input.props.onContentSizeChange;
 let released=false;input.props.onContentSizeChange({get nativeEvent(){assert(!released);return{contentSize:{height:180.4}};}});released=true;drain();note=h.component(h.captureNotes,noteProps);assert.equal(h.find(note,n=>n.type==='NotesInput').props.style.height,183);
 const measured=h.state()[0];h.find(note,n=>n.type==='NotesInput').props.onContentSizeChange({nativeEvent:{contentSize:{height:180.4}}});drain();assert.strictEqual(h.state()[0],measured,'duplicate measured height causes no state loop');
 noteProps={...noteProps,value:'',context:'B'};note=h.component(h.captureNotes,noteProps);old({nativeEvent:{contentSize:{height:999}}});drain();note=h.component(h.captureNotes,noteProps);assert.equal(h.find(note,n=>n.type==='NotesInput').props.style.height,64);
 h.react.useState=useState;
 // Real shared defaults remain equal to baseline including accessory/focus.
 for(const [file,exported,props] of [['src/components/ui/NotesInput.js','NotesInput',{value:'Text',onFocus(){},onBlur(){}}],['src/components/ui/IconButton.js','IconButton',{name:'info-circle'}],['src/features/cupping/components/AssessmentSampleIdentity.js','AssessmentSampleIdentity',{name:'Coffee',process:'Washed',scale:.7}],['src/features/cupping/components/DefectsSection.js','DefectsSection',{variant:'designC',inline:true,cupTotal:3,defectCupSlots:{},defectiveCupSlots:[]}]]){
  const current=compile(file),baseline=compile(file,execFileSync('git',['show','b3337a1:'+file],{cwd:root,encoding:'utf8'}));h.clearHooks();const a=h.component(current[exported],props);h.clearHooks();const b=h.component(baseline[exported],props);assert.equal(snapshot(a),snapshot(b),`${exported} default unchanged`);
 }
 const icon=compile('src/components/ui/IconButton.js');h.clearHooks();const expanded=h.component(icon.IconButton,{name:'info-circle',accessibilityState:{expanded:true}});assert.deepEqual(expanded.props.accessibilityState,{expanded:true});
 const notes=compile('src/components/ui/NotesInput.js');h.clearHooks();const callback=()=>{};const forwarded=h.component(notes.NotesInput,{value:'',onContentSizeChange:callback});assert.strictEqual(h.find(forwarded,n=>n.type==='TextInput').props.onContentSizeChange,callback);
 const headings=compile('src/features/cupping/components/CanonicalCvaAppearance.js');h.clearHooks();let heading=h.component(headings.CvaInstructionHeading,{title:'Uniformity',instruction:'Instruction',context:'A'});h.find(heading,n=>n.type==='IconButton').props.onPress();heading=h.component(headings.CvaInstructionHeading,{title:'Uniformity',instruction:'Instruction',context:'A'});assert(text(heading,'Instruction').length);assert.deepEqual(h.find(heading,n=>n.type==='IconButton').props.accessibilityState,{expanded:true});h.component(headings.CvaInstructionHeading,{title:'Uniformity',instruction:'Private A',context:'B'});heading=h.component(headings.CvaInstructionHeading,{title:'Uniformity',instruction:'Private A',context:'A'});assert(!text(heading,'Private A').length);
 console.log('PASS actual canonical appearance: disclosure/nonmutation/ABA/measured focus, truthful union/Other/roast/notes summary, hidden-field Save preservation, guarded identity/footer provenance, compact native-note sizing and shared default neutrality. Software only.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
