import React, {useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {TypographyAuditText as Text} from '../../../components/ui/TypographyAuditText';
import {AppIcon} from '../../../components/ui/AppIcon';
import {IconButton} from '../../../components/ui/IconButton';
import {KeywordPillRow} from '../../cupping/components/KeywordPillRow';
import {getProcessLabel} from '../../cupping/constants/sessionDetails';
import {colors} from '../../../theme/colors';
import {spacing} from '../../../theme/spacing';
import {typography} from '../../../theme/typography';
import {notePinKey, supportedNotes} from '../../cupping/components/sampleNotePresentation';

const INDICATORS=[['sweetness','SW','Sweetness'],['acidity','AC','Acidity'],['mouthfeel','MF','Mouthfeel'],['aftertaste','AT','Aftertaste'],['structure','ST','Structure'],['cooling','CO','Cooling']];
export function CustomSquareMileSampleCard({sample,index,status,scale=1,fontScale=1,sessionId=null,refreshKey=null,
  readSavedAssessment,onPress,onRemove,canRemove=false,showRemove=false,inactive=false,formPin=null,defaultExpanded=false}) {
  const [expanded,setExpanded]=useState(defaultExpanded),[snapshot,setSnapshot]=useState(null),[retry,setRetry]=useState(0);
  const pinKey=notePinKey(formPin),sampleId=sample.id;
  const canRead=Boolean(!inactive&&sample.tastingActive===true&&sessionId&&sampleId&&readSavedAssessment);
  useEffect(()=>{
    if(!canRead)return undefined;
    let cancelled=false;const context={sessionId,sampleId,pinKey,status,refreshKey,retry,reader:readSavedAssessment};
    Promise.resolve().then(()=>cancelled?null:readSavedAssessment(sessionId,sampleId)).then(saved=>{if(!cancelled)setSnapshot({...context,saved});})
      .catch(()=>{if(!cancelled)setSnapshot({...context,failed:true});});
    return()=>{cancelled=true;};
  },[canRead,sessionId,sampleId,pinKey,status,refreshKey,retry,readSavedAssessment]);
  const current=canRead&&snapshot?.sessionId===sessionId&&snapshot?.sampleId===sampleId&&snapshot?.pinKey===pinKey&&snapshot?.status===status&&snapshot?.refreshKey===refreshKey&&snapshot?.retry===retry&&snapshot?.reader===readSavedAssessment?snapshot:null;
  const saved=current?.saved,loading=canRead&&!current,number=sample.sampleCode||sample.sampleNumber||index+1;
  const name=sample.coffeeNameOrigin||'Unnamed sample',state=inactive?'Scan cup to include in your tasting':loading?'Loading saved assessment…':current?.failed?'Saved assessment unavailable.':saved?.complete?'Saved':saved?.response?'Draft saved':'Not assessed';
  const note=saved?.response?.general_comments||'',notesPlaceholder=loading?'Loading saved notes…':current?.failed?'Saved notes unavailable.':'No notes saved yet.';
  const fields=supportedNotes(formPin,3,formPin?.loadedSessionId??sessionId),scores=[...INDICATORS.map(([key,caption,label])=>({key,caption,label,value:saved?.response?.indicators?.[key]??null})),{key:'total',caption:'TOTAL',label:'Total score',value:saved?.result?.display_score??null}];
  const open=inactive?undefined:onPress;
  return <View style={[styles.card,inactive&&styles.inactive,{marginTop:spacing.md*scale}]}>
    <View style={{paddingHorizontal:16*scale,paddingTop:18*scale,paddingBottom:10*scale,gap:12*scale}}>
      <View style={styles.top}><Pressable disabled={!open} onPress={open} accessibilityRole="button" accessibilityState={{disabled:!open}}
        accessibilityLabel={`Custom - Square Mile sample ${number}, ${name}, ${state}`} style={styles.openArea}>
        <Text style={styles.number}>{number}</Text><Text style={styles.state}>{state}</Text>
      </Pressable>{showRemove&&!inactive?<IconButton name="close" color={colors.inkSoft} disabled={!canRemove} accessibilityLabel={`Remove sample ${number}`} onPress={()=>{if(canRemove)onRemove?.(sample.id);}}/>:null}</View>
      {!inactive?<Pressable disabled={!open} onPress={open} accessibilityRole="button" accessibilityState={{disabled:!open}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}><View style={{flexDirection:'row',gap:spacing.xs*scale}}>
          {scores.map(score=><View key={score.key} accessible accessibilityLabel={`${score.label}: ${score.value??'not assessed'}`} style={{width:(score.key==='total'?Math.max(64,64*scale):44*scale)*Math.max(1,fontScale),gap:spacing.xs*scale}}>
            <Text numberOfLines={1} style={styles.caption}>{score.caption}</Text><View style={[styles.scoreBox,saved?.complete&&score.key!=='total'&&styles.finalBox,score.key==='total'&&styles.totalBox,{height:64*scale*Math.max(1,fontScale),borderRadius:7*scale}]}>
              <Text style={[styles.scoreValue,saved?.complete&&score.key!=='total'&&styles.finalValue]}>{score.value??'—'}</Text>
            </View></View>)}
        </View></ScrollView>
      </Pressable>:<View><Text style={styles.identityValue}>{name}</Text><Text style={styles.identityValue}>{getProcessLabel(sample.process)||'Process not set'}</Text></View>}
      {!inactive?<Pressable onPress={()=>setExpanded(value=>!value)} accessibilityRole="button" accessibilityLabel={`${expanded?'Collapse':'Expand'} sample ${number}`} accessibilityState={{expanded}} style={styles.expand}><AppIcon name={expanded?'chevron-up':'chevron-down'} role="icon_navigation" size={22}/></Pressable>:null}
    </View>
    {!inactive&&expanded?<>
      <View style={[styles.section,{padding:14*scale,gap:12*scale}]}><View><Text style={styles.heading}>Coffee name / Origin</Text><Text style={styles.identityValue}>{name}</Text></View><View><Text style={styles.heading}>Process</Text><Text style={styles.identityValue}>{getProcessLabel(sample.process)||'Process not set'}</Text></View></View>
      {fields.some(field=>field.id==='general_comments')?<View style={[styles.section,{padding:14*scale,gap:spacing.sm*scale}]}><Text style={styles.heading}>General comments</Text><Text style={[styles.notes,{borderRadius:10*scale}]}>{note||notesPlaceholder}</Text><KeywordPillRow pills={saved?.descriptors||[]} scale={scale}/></View>:null}
      {current?.failed?<Pressable onPress={()=>setRetry(value=>value+1)} accessibilityRole="button" style={[styles.section,{padding:14*scale,minHeight:44}]}><Text style={styles.state}>Retry</Text></Pressable>:null}
      {saved?.complete?<View style={[styles.section,{padding:14*scale}]}><Text style={styles.heading}>Total score</Text><Text style={styles.score}>{saved.result.display_score}</Text></View>:null}
    </>:null}
  </View>;
}
const styles=StyleSheet.create({
  card:{borderWidth:1,borderColor:colors.quietBorder,borderRadius:14,backgroundColor:colors.surface,overflow:'hidden'},inactive:{backgroundColor:colors.panel},
  top:{flexDirection:'row',alignItems:'center',gap:spacing.sm},openArea:{flex:1,minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm},
  number:{...typography.text_section_title,color:colors.ink},state:{...typography.text_secondary_body,color:colors.inkSoft,flexShrink:1},
  caption:{...typography.text_caption,color:colors.inkSoft,letterSpacing:0,textAlign:'center'},scoreValue:{...typography.text_sample_score,color:colors.ink,letterSpacing:0,fontVariant:['tabular-nums']},
  scoreBox:{borderWidth:1,borderColor:colors.border,alignItems:'center',justifyContent:'center'},finalBox:{backgroundColor:colors.ink,borderColor:colors.ink},finalValue:{color:colors.surface},totalBox:{borderColor:colors.inkSoft,borderStyle:'dashed'},
  expand:{minHeight:44,alignItems:'center',justifyContent:'center'},section:{borderTopWidth:1,borderTopColor:colors.quietBorder},heading:{...typography.text_caption,color:colors.inkSoft,letterSpacing:0.3},
  identityValue:{...typography.text_body,fontSize:16,letterSpacing:0},notes:{...typography.text_secondary_body,letterSpacing:0,backgroundColor:colors.panel,padding:12},score:{...typography.text_secondary_metric,fontWeight:'800',color:colors.ink,letterSpacing:0.2},
});
