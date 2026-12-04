// Actual private-cache implementation; no production test hooks or public API.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const file=path.resolve(__dirname,'../src/features/forms/contract/index.js'),source=fs.readFileSync(file,'utf8');
const canonical=require('../src/features/forms/contract/canonical');
function isolated({corrupt=null,failHash=false,failCanonical=false}={}) {
 const counts={canonical:0,sha:0},json=new Map(),m=new Module(file,module);m.filename=file;
 m.require=request=>{if(request==='./canonical')return {
  canonicalize(value){counts.canonical++;if(failCanonical){failCanonical=false;throw Error('synthetic canonical failure');}return canonical.canonicalize(value);},
  sha256(value){counts.sha++;if(failHash){failHash=false;throw Error('synthetic digest failure');}return canonical.sha256(value);},
 };assert(request.endsWith('.json'));if(!json.has(request)){const value=JSON.parse(fs.readFileSync(path.resolve(path.dirname(file),request),'utf8'));if(request===corrupt)value.syntheticTamper=true;json.set(request,value);}return json.get(request);};
 m._compile(source,file);return {api:m.exports,counts,json};
}
const state=isolated(),{api,counts}=state;
assert.deepEqual(Object.keys(api).sort(),['PROFILE','REGISTRY','resolveForm','resolvePinnedForm','scoreResponse','validateResponse'].sort(),'private digest reuse adds no public cache interface');
const pins={};for(const f of [1,2,3]){const first=api.resolveForm(api.PROFILE,f);assert(first.ok);pins[f]={...first.identity};const before={...counts};for(let i=0;i<20;i++){assert(api.resolveForm(api.PROFILE,f).ok);assert(api.resolvePinnedForm(api.PROFILE,f,pins[f]).ok);}assert.deepEqual(counts,before,'repeated active resolution does no new canonicalization/hash');}
assert.deepEqual(counts,{canonical:3,sha:3},'only the three active immutable manifests were hashed');
// Caller-provided registries remain mutable inputs checked anew after warming.
for(const f of [1,2,3])for(const [key,value]of [['profile','other'],['f',0],['form_key','wrong'],['form_version','wrong'],['form_hash','0'.repeat(64)]]){
 const registry=api.REGISTRY.map(row=>({...row})),entry=registry.find(row=>row.f===f);assert(api.resolveForm(api.PROFILE,f,registry).ok);entry[key]=value;
 assert.equal(api.resolveForm(api.PROFILE,f,registry).ok,false,`postwarm mutated ${key} rejected`);assert.equal(api.resolvePinnedForm(api.PROFILE,f,pins[f],registry).ok,false);
}
for(const f of [1,2,3]){const registry=api.REGISTRY.map(row=>({...row}));assert(api.resolveForm(api.PROFILE,f,registry).ok);registry.push({...registry.find(row=>row.f===f)});assert.equal(api.resolveForm(api.PROFILE,f,registry).ok,false);registry.pop();assert(api.resolveForm(api.PROFILE,f,registry).ok);registry.splice(registry.findIndex(row=>row.f===f),1);assert.equal(api.resolveForm(api.PROFILE,f,registry).ok,false);
 for(const changed of [{...pins[f],form_hash:'bad'},{...pins[f],form_version:'bad'},{...pins[f],extra:true},null])assert.equal(api.resolvePinnedForm(api.PROFILE,f,changed).ok,false);
 const result=api.resolveForm(api.PROFILE,f);result.identity.form_hash='caller mutation';assert.deepEqual(api.resolveForm(api.PROFILE,f).identity,pins[f]);assert.notStrictEqual(api.resolveForm(api.PROFILE,f).identity,api.resolveForm(api.PROFILE,f).identity);
}
assert.equal(api.resolveForm('wrong',1).ok,false);for(const f of [0,4,'1',1.5])assert.equal(api.resolveForm(api.PROFILE,f).ok,false);
// Cold bad registry hash must fail, without poisoning a later valid lookup.
{const x=isolated(),registry=x.api.REGISTRY.map(row=>({...row}));registry[0].form_hash='bad';assert.equal(x.api.resolveForm(x.api.PROFILE,1,registry).ok,false);assert.equal(x.counts.sha,1);registry[0].form_hash=pins[1].form_hash;assert(x.api.resolveForm(x.api.PROFILE,1,registry).ok);assert.equal(x.counts.sha,1);}
// Only successful digest computation enters cache; a thrown computation retries.
for(const flag of ['failHash','failCanonical']){const x=isolated({[flag]:true});assert.throws(()=>x.api.resolveForm(x.api.PROFILE,1),/synthetic/);assert(x.api.resolveForm(x.api.PROFILE,1).ok);const before={...x.counts};assert(x.api.resolveForm(x.api.PROFILE,1).ok);assert.deepEqual(x.counts,before);}
const historical=['cva-v1.json','cva-v1.1.json','cva-v2.json'];
for(const name of historical){const manifest=require('../src/features/forms/contract/manifests/'+name),pin={form_key:manifest.form_key,form_version:manifest.form_version,form_hash:canonical.sha256(canonical.canonicalize(manifest))};const before=counts.sha;assert(api.resolvePinnedForm(api.PROFILE,1,pin).ok);assert.equal(counts.sha,before+1);const stable={...counts};assert(api.resolvePinnedForm(api.PROFILE,1,pin).ok);assert.deepEqual(counts,stable);assert.equal(api.resolvePinnedForm(api.PROFILE,1,{...pin,extra:true}).ok,false);}
assert.deepEqual(counts,{canonical:6,sha:6},'all and only six module-owned immutable manifest digests reused');
function frozenDeep(value){if(value&&typeof value==='object'){assert(Object.isFrozen(value));Object.values(value).forEach(frozenDeep);}}
for(const manifest of state.json.values())frozenDeep(manifest);
// Corrupt bundled content is rejected even after caching its actual bad digest.
for(const name of ['cva.json','legacy.json','custom-square-mile.json',...historical]){const x=isolated({corrupt:'./manifests/'+name});let result;if(name==='cva.json'||name==='legacy.json'||name==='custom-square-mile.json'){const f=name==='cva.json'?1:name==='legacy.json'?2:3;result=()=>x.api.resolveForm(x.api.PROFILE,f);}else{const original=require('../src/features/forms/contract/manifests/'+name),pin={form_key:original.form_key,form_version:original.form_version,form_hash:canonical.sha256(canonical.canonicalize(original))};result=()=>x.api.resolvePinnedForm(x.api.PROFILE,1,pin);}assert.equal(result().ok,false);assert.equal(result().ok,false);}
for(const form_version of ['1.0.0','2.0.0','3.0.0'])assert.equal(api.resolvePinnedForm(api.PROFILE,2,{...pins[2],form_version}).ok,false,'no historical Legacy support added');
console.log('PASS immutable bundled manifest digest reuse: six hashes only; live postwarm registry/profile/form/key/version/hash/cardinality/identity checks, returned identity isolation, cold corrupt/hash-failure retry and unchanged historical support/private API.');
