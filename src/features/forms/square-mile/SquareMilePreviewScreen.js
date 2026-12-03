import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { Header } from "../../../components/ui/Header";
import { NotesInput } from "../../../components/ui/NotesInput";
import { full_page_button as FullPageButton } from "../../../components/ui/full_page_button";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";
import { findFlavourKeywordPills } from "../../cupping/data/flavourKeywords";
import { KeywordPillRow } from "../../cupping/components/KeywordPillRow";

const INDICATORS = ["Sweetness", "Acidity", "Mouthfeel", "Aftertaste", "Structure", "Cooling"];
const INDICATOR_VALUES = [-1, 0, 1];
const OVERALL_VALUES = Array.from({ length: 14 }, (_, index) => index + 1);

function Choice({ label, selected, onPress, accessibilityLabel }) {
  return <Pressable
    accessibilityRole="radio"
    accessibilityLabel={accessibilityLabel}
    accessibilityState={{ selected }}
    onPress={onPress}
    style={({ pressed }) => [styles.choice, selected && styles.selectedChoice, pressed && styles.pressed]}
  ><Text style={[styles.choiceText, selected && styles.selectedText]}>{label}</Text></Pressable>;
}

// Draft design only: no response identity, persistence, scoring engine or NFC dependency.
export function SquareMilePreviewScreen({ onBackPress }) {
  const [overall, setOverall] = useState(null);
  const [indicators, setIndicators] = useState({});
  const [comments, setComments] = useState("");
  const pills = useMemo(() => findFlavourKeywordPills(comments), [comments]);

  if (!__DEV__) return null;

  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
    <Header title="Square Mile · draft" variant="back" onBackPress={onBackPress} />
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <View style={styles.identity}>
        <Text style={typography.text_section_title}>Example coffee</Text>
        <Text style={typography.text_secondary_body}>Washed (Wet)</Text>
        <Text style={styles.caption}>Design preview · entries are not saved</Text>
      </View>
      <View style={styles.section}>
        <Text style={typography.text_section_title}>Overall</Text>
        <View style={styles.overallChoices} accessibilityRole="radiogroup" accessibilityLabel="Overall score, provisional whole-number choices">
          {OVERALL_VALUES.map((value) => <Choice key={value} label={value} selected={overall === value}
            accessibilityLabel={`Overall ${value}`}
            onPress={() => setOverall((current) => current === value ? null : value)} />)}
        </View>
      </View>
      {INDICATORS.map((name) => <View style={styles.indicator} key={name}>
        <Text style={styles.indicatorTitle}>{name}</Text>
        <View style={styles.indicatorChoices} accessibilityRole="radiogroup" accessibilityLabel={name}>
          {INDICATOR_VALUES.map((value) => <Choice key={value} label={value === 1 ? "+1" : value === -1 ? "−1" : "0"}
            selected={indicators[name] === value} accessibilityLabel={`${name} ${value}`}
            onPress={() => setIndicators((current) => ({ ...current, [name]: current[name] === value ? null : value }))} />)}
        </View>
      </View>)}
      <View style={styles.section}>
        <Text style={typography.text_secondary_body}>General comments</Text>
        <NotesInput value={comments} onChangeText={setComments} placeholder="Add general comments..." accessibilityLabel="General comments" />
        <KeywordPillRow pills={pills} />
      </View>
    </ScrollView>
    <View style={styles.footer}>
      <View style={styles.totalRow}><Text style={typography.text_body}>Total score</Text><Text style={typography.text_secondary_metric}>{overall ?? "—"}</Text></View>
      <FullPageButton label="SCAN CUP · PREVIEW" disabled accessibilityLabel="Scan cup unavailable in design preview" style={styles.scanButton} />
    </View>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, gap: spacing.md },
  identity: { backgroundColor: colors.panel, padding: spacing.md, gap: spacing.xs },
  caption: { ...typography.text_secondary_body, color: colors.inkSoft },
  section: { gap: spacing.sm, paddingVertical: spacing.sm },
  overallChoices: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  choice: { minWidth: 44, minHeight: 44, borderRadius: 22, borderWidth: 2, borderColor: colors.ink, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface },
  choiceText: { ...typography.text_body },
  selectedChoice: { backgroundColor: colors.ink },
  selectedText: { color: colors.surface },
  pressed: { opacity: 0.88 },
  indicator: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: spacing.sm, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.quietBorder },
  indicatorTitle: { ...typography.text_body, flexShrink: 1 },
  indicatorChoices: { flexDirection: "row", gap: spacing.xs },
  footer: { borderTopWidth: 1, borderTopColor: colors.quietBorder, padding: spacing.md, paddingBottom: spacing.lg, gap: spacing.md },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scanButton: { backgroundColor: colors.muted },
});
