// Activation-preparation only: actual serializers/classifier with a fake native
// transport. This branch is not independently releasable or a hardware test.
const assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),load=require('./helpers/load-project-module');
const code=require('../src/data/sampleCodeProfile'),contract=require('../src/features/forms/contract');
const constants=load(root,{'expo-crypto':{}})('src/features/cupping/constants/sessionDetails.js');
const Ndef=require('react-native-nfc-manager/ndef-lib');
let tag={id:'SYNTHETIC-TAG',ndefMessage:[]},writes=[],before=0;
const manager={isSupported:async()=>true,start:async()=>{},requestTechnology:async()=>{},getTag:async()=>tag,cancelTechnologyRequest:async()=>{},ndefHandler:{getNdefStatus:async()=>({capacity:4096,status:2}),writeNdefMessage:async bytes=>writes.push([...bytes])}};
const nfc=load(root,{'react-native-nfc-manager':{__esModule:true,default:manager,Ndef,NfcTech:{Ndef:'Ndef'}},'react-native':{Platform:{OS:'android'}}})('src/services/nfcServiceMinimal.js');
const classifier=load(root)('src/services/nfcTagClassifier.js');
const settings={r:40,a:96,w:240,c:70,x:3600,l:50,k:3};
const metadata=(f=3,m='b')=>({n:'Synthetic café 🍒',p:1,y:3,i:1,z:'00',m,f,e:'Synthetic session',t:4,d:261204,u:'customcodec001'});
const record=raw=>Ndef.record(Ndef.TNF_WELL_KNOWN,Ndef.RTD_TEXT,[],[2,101,110,...code.encodeUtf8(raw)]);
function classify(records){const nativeRecords=records.map(value=>({...value,type:[84]}));return classifier.classifyNfcTagReadResult({recordCount:records.length,tag:{id:'SYNTHETIC-TAG',ndefMessage:nativeRecords},parsed:nfc.parseNdefMessageMinimal(nativeRecords)});}
async function main(){
 assert.deepEqual(constants.CUPPING_FORM_OPTIONS.map(x=>x.key),[1,2,3]);assert.equal(constants.getCuppingFormLabel(3),'Custom - Square Mile');
 for(const value of [3,'3','Custom - Square Mile']){assert.equal(constants.normalizeCuppingFormKey(value),3);assert.equal(constants.compactCuppingFormValue(value),3);}
 for(const value of [4,'4','Square Mile','Custom Square Mile','custom_square_mile_cupapp']){assert.equal(constants.normalizeCuppingFormKey(value),null);assert.throws(()=>constants.compactCuppingFormValue(value));}
 // Full integration activates the exact custom identity once.
 assert.deepEqual(contract.REGISTRY.map(x=>x.f),[1,2,3]);assert.equal(contract.resolveForm(contract.PROFILE,3).ok,true);
 for(const f of [1,2,3])for(const m of ['b','o']){const data=metadata(f,m);if(f===2&&m==='b'){assert.throws(()=>code.validateMetadata(data));continue;}assert.deepEqual(code.parseMetadata(JSON.stringify(data)),data);assert(code.metadataMatches(data,data));const four=nfc.buildNdefRecordsMinimal({text1:{s:1},text2:{},text3:settings,text4:data});assert.deepEqual(JSON.parse(code.decodeTextPayload(four[3].payload)),data,'f1/f2/f3 unchanged exact compact fields');}
 const compact=constants.buildCompactSessionMetadata({coffeeNameOrigin:'Synthetic café 🍒',process:1,cupNumber:3,samplesInSession:1,sampleCode:'00',cuppingMode:'blind',cuppingForm:'Custom - Square Mile',sessionName:'Synthetic session',sessionType:4,sessionDate:'4 Dec 2026',sessionUUID:'customcodec001'});
 assert.deepEqual(code.validateMetadata(compact),metadata());assert(constants.doesMetadataMatchExpected(compact,metadata()));
 assert.equal(constants.doesMetadataMatchExpected({...metadata(),z:1},{...metadata(),z:1}),false,'no historical ordinal f3 profile/alias');
 for(const patch of [{f:1},{m:'o'},{z:'01'},{u:'othercodec0001'},{n:'Other'}]){assert.equal(code.metadataMatches({...metadata(),...patch},metadata()),false);assert.equal(constants.doesMetadataMatchExpected({...metadata(),...patch},metadata()),false);}
 const invalid=[{f:4},{f:'3'},{f:'Custom - Square Mile'},{m:'blind'},{m:'x'},{z:1},{z:'a1'},{u:'too-short'},{coffeeName:'alias'},{cuppingForm:3},{d:261332},{f:2,m:'b'}];
 for(const patch of invalid){const data={...metadata(),...patch};assert.throws(()=>code.validateMetadata(data));assert.equal(constants.doesMetadataMatchExpected(data,metadata()),false);assert.throws(()=>classify([record(JSON.stringify(data))]));}
 for(const raw of [JSON.stringify(metadata()).replace('"f":3','"f":3,"f":3'),'{"f":3}',JSON.stringify({...metadata(),n:{nested:'bad'}})])assert.throws(()=>code.parseMetadata(raw));
 for(const kind of ['ntag','smart'])for(const mode of ['b','o']){
  const data=metadata(3,mode),records=kind==='ntag'?{text4:data}:{text1:{s:1},text2:{},text3:settings,text4:data};writes=[];before=0;
  await nfc.readAndWriteNdefMinimal(async()=>({metadataOnly:kind==='ntag',records,beforeWrite:async()=>{before++;}}));
  assert.equal(writes.length,1);assert.equal(before,1);const decoded=Ndef.decodeMessage(writes[0]);assert.equal(decoded.length,kind==='ntag'?1:4);
  assert.deepEqual(decoded.at(-1).payload.slice(3),code.wireProof(data).wireMetadataBytes,'actual emitted UTF8 bytes equal frozen proof');
  const observed=classify(decoded);assert.deepEqual(observed.metadataPayload,data);assert.equal(observed.type,kind==='ntag'?'ntag_cup':'smart_cup');assert(constants.doesMetadataMatchExpected(observed.metadataPayload,data));
  if(kind==='smart'){assert.deepEqual(JSON.parse(Ndef.text.decodePayload(decoded[1].payload)),{});assert.deepEqual(JSON.parse(Ndef.text.decodePayload(decoded[2].payload)),settings);}
 }
 writes=[];await assert.rejects(nfc.readAndWriteNdefMinimal(async()=>({metadataOnly:true,records:{text4:{...metadata(),f:4}},beforeWrite:async()=>{}})));assert.equal(writes.length,0,'unknown form rejected before native dispatch');
 writes=[];await assert.rejects(nfc.readAndWriteNdefMinimal(async()=>({metadataOnly:true,records:{text4:metadata()},beforeWrite:async()=>{throw Error('stale')}})),/stale/);assert.equal(writes.length,0);
 console.log('PASS inactive custom codec preparation: exact f3/options/normalisation, canonical code-only matching, f1/f3 Open+Blind/f2 Open-only, unknown/alias/duplicate/mismatch denial, actual NTAG1+Smart4 UTF8 serializer/parser/classifier and guarded fake dispatch, single exact active custom identity. Software only; no runtime activation.');
}
const log=console.log;console.log=()=>{};main().then(()=>{console.log=log;log('PASS Custom - Square Mile codec checks (software only; full isolated candidate).');}).catch(error=>{console.log=log;console.error(error);process.exitCode=1});
