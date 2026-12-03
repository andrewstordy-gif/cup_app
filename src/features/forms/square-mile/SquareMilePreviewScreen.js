import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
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
  const { width } = useWindowDimensions();
  const horizontalInset = width <= 360 ? spacing.md : spacing.lg;
  const pickerChoiceWidth = Math.max(44, (width - 2 * horizontalInset - 4 * spacing.xs) / 5);
  const pills = useMemo(() => findFlavourKeywordPills(comments), [comments]);

  if (!__DEV__) return null;

  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <Header title="A1" variant="back" onBackPress={onBackPress} />
    <View style={[styles.identity, { paddingHorizontal: horizontalInset }]}>
      <Text style={styles.coffeeTitle}>Example coffee</Text>
      <Text style={typography.text_secondary_body}>Square Mile</Text>
    </View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, { paddingHorizontal: horizontalInset }]}>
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
        <Text style={styles.notesLabel}>General comments</Text>
        <NotesInput value={comments} onChangeText={setComments} placeholder="Add tasting notes…" accessibilityLabel="General comments" style={styles.notesInput} />
        <KeywordPillRow pills={pills} />
      </View>
    </ScrollView>
    <View style={[styles.footer, { paddingHorizontal: horizontalInset }]}>
      <View style={styles.totalRow}><Text style={typography.text_body}>Total score</Text><Text style={typography.text_secondary_metric}>{overall ?? "—"}</Text></View>
      <FullPageButton label="SCAN CUP" disabled accessibilityLabel="Scan cup unavailable in Square Mile draft design preview" style={styles.scanButton} />
    </View>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: spacing.xs },
  identity: { backgroundColor: colors.panel, paddingVertical: spacing.lg, gap: spacing.xs, borderBottomWidth: 1, borderBottomColor: colors.quietBorder },
  coffeeTitle: { ...typography.text_screen_title, color: colors.ink },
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
  notesLabel: { ...typography.text_body, color: colors.inkSoft },
  notesInput: { ...typography.text_body, minHeight: 130 },
  footer: { borderTopWidth: 1, borderTopColor: colors.quietBorder, paddingTop: spacing.md, paddingBottom: spacing.lg, gap: spacing.md },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scanButton: { backgroundColor: colors.action },
});
