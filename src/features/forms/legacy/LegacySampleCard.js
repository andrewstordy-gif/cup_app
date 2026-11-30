import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { TypographyAuditText as Text } from '../../../components/ui/TypographyAuditText';
import { AppIcon } from '../../../components/ui/AppIcon';
import { IconButton } from '../../../components/ui/IconButton';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';
import { getProcessLabel } from '../../cupping/constants/sessionDetails';
import { ScoreInformation, useScoreInformation } from '../../cupping/components/ScoreInformation';
import { DefectPill } from '../../cupping/components/DefectPill';
import { KeywordPillRow } from '../../cupping/components/KeywordPillRow';
import { findFlavourKeywordPills } from '../../cupping/data/flavourKeywords';
import { legacyCardPresentation, legacyCardScoreLayout, recordLegacyScoreMeasurement, LEGACY_SCORE_PATTERN } from './legacyCardPresentation';

import { notePinKey, supportedNotes } from '../../cupping/components/sampleNotePresentation';

function Section({ title, children, scale, gap = spacing.sm }) {
  return <View style={[styles.section, { padding: 14 * scale, gap }]}>
    {title ? <Text style={styles.heading}>{title}</Text> : null}{children}
  </View>;
}

// Descriptors are a read-only view of this exact committed note source.
function NoteSection({ title, note, placeholder, scale }) {
  return <Section title={title} scale={scale}>
    <Text style={[styles.notes, { borderRadius: 10 * scale }]}>{note || placeholder}</Text>
    <KeywordPillRow pills={note ? findFlavourKeywordPills(note) : []} scale={scale} />
  </Section>;
}

function DefectPills({ defects, scale }) {
  return <View style={[styles.defectPills, { gap: spacing.xs * scale }]}>
    {defects.map(defect => <DefectPill key={defect.key} label={defect.label} icon={defect.icon} scale={scale} />)}
  </View>;
}

