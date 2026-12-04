import React, { useEffect, useMemo, useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { Header } from "../../../components/ui/Header";
import { NotesInput } from "../../../components/ui/NotesInput";
import { full_page_button as FullPageButton } from "../../../components/ui/full_page_button";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";
import { findFlavourKeywordPills } from "../../cupping/data/flavourKeywords";
import { KeywordPillRow } from "../../cupping/components/KeywordPillRow";
import { AssessmentSampleIdentity } from "../../cupping/components/AssessmentSampleIdentity";
import { alignPreviewNotesBox } from "./alignPreviewNotesBox";

const INDICATORS = [["sweetness", "Sweetness"], ["acidity", "Acidity"], ["mouthfeel", "Mouthfeel"], ["aftertaste", "Aftertaste"], ["structure", "Structure"], ["cooling", "Cooling"]];
function ScoreStepper({ name, value, min, max, busy, onStep }) {
  const display = value == null ? "—" : value > 0 && name !== "Overall" ? `+${value}` : String(value).replace("-", "−");
  return <View style={styles.stepper}>
    {[-1, 0, 1].map((delta) => {
      if (delta === 0) return <View key="value" style={[styles.stepBox, styles.stepValue]}>
        <Text style={typography.text_body} accessibilityLabel={`${name} score ${display}`} accessibilityLiveRegion="polite">{display}</Text>
      </View>;
      const disabled = busy || (value != null && (delta < 0 ? value <= min : value >= max));
      return <Pressable key={delta} accessibilityRole="button" accessibilityLabel={`${delta < 0 ? "Decrease" : "Increase"} ${name}`}
        accessibilityState={{ disabled }} disabled={disabled} onPress={() => { if (!disabled) onStep(delta); }}
        style={({ pressed }) => [styles.stepBox, disabled && styles.stepDisabled, pressed && !disabled && styles.pressed]}>
        <Text style={typography.text_body}>{delta < 0 ? "−" : "+"}</Text>
      </Pressable>;
    })}
  </View>;
}

// Controlled view only. The trusted parent supplies permitted identity and owns
// response lifetime, persistence, validation and primary Save/Scan authority.
// Remount with the parent's response-context key when changing sample/actor.
export function CustomSquareMileFormView({ sampleCode, permittedIdentity = null, response, recordedDescriptors,
  onResponseChange, onBackPress, onPrimaryPress, primaryLabel, primaryDisabled = false, primaryBusy = false, readOnly = false }) {
  const overall = response.overall;
  const comments = response.general_comments ?? "";
  const { width, fontScale } = useWindowDimensions();
  const notesGeometry = JSON.stringify([width, fontScale]);
  const notesGeometryGeneration = useRef({ key: notesGeometry });
  if (notesGeometryGeneration.current.key !== notesGeometry) notesGeometryGeneration.current = { key: notesGeometry };
  const notesGeneration = notesGeometryGeneration.current;
  const [notesMeasurement, setNotesMeasurement] = useState({ key: notesGeometry, height: 64 });
  const notesHeight = comments && notesMeasurement.key === notesGeometry ? notesMeasurement.height : 64;
  if (notesMeasurement.key !== notesGeometry) setNotesMeasurement({ key: notesGeometry, height: 64 });
  const [notesFocused, setNotesFocused] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [notesLabelHeight, setNotesLabelHeight] = useState(24);
  const [notesViewport, setNotesViewport] = useState(null);
  const scroll = useRef(null);
  const notesBox = useRef(null);
  const scrollOffset = useRef(0);
  const cancelNotesFocus = useRef(null);
  const notesFocusTarget = useRef(null);
  const scrollGeometry = useRef(null);

  const alignFocusedNotes = () => {
    if (!notesFocusTarget.current) return;
    cancelNotesFocus.current?.();
    cancelNotesFocus.current = alignPreviewNotesBox({ scroll, box: notesBox, offset: scrollOffset, clearance: spacing.md,
      onViewport: (next) => setNotesViewport((previous) => previous?.height === next.height && previous?.overlap === next.overlap ? previous : next) });
  };
  useEffect(() => {
    const shownSubscription = Keyboard.addListener("keyboardDidShow", alignFocusedNotes);
    const subscription = Keyboard.addListener("keyboardDidHide", () => {
      notesFocusTarget.current = null;
      setNotesFocused(false);
      setNotesViewport(null);
      cancelNotesFocus.current?.();
    });
    return () => { shownSubscription.remove(); subscription.remove(); cancelNotesFocus.current?.(); };
  }, []);
  const scale = Math.min(Math.max(width / 616, 0.58), 1.05);
  const horizontalInset = width <= 360 ? spacing.md : spacing.lg;
  const pills = useMemo(() => recordedDescriptors ?? findFlavourKeywordPills(comments), [comments, recordedDescriptors]);
  // While editing, leave room for the label and bottom breathing space; the
  // shared multiline TextInput scrolls its caret inside this bounded editor.
  const editingHeight = Math.max(64, Math.min(viewportHeight, notesViewport?.height ?? viewportHeight) - notesLabelHeight - spacing.sm - spacing.lg);
  const visibleNotesHeight = notesFocused ? Math.min(notesHeight, editingHeight) : notesHeight;

  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <Header title={sampleCode} variant="back" onBackPress={onBackPress} />
    {!notesFocused && permittedIdentity && <AssessmentSampleIdentity appearance="panel" name={permittedIdentity.name} process={permittedIdentity.process} scale={scale} />}
    <ScrollView ref={scroll} style={styles.formScroll} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets={false}
      onScroll={(event) => { scrollOffset.current = event.nativeEvent.contentOffset.y; }} scrollEventThrottle={16}
      onLayout={(event) => {
        const { width: viewportWidth, height } = event.nativeEvent.layout;
        setViewportHeight(height);
        const geometry = `${viewportWidth}:${height}`;
        if (scrollGeometry.current !== geometry) {
          scrollGeometry.current = geometry;
          // The accessory can resize the viewport after the first keyboard
          // event. Align against that final geometry too, not only first focus.
          alignFocusedNotes();
        }
      }}
      contentContainerStyle={[styles.content, { paddingHorizontal: horizontalInset, paddingBottom: notesFocused ? (notesViewport?.overlap || 0) + spacing.md : 0 }]}>
      {INDICATORS.map(([key, name]) => <View style={styles.indicator} key={key}>
        <Text style={styles.indicatorTitle}>{name}</Text>
        <ScoreStepper name={name} value={response.indicators[key]} min={-1} max={1} busy={primaryBusy || readOnly}
          onStep={(delta) => onResponseChange((current) => ({ ...current, indicators: { ...current.indicators, [key]: Math.max(-1, Math.min(1, current.indicators[key] + delta)) } }))} />
      </View>)}
      <View style={[styles.indicator, styles.overallSection]}>
        <Text style={typography.text_section_title}>Overall</Text>
        <ScoreStepper name="Overall" value={overall} min={1} max={14} busy={primaryBusy || readOnly}
          onStep={(delta) => onResponseChange((current) => ({ ...current, overall: current.overall == null ? (delta < 0 ? 7 : 8) : Math.max(1, Math.min(14, current.overall + delta)) }))} />
      </View>
      <View style={styles.notesSection}>
        <Text style={styles.notesLabel} onLayout={(event) => setNotesLabelHeight(event.nativeEvent.layout.height)}>General comments</Text>
        <View ref={notesBox} collapsable={false} onLayout={alignFocusedNotes}>
        <NotesInput value={comments} disabled={primaryBusy || readOnly} onChangeText={(text) => {
          if (primaryBusy || readOnly) return;
          onResponseChange((current) => ({ ...current, general_comments: text }));
          if (!text) setNotesMeasurement({ key: notesGeometry, height: 64 });
        }} placeholder="Add tasting notes…" accessibilityLabel="General comments"
          style={{ minHeight: 64, height: visibleNotesHeight }}
          onContentSizeChange={(event) => {
            const height = event?.nativeEvent?.contentSize?.height;
            if (typeof height !== "number" || !Number.isFinite(height) || height <= 0) return;
            const nextHeight = Math.max(64, Math.ceil(height) + 2);
            setNotesMeasurement((previous) => notesGeometryGeneration.current !== notesGeneration || previous.key !== notesGeometry || previous.height === nextHeight ? previous : { key: notesGeometry, height: nextHeight });
          }}
          onFocus={(event) => {
            setNotesFocused(true);
            notesFocusTarget.current = { nativeEvent: { target: event?.nativeEvent?.target } };
            alignFocusedNotes();
          }}
          onBlur={() => { notesFocusTarget.current = null; setNotesFocused(false); setNotesViewport(null); cancelNotesFocus.current?.(); }} />
        </View>
        {!notesFocused && <KeywordPillRow pills={pills} />}
      </View>
    </ScrollView>
    {!notesFocused && <View style={[styles.footer, { paddingHorizontal: 26 * scale, paddingBottom: spacing.lg * scale }]}>
      <View style={styles.totalRow}><Text style={typography.text_body}>Total score</Text><Text style={typography.text_secondary_metric}>{overall ?? "—"}</Text></View>
      <FullPageButton label={primaryLabel} onPress={onPrimaryPress} disabled={primaryDisabled || primaryBusy} loading={primaryBusy} style={primaryLabel?.toUpperCase() === "SCAN CUP" && !primaryDisabled && !primaryBusy ? styles.scanButton : undefined} />
    </View>}
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  formScroll: { flex: 1 },
  content: { paddingTop: spacing.xs },
  overallSection: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.quietBorder, paddingVertical: spacing.md, marginTop: spacing.xs, marginBottom: spacing.lg },
  stepper: { flexDirection: "row", gap: spacing.xs },
  stepBox: { width: 44, minHeight: 44, borderRadius: 8, borderWidth: 1, borderColor: colors.quietBorder, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface },
  stepValue: { backgroundColor: colors.input },
  stepDisabled: { opacity: 0.35 },
  pressed: { opacity: 0.88 },
  indicator: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: spacing.sm, paddingVertical: spacing.sm },
  indicatorTitle: { ...typography.text_section_title, flexShrink: 1 },
  notesSection: { gap: spacing.sm, marginBottom: spacing.lg },
  notesLabel: { ...typography.text_secondary_body, color: colors.inkSoft },
  footer: { backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.quietBorder, paddingTop: spacing.sm, gap: spacing.md },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scanButton: { backgroundColor: colors.action },
});
