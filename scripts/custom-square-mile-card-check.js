// Execute the real card render/effects with native leaves mocked. No screenshots
// or physical layout acceptance are inferred from this source/presentation check.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const {transformSync}=require('@babel/core'),load=require('./helpers/load-project-module');
const root=path.resolve(__dirname,'..'),file=path.join(root,'src/features/forms/square-mile/CustomSquareMileSampleCard.js');
const pin=require('../src/features/forms/sessionFormRoute').formIdentity(3),sample={id:'sample',sampleCode:'A1',coffeeNameOrigin:'Coffee',process:'1',cuppingMode:'open'};
function harness(){let slots=[],index=0,effects=[],cleanups=[];const react={createElement:(type,props,...children)=>({type,props:props||{},children}),useState(initial){const key=index++;if(!(key in slots))slots[key]=typeof initial==='function'?initial():initial;return[slots[key],value=>{slots[key]=typeof value==='function'?value(slots[key]):value;}];},useEffect(callback,deps){const key=index++,old=slots[key];if(!old||deps.some((value,i)=>value!==old[i])){slots[key]=deps;effects.push(()=>{cleanups[key]?.();cleanups[key]=callback();});}}};
 const moduleCard=new Module(file,module);moduleCard.filename=file;moduleCard.paths=Module._nodeModulePaths(path.dirname(file));moduleCard.require=request=>request==='react'?{__esModule:true,default:react,...react}:request==='react-native'?{Pressable:'Pressable',ScrollView:'ScrollView',View:'View',StyleSheet:{create:value=>value}}:request.endsWith('TypographyAuditText')?{TypographyAuditText:'Text'}:request.endsWith('AppIcon')?{AppIcon:'AppIcon'}:request.endsWith('IconButton')?{IconButton:'IconButton'}:request.endsWith('KeywordPillRow')?{KeywordPillRow:'KeywordPillRow'}:load(root)(path.relative(root,path.resolve(path.dirname(file),request+'.js')));
 moduleCard._compile(transformSync(fs.readFileSync(file,'utf8'),{babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx','@babel/plugin-transform-modules-commonjs']}).code,file);
 return{render(props){index=0;return moduleCard.exports.CustomSquareMileSampleCard(props);},async effects(){const pending=effects;effects=[];pending.forEach(effect=>effect());await new Promise(resolve=>setImmediate(resolve));}};
}
const find=(node,predicate)=>!node||typeof node!=='object'?null:predicate(node)?node:Object.values(node).flatMap(value=>Array.isArray(value)?value:[value]).map(child=>find(child,predicate)).find(Boolean);
async function main(){
 let reads=0;const reader=async()=>{reads++;return{response:{indicators:{sweetness:0,acidity:1,mouthfeel:-1,aftertaste:0,structure:0,cooling:0},overall:8,general_comments:''},complete:true,result:{display_score:'8'},descriptors:[{keyword:'historic',label:'Recorded pill',colour:'#ffffff',sourceField:'general_comments'}]};};
 for(const inactive of [false,true]){const h=harness(),props={sample:{...sample,tastingActive:inactive?false:undefined},index:0,formPin:{...pin},sessionId:null,inactive,defaultExpanded:true,readSavedAssessment:reader};const tree=h.render(props);await h.effects();assert.equal(reads,0,'preparation and inactive cards do not call active-only getter');const text=JSON.stringify(tree);if(!inactive){assert(text.includes('General comments'));assert(text.includes('No notes saved yet.'));}else assert(text.includes('Scan cup to include in your tasting'));}
 const h=harness(),props={sample:{...sample,tastingActive:true},index:0,formPin:{...pin},sessionId:'customopen0001',status:{customSquareMile:true},refreshKey:1,defaultExpanded:true,readSavedAssessment:reader};h.render(props);await h.effects();let tree=h.render(props),text=JSON.stringify(tree);assert.equal(reads,1);assert(text.includes('No notes saved yet.'));assert(text.includes('Total score'));assert(!text.includes('8.00'));assert(!text.includes('Defect'));assert(!text.includes('Fragrance'));
 const pills=find(tree,node=>node.type==='KeywordPillRow');assert.equal(pills.props.pills[0].label,'Recorded pill','use committed recorded descriptors, not re-extraction');
 const changed={...props,sample:{...props.sample,id:'other',sampleCode:'A2'}};tree=h.render(changed);assert(!JSON.stringify(tree).includes('Recorded pill'),'old sample source withheld during new load');
 // Native leaves are modeled: validate logical space for unscaled caption
 // typography and a shared single-line caption row, not glyph raster metrics.
 const collect=(node,predicate)=>!node||typeof node!=='object'?[]:[...(predicate(node)?[node]:[]),...Object.values(node).flatMap(value=>Array.isArray(value)?value:[value]).flatMap(child=>collect(child,predicate))];
 for(const scale of [0.58,1,1.05])for(const fontScale of [1,2]){
  const layout=h.render({...props,scale,fontScale}),columns=collect(layout,node=>node.props?.accessible===true);
  assert.equal(columns.length,7,'all six indicators and Total remain');
  const total=columns.find(node=>node.props.accessibilityLabel.startsWith('Total score:'));
  assert(total.props.style.width>=64*fontScale,'TOTAL reserves unscaled logical caption width even on narrow phones');
  for(const column of columns){const caption=column.children[0],box=column.children[1];assert.equal(caption.props.numberOfLines,1);assert.equal(caption.props.style.fontSize,12,'caption token remains unscaled');assert.equal(box.props.style.at(-1).height,64*scale*fontScale,'all boxes retain same height');if(column!==total)assert.equal(column.props.style.width,44*scale*fontScale,'indicator widths unchanged');}
  assert(find(layout,node=>node.type==='ScrollView'&&node.props.horizontal===true),'enlarged text keeps horizontal scrolling');
 }
 console.log('PASS actual custom card presentation: six indicators/manual integer total, only General comments visible when empty, recorded pills, inactive/preparation no private read and sample-change stale data withheld. Native leaves mocked.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