// Legacy has seven exact quarter-point marks, not CVA's eight integer ratings.
export function LegacySampleCard({ sample, index, status, scale = 1, fontScale = 1,
  sessionId = null, refreshKey = null, readSavedAssessment, onPress, onRemove,
  canRemove = false, showRemove = false, inactive = false, formPin = null, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [snapshot, setSnapshot] = useState(null);
  const [retry, setRetry] = useState(0);
  const [rowWidth, setRowWidth] = useState(0);
  const sampleId = sample.id;
  const pinKey = notePinKey(formPin);
  const [storedPinContext, setPinContext] = useState({ key: pinKey });
  let pinContext = storedPinContext;
  if (storedPinContext.key !== pinKey) {
    pinContext = { key: pinKey };
    setPinContext(pinContext);
  }
  const noteFields = supportedNotes(formPin, 2, sessionId);
  const supportsNote = id => noteFields.some(field => field.id === id);
  const canRead = Boolean(!inactive && sessionId && sampleId && readSavedAssessment);
  useEffect(() => {
    if (!canRead) return undefined;
    let cancelled = false;
    const context = { pinContext, sessionId, sampleId, status, refreshKey, retry, reader: readSavedAssessment };
    Promise.resolve().then(() => cancelled ? null : readSavedAssessment(sessionId, sampleId)).then(saved => {
      if (!cancelled) setSnapshot({ ...context, saved });
    }).catch(() => {
      if (!cancelled) setSnapshot({ ...context, failed: true });
    });
    return () => { cancelled = true; };
  }, [canRead, pinContext, sessionId, sampleId, status, refreshKey, retry, readSavedAssessment]);

  // Hide old data during render, before effect cleanup can run. A note-only
  // edit still replaces the parent's status snapshot/presentation revision.
  const current = canRead && snapshot?.pinContext === pinContext && snapshot?.sessionId === sessionId && snapshot?.sampleId === sampleId &&
    snapshot?.status === status && snapshot?.refreshKey === refreshKey && snapshot?.retry === retry &&
    snapshot?.reader === readSavedAssessment ? snapshot : null;
  const presentation = legacyCardPresentation(current?.saved);
  const loading = canRead && !current;
  const notesPlaceholder = loading ? 'Loading saved notes…' : current?.failed || !current?.saved
    ? 'Saved notes unavailable.' : 'No notes saved yet.';
  const scoreInformation = useScoreInformation([!inactive && expanded && presentation.final, sessionId, sampleId, status, refreshKey, current]);
  const number = sample.sampleCode || sample.sampleNumber || index + 1;
  const name = sample.coffeeNameOrigin || 'Unnamed sample';
  const state = inactive ? 'Scan cup to include in your tasting' : loading ? 'Loading saved assessment…' :
    current?.failed ? 'Saved assessment unavailable.' : presentation.final ? 'Saved' : presentation.hasSavedResponse ? 'Draft saved' : 'Not assessed';
  const scores = [...presentation.quality, { key: 'total', caption: 'TOTAL', label: 'Total score', value: presentation.total }];
  const measurementKey = JSON.stringify([LEGACY_SCORE_PATTERN, typography.text_sample_score.fontSize,
    typography.text_sample_score.fontWeight, typography.text_sample_score.lineHeight, fontScale, ...scores.map(score => score.value ?? '—')]);
  const [measurements, setMeasurements] = useState({ key: measurementKey, widths: {} });
  // Reset before this render is committed. A late event from old content/text
  // scale cannot overwrite widths collected for the current native layout.
  if (measurements.key !== measurementKey) setMeasurements({ key: measurementKey, widths: {} });
  const widths = measurements.key === measurementKey ? measurements.widths : {};
  const measureScore = metric => event => {
    // Native synthetic events may be pooled after this handler returns. Capture
    // the primitive now; a deferred React state updater must never read event.
    const lines = event?.nativeEvent?.lines;
    const candidateWidth = Array.isArray(lines) && lines.length === 1 ? lines[0]?.width : null;
    const candidateHeight = Array.isArray(lines) && lines.length === 1 ? lines[0]?.height : null;
    const width = typeof candidateWidth === 'number' ? candidateWidth : null;
    const height = typeof candidateHeight === 'number' ? candidateHeight : null;
    setMeasurements(previous => recordLegacyScoreMeasurement(previous, measurementKey, metric, width, height));
  };
  const layout = legacyCardScoreLayout(rowWidth, fontScale, scale, widths, typography.text_sample_score.fontSize, scores,
    typography.text_sample_score.lineHeight, typography.text_caption.fontSize);

  return <View style={[styles.card, inactive && styles.inactive, { marginTop: spacing.md * scale }]}>
    <View style={{ paddingHorizontal: 16 * scale, paddingTop: 18 * scale, paddingBottom: 10 * scale, gap: 12 * scale }}>
    <View style={{ gap: 12 * scale }}>
    <View style={styles.top}>
      <Pressable disabled={inactive || !onPress} onPress={inactive ? undefined : onPress}
        accessibilityRole="button" accessibilityState={{ disabled: inactive || !onPress }}
        accessibilityLabel={`${inactive ? 'Legacy sample' : 'Open Legacy sample'} ${number}, ${name}, ${state}`}
        style={styles.openArea}>
        <Text style={styles.number}>{number}</Text><Text style={styles.state}>{state}</Text>
      </Pressable>
      {showRemove && !inactive ? <IconButton name="close" color={colors.inkSoft} disabled={!canRemove}
        accessibilityLabel={`Remove sample ${number}`} onPress={() => { if (canRemove) onRemove?.(sample.id); }} /> : null}
    </View>
    {!inactive ? <Pressable disabled={!onPress} onPress={onPress} accessibilityRole="button"
      accessibilityState={{ disabled: !onPress }}
      accessibilityLabel={`Open Legacy sample ${number}. ${[...presentation.quality, { label: 'Total score', value: presentation.total }].map(score => `${score.label}: ${score.value ?? 'not scored'}`).join(', ')}`}
      style={{ gap: 12 * scale }}>
      <View key={measurementKey} accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
        pointerEvents="none" style={styles.measurementProbe}>
        {scores.map(score => <React.Fragment key={score.key}>
          <Text accessible={false} style={styles.scoreValue} onTextLayout={measureScore(`${score.key}:value`)}>{score.value ?? '—'}</Text>
          <Text accessible={false} style={styles.caption} onTextLayout={measureScore(`${score.key}:caption`)}>{score.caption}</Text>
        </React.Fragment>)}
      </View>
      <ScrollView horizontal onLayout={event => setRowWidth(event.nativeEvent.layout.width)}
        showsHorizontalScrollIndicator={layout.contentWidth > rowWidth}>
        <View style={[styles.scoreRow, { gap: layout.gap }]}>
          {scores.map((score, i) => (
            <View key={score.key} accessible accessibilityLabel={`${score.label}: ${score.value ?? 'not scored'}`}
              style={{ width: i === 7 ? layout.totalWidth : layout.qualityWidths[i], gap: spacing.xs * scale }}>
              <Text style={styles.caption}>{score.caption}</Text>
              <View style={[styles.scoreBox, presentation.final && i !== 7 && styles.finalBox,
                i === 7 && styles.totalBox, { height: layout.cellHeight, borderRadius: 7 * scale }]}>
                {i === 7 ? <Text style={styles.scoreValue}>{score.value ?? '—'}</Text> :
                  <View accessible={false} style={[styles.rotatedValueFrame, {
                    width: layout.valueBounds[i].width, height: layout.valueBounds[i].height,
                    marginLeft: -layout.valueBounds[i].width / 2, marginTop: -layout.valueBounds[i].height / 2,
                  }]}>
                    <Text accessible={false} style={[styles.scoreValue, presentation.final && styles.finalValue]}>{score.value ?? '—'}</Text>
                  </View>}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      {presentation.summaryLabel ? <Text style={styles.summaryLabel}>{presentation.summaryLabel}</Text> : null}
    </Pressable> : <View>
      <Text style={styles.identityValue}>{name}</Text><Text style={styles.identityValue}>{getProcessLabel(sample.process) || 'Process not set'}</Text>
    </View>}
    </View>
    {!inactive ? <Pressable onPress={() => setExpanded(value => !value)} accessibilityRole="button"
      accessibilityLabel={`${expanded ? 'Collapse' : 'Expand'} sample ${number}`} accessibilityState={{ expanded }} style={styles.expand}>
      <AppIcon name={expanded ? 'chevron-up' : 'chevron-down'} role="icon_navigation" size={22} />
    </Pressable> : null}
    </View>
    {!inactive && expanded ? <>
      <Section scale={scale} gap={12 * scale}>
        <View style={styles.identityField}>
          <Text style={styles.heading}>Coffee name / Origin</Text><Text style={[styles.identityValue, { marginTop: 2 * scale }]}>{name}</Text>
        </View>
        <View style={styles.identityField}>
          <Text style={styles.heading}>Process</Text><Text style={[styles.identityValue, { marginTop: 2 * scale }]}>{getProcessLabel(sample.process) || 'Process not set'}</Text>
        </View>
      </Section>
      {loading || current?.failed ? <View style={[styles.section, { padding: 14 * scale, gap: spacing.sm }]}>
        <Text style={styles.state} accessibilityLiveRegion="polite">{state}</Text>
        {current?.failed ? <Pressable onPress={() => setRetry(value => value + 1)} accessibilityRole="button" style={styles.retry}>
          <Text style={styles.value}>Retry</Text>
        </Pressable> : null}
      </View> : null}
      {supportsNote('aroma_qualities') ? <NoteSection title="Fragrance / Aroma" note={presentation.aromaNotes} placeholder={notesPlaceholder} scale={scale} /> : null}
      {supportsNote('notes') ? <NoteSection title="General notes" note={presentation.generalNotes} placeholder={notesPlaceholder} scale={scale} /> : null}
      {presentation.beanDefects.length || presentation.scoredDefect ? <Section title="Bean defects" scale={scale}>
        <DefectPills defects={presentation.beanDefects} scale={scale} />
        {presentation.scoredDefect ? <Text style={styles.state}>{presentation.scoredDefect}</Text> : null}
      </Section> : null}
      {presentation.hasSavedResponse ? <Section title="Cup assessment" scale={scale}>
        {presentation.checks.map(check => <View key={check.key} style={styles.checkRow}>
          <Text style={styles.state}>{check.label}</Text><Text style={styles.value}>{check.value ?? '—'}</Text>
        </View>)}
      </Section> : null}
      {supportsNote('roast_level_note') || presentation.roastDefects.length ? <Section scale={scale}>
        {supportsNote('roast_level_note') ? <><Text style={styles.heading}>Roast notes</Text><Text style={[styles.notes, { borderRadius: 10 * scale }]}>{presentation.roastNotes || notesPlaceholder}</Text></> : null}
        {presentation.roastDefects.length ? <><Text style={styles.heading}>Roast defects</Text>
          <DefectPills defects={presentation.roastDefects} scale={scale} />
          <Text style={styles.state}>Recorded observation · no score deduction</Text>
        </> : null}
      </Section> : null}
      {supportsNote('defect_description') ? <Section title="Defect notes" scale={scale}><Text style={[styles.notes, { borderRadius: 10 * scale }]}>{presentation.defectNotes || notesPlaceholder}</Text></Section> : null}
      {presentation.final ? <Section scale={scale} gap={0}>
        <ScoreInformation paragraphs={[presentation.resultLabel, presentation.extendedNote]} {...scoreInformation} />
        <Text style={[styles.score, { marginTop: 2 * scale }]}>{presentation.total}</Text>
      </Section> : null}
    </> : null}
  </View>;
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.quietBorder, borderRadius: 14, backgroundColor: colors.surface, overflow: 'hidden' },
  inactive: { backgroundColor: colors.panel },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  openArea: { flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  number: { ...typography.text_section_title, color: colors.ink },
  state: { ...typography.text_secondary_body, color: colors.inkSoft, flexShrink: 1 },
  summaryLabel: { ...typography.text_caption, color: colors.inkSoft, letterSpacing: 0, textTransform: 'none', textAlign: 'right' },
  value: { ...typography.text_body, color: colors.ink },
  scoreRow: { flexDirection: 'row' },
  caption: { ...typography.text_caption, color: colors.inkSoft, letterSpacing: 0, textAlign: 'center' },
  scoreValue: { ...typography.text_sample_score, color: colors.ink, letterSpacing: 0, fontVariant: ['tabular-nums'] },
  rotatedValueFrame: { position: 'absolute', left: '50%', top: '50%', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '90deg' }] },
  measurementProbe: { position: 'absolute', left: 0, top: 0, width: 10000, opacity: 0, alignItems: 'flex-start' },
  scoreBox: { borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  finalBox: { backgroundColor: colors.ink, borderColor: colors.ink },
  finalValue: { color: colors.surface },
  totalBox: { borderColor: colors.inkSoft, borderStyle: 'dashed' },
  expand: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  section: { borderTopWidth: 1, borderTopColor: colors.quietBorder },
  heading: { ...typography.text_caption, color: colors.inkSoft, letterSpacing: 0.3 },
  identityField: { gap: spacing.xs },
  identityValue: { ...typography.text_body, fontSize: 16, letterSpacing: 0 },
  notes: { ...typography.text_secondary_body, letterSpacing: 0, backgroundColor: colors.panel, padding: 12 },
  defectPills: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  checkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  retry: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: spacing.sm },
  score: { ...typography.text_secondary_metric, fontWeight: '800', color: colors.ink, letterSpacing: 0.2 },
});
