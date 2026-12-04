import React, { useEffect, useMemo, useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { Header } from "../../../components/ui/Header";
import { NotesInput } from "../../../components/ui/NotesInput";
import { AppIcon } from "../../../components/ui/AppIcon";
import { full_page_button as FullPageButton } from "../../../components/ui/full_page_button";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";
import { findFlavourKeywordPills } from "../../cupping/data/flavourKeywords";
import { KeywordPillRow } from "../../cupping/components/KeywordPillRow";
import { AssessmentSampleIdentity } from "../../cupping/components/AssessmentSampleIdentity";
import { alignPreviewNotesBox } from "./alignPreviewNotesBox";

const INDICATORS = ["Sweetness", "Acidity", "Mouthfeel", "Aftertaste", "Structure", "Cooling"];
const INDICATOR_VALUES = [-1, 0, 1];
const OVERALL_VALUES = Array.from({ length: 14 }, (_, index) => index + 1);

function Choice({ label, selected, onPress, accessibilityLabel, style }) {
  return <Pressable
    accessibilityRole="radio"
    accessibilityLabel={accessibilityLabel}
    accessibilityState={{ selected }}
    onPress={onPress}
    style={({ pressed }) => [styles.choice, style, selected && styles.selectedChoice, pressed && styles.pressed]}
  ><Text style={[styles.choiceText, selected && styles.selectedText]}>{label}</Text></Pressable>;
}

// Draft design only: no response identity, persistence, scoring engine or NFC dependency.
export function SquareMilePreviewScreen({ onBackPress }) {
  const [overall, setOverall] = useState(null);
  const [indicators, setIndicators] = useState({});
  const [comments, setComments] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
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
    if (!__DEV__) return undefined;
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
  const pickerChoiceWidth = Math.max(44, (width - 2 * horizontalInset - 4 * spacing.xs) / 5);
  const pills = useMemo(() => findFlavourKeywordPills(comments), [comments]);
  // While editing, leave room for the label and bottom breathing space; the
  // shared multiline TextInput scrolls its caret inside this bounded editor.
  const editingHeight = Math.max(64, Math.min(viewportHeight, notesViewport?.height ?? viewportHeight) - notesLabelHeight - spacing.sm - spacing.lg);
  const visibleNotesHeight = notesFocused ? Math.min(notesHeight, editingHeight) : notesHeight;

  if (!__DEV__) return null;

  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <Header title="A1" variant="back" onBackPress={onBackPress} />
    {!notesFocused && <AssessmentSampleIdentity appearance="panel" name="Example coffee" process="Square Mile" scale={scale} />}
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
      {INDICATORS.map((name) => <View style={styles.indicator} key={name}>
        <Text style={styles.indicatorTitle}>{name}</Text>
        <View style={styles.indicatorChoices} accessibilityRole="radiogroup" accessibilityLabel={name}>
          {INDICATOR_VALUES.map((value) => <Choice key={value} label={value === 1 ? "+1" : value === -1 ? "−1" : "0"}
            selected={indicators[name] === value} accessibilityLabel={`${name} ${value}`}
            onPress={() => setIndicators((current) => ({ ...current, [name]: current[name] === value ? null : value }))} />)}
        </View>
      </View>)}
      <View style={styles.overallSection}>
        <View style={styles.overallHeading}>
          <Text style={typography.text_section_title}>Overall</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`Overall score ${overall ?? "not selected"}, choose score`}
            accessibilityState={{ expanded: pickerOpen }} onPress={() => setPickerOpen((current) => !current)}
            style={({ pressed }) => [styles.overallButton, pressed && styles.pressed]}>
            <Text style={typography.text_secondary_metric}>{overall ?? "—"}</Text>
            <AppIcon name={pickerOpen ? "chevron-up" : "chevron-down"} role="icon_compact" color={colors.inkSoft} />
          </Pressable>
        </View>
        {pickerOpen && <View style={styles.overallChoices} accessibilityRole="radiogroup" accessibilityLabel="Overall score, provisional whole-number choices">
          {OVERALL_VALUES.map((value) => <Choice key={value} label={value} selected={overall === value}
            style={{ width: pickerChoiceWidth }} accessibilityLabel={`Overall ${value}`}
            onPress={() => { setOverall(value); setPickerOpen(false); }} />)}
        </View>}
      </View>
      <View style={styles.notesSection}>
        <Text style={styles.notesLabel} onLayout={(event) => setNotesLabelHeight(event.nativeEvent.layout.height)}>General comments</Text>
        <View ref={notesBox} collapsable={false} onLayout={alignFocusedNotes}>
        <NotesInput value={comments} onChangeText={(text) => {
          setComments(text);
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
      <FullPageButton label="SCAN CUP" disabled accessibilityLabel="Scan cup unavailable in Square Mile draft design preview" style={styles.scanButton} />
    </View>}
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  formScroll: { flex: 1 },
  content: { paddingTop: spacing.xs },
  overallSection: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.quietBorder, paddingVertical: spacing.md, marginTop: spacing.xs, marginBottom: spacing.lg },
  overallHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  overallButton: { minHeight: 44, minWidth: 44, paddingLeft: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  overallChoices: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs, marginTop: spacing.md },
  choice: { minWidth: 44, minHeight: 44, borderRadius: 8, borderWidth: 1, borderColor: colors.quietBorder, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface },
  choiceText: { ...typography.text_body },
  selectedChoice: { backgroundColor: colors.ink, borderColor: colors.ink },
  selectedText: { color: colors.surface },
  pressed: { opacity: 0.88 },
  indicator: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: spacing.sm, paddingVertical: spacing.sm },
  indicatorTitle: { ...typography.text_section_title, flexShrink: 1 },
  indicatorChoices: { flexDirection: "row", gap: spacing.xs },
  notesSection: { gap: spacing.sm, marginBottom: spacing.lg },
  notesLabel: { ...typography.text_secondary_body, color: colors.inkSoft },
  footer: { backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.quietBorder, paddingTop: spacing.sm, gap: spacing.md },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scanButton: { backgroundColor: colors.action },
});
