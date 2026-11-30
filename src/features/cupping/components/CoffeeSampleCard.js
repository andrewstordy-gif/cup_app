import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { AppIcon } from "../../../components/ui/AppIcon";
import { IconButton } from "../../../components/ui/IconButton";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";
import {
  CUPPING_SCORE_FIELDS,
  getSampleDefects,
  getSampleFeedback,
  getSampleFlavourObservations,
} from "../../../data/sessionRepository";
import { EMPTY_SCORES, makeScores } from "../../style-guide/components/SampleCard";
import { normalizeTotalScore, ScoreRow } from "../../style-guide/components/ScoreRow";
import { getProcessLabel } from "../constants/sessionDetails";
import { BEAN_DEFECT_OPTIONS, ROAST_DEFECT_OPTIONS, DEFECT_ICON_NAMES } from "./DefectsSection";
import { DefectPill } from "./DefectPill";
import { KeywordPillRow } from "./KeywordPillRow";
import { ScoreInformation, useScoreInformation } from "./ScoreInformation";
import { cvaCardHeaderPresentation } from "./cvaCardHeaderPresentation";

import { EMPTY_NOTE, noteText, notePinKey, supportedNotes, cvaDrawerNoteGroups } from "./sampleNotePresentation";

const EMPTY_DETAILS = { feedbackRowsByField: null, flavourObservations: [], defects: null };

const FRAGRANCE_AROMA_FIELDS = ["Fragrance", "Aroma"];
const FLAVOUR_FIELDS = ["Flavour", "Aftertaste", "Acidity", "Sweetness", "Mouthfeel", "Overall"];

function getLatestFeedbackEntry(rows) {
  return Array.isArray(rows) && rows.length > 0 ? rows[rows.length - 1] : null;
}

function buildFeedbackStateFromSavedRows(rowsByField = {}) {
  return CUPPING_SCORE_FIELDS.reduce((acc, field) => {
    const latest = getLatestFeedbackEntry(rowsByField[field]);
    acc[field] = {
      score: latest?.score ?? null,
      comments: latest?.comments || "",
    };
    return acc;
  }, {});
}

function getGroupComments(feedback, fields) {
  const firstWithComments = fields.find((field) => String(feedback?.[field]?.comments || "").trim());
  return firstWithComments ? String(feedback?.[firstWithComments]?.comments || "") : "";
}

function getObservationSourceFields(observation) {
  return String(observation?.sourceField || "")
    .split(",")
    .map((field) => field.trim())
    .filter(Boolean);
}

function observationMatchesFields(observation, fields = []) {
  const sourceFields = getObservationSourceFields(observation);
  if (sourceFields.length === 0) {
    return true;
  }

  const fieldSet = new Set((Array.isArray(fields) ? fields : []).map((field) => String(field).trim()));
  return sourceFields.some((field) => fieldSet.has(field));
}

function getLatestDefectEntry(defects) {
  if (defects?.latest) return defects.latest;
  const finalEntries = Array.isArray(defects?.final) ? defects.final : [];
  const nonFinalEntries = Array.isArray(defects?.nonFinal) ? defects.nonFinal : [];
  if (finalEntries.length > 0) {
    return finalEntries[finalEntries.length - 1];
  }
  if (nonFinalEntries.length > 0) {
    return nonFinalEntries[nonFinalEntries.length - 1];
  }
  return null;
}

function getSelectedDefects(defectEntry, options) {
  if (!defectEntry) {
    return [];
  }

  return options.filter((option) => Boolean(defectEntry?.[option.key]));
}

function resolveSampleNumber(sampleNumber, index) {
  const explicitSampleNumber = Number(sampleNumber);
  if (Number.isInteger(explicitSampleNumber) && explicitSampleNumber > 0) {
    return explicitSampleNumber;
  }

  return index + 1;
}

export function CoffeeSampleCard({
  sample,
  index,
  scale = 1,
  onRemove,
  canRemove,
  showRemove = true,
  participantLocalRemoval = false,
  status,
  onOpenSample,
  onEditSample,
  defaultExpanded = false,
  inactive = false,
  sessionId = null,
  refreshKey = null,
  formPin = null,
  detailStatusState = 'loading',
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [detailSnapshot, setDetailSnapshot] = useState(null);
  const pinKey = notePinKey(formPin);
  const noteFields = supportedNotes(formPin, 1, sessionId);
  const supportsDefectNotes = noteFields.some(field => field.id === "defect_description");
  const detailInputs = [pinKey, sessionId, sample.id, status, status?.revision, refreshKey, detailStatusState, expanded, inactive];
  const [storedDetailContext, setStoredDetailContext] = useState({ inputs: detailInputs });
  let detailContext = storedDetailContext;
  if (!detailInputs.every((value, index) => Object.is(value, storedDetailContext.inputs[index]))) {
    // A render-owned identity fences collapse/reopen as well as data revisions.
    // Suppress obsolete details before passive effect cleanup can run.
    detailContext = { inputs: detailInputs };
    setStoredDetailContext(detailContext);
    if (detailSnapshot) setDetailSnapshot(null);
  }
  const canReadDetails = Boolean(expanded && !inactive && sessionId && sample.id && detailStatusState === 'ready');
  const currentDetails = canReadDetails && detailSnapshot?.context === detailContext ? detailSnapshot : null;
  const detailsReady = currentDetails?.state === 'ready';
  const detailData = detailsReady ? currentDetails.data : EMPTY_DETAILS;
  const detailMessage = !sessionId ? 'Saved details unavailable.' : detailStatusState === 'unavailable'
    ? 'Saved details unavailable. Reopen this session to retry.' : currentDetails?.state === 'failed'
    ? 'Saved details unavailable. Close and reopen this card to retry.' : 'Loading saved details…';
  const isComplete = !inactive && Boolean(status?.isComplete);
  const finalScore = inactive ? null : normalizeTotalScore(status?.finalScore);
  const totalScore = finalScore;
  const header = cvaCardHeaderPresentation(sample, status, finalScore, inactive);
  const scoreInformation = useScoreInformation([detailsReady && !inactive && expanded && Boolean(finalScore != null || header.provenance), sessionId, sample.id, status, status?.revision, refreshKey, finalScore, header.provenance, detailContext, currentDetails]);
  const scoresByField = status?.scoresByField || {};
  const hasScoreBreakdown = !inactive && (Boolean(status?.hasAnyFeedback) || Object.keys(scoresByField).length > 0);
  const scoreItems = hasScoreBreakdown
    ? makeScores(CUPPING_SCORE_FIELDS.map((field) => scoresByField[field] ?? null))
    : EMPTY_SCORES;
  const isLocked = isComplete;
  const removeDisabled = inactive || !canRemove || (isLocked && !participantLocalRemoval);
  const displaySampleNumber = sample.sampleCode || resolveSampleNumber(sample.sampleNumber, index);
  const canOpenSample = !inactive && Boolean(sample.cupUUID && typeof onOpenSample === "function");
  const editDisabled = inactive || isLocked || typeof onEditSample !== "function";
  const feedbackState = detailData.feedbackRowsByField
    ? buildFeedbackStateFromSavedRows(detailData.feedbackRowsByField)
    : {};
  const fragranceAromaNotes = getGroupComments(feedbackState, FRAGRANCE_AROMA_FIELDS);
  const flavourNotes = getGroupComments(feedbackState, FLAVOUR_FIELDS);
  const fragranceAromaPills = detailData.flavourObservations.filter((observation) =>
    observationMatchesFields(observation, FRAGRANCE_AROMA_FIELDS)
  );
  const flavourPills = detailData.flavourObservations.filter((observation) =>
    observationMatchesFields(observation, FLAVOUR_FIELDS)
  );
  const latestDefectEntry = getLatestDefectEntry(detailData.defects);
  const defectNotes = typeof latestDefectEntry?.defectDescription === "string" ? latestDefectEntry.defectDescription : "";
  const beanDefects = getSelectedDefects(latestDefectEntry, BEAN_DEFECT_OPTIONS);
  const roastDefects = getSelectedDefects(latestDefectEntry, ROAST_DEFECT_OPTIONS);

  useEffect(() => {
    if (!canReadDetails) return undefined;
    let isCancelled = false;
    const loadExpandedDetails = async () => {
      try {
        const [feedbackRowsByField, flavourObservations, defects] = await Promise.all([
          getSampleFeedback(sample.id),
          getSampleFlavourObservations(sample.id),
          getSampleDefects(sample.id),
        ]);
        if (!isCancelled) setDetailSnapshot({ context: detailContext, state: 'ready', data: {
          feedbackRowsByField: feedbackRowsByField || {},
          flavourObservations: Array.isArray(flavourObservations) ? flavourObservations : [],
          defects,
        } });
      } catch {
        if (!isCancelled) setDetailSnapshot({ context: detailContext, state: 'failed' });
      }
    };
    loadExpandedDetails();
    return () => { isCancelled = true; };
  }, [canReadDetails, detailContext]);

  const handleCollapsedPress = () => {
    if (inactive) return;
    if (canOpenSample) {
      onOpenSample(sample, index);
      return;
    }

    setExpanded((value) => !value);
  };
  const handleEditPress = (event) => {
    event?.stopPropagation?.();
    if (editDisabled) {
      return;
    }
    onEditSample(sample, index);
  };
  const handleRemovePress = (event) => {
    event?.stopPropagation?.();
    onRemove(sample.id);
  };

  return (
    <View style={[styles.card, inactive && { backgroundColor: colors.panel }, { marginTop: 16 * scale }]}>
      <View
        style={[
          styles.collapsedBody,
          {
            paddingHorizontal: 16 * scale,
            paddingTop: 18 * scale,
            paddingBottom: 10 * scale,
            gap: 12 * scale,
          },
        ]}
      >
        <Pressable
          onPress={handleCollapsedPress}
          disabled={inactive}
          accessibilityRole="button"
          accessibilityState={{ disabled: inactive }}
          accessibilityLabel={
            inactive ? `Sample ${displaySampleNumber}${sample.identityHidden ? '' : `, ${sample.coffeeNameOrigin || 'Coffee not set'}, ${getProcessLabel(sample.process) || 'Process not set'}`}. Scan cup to include in your tasting` : canOpenSample ? `Open scoring for sample ${displaySampleNumber}` : `Expand sample ${displaySampleNumber}`
          }
          style={[styles.collapsedMain, { gap: 12 * scale }]}
        >
          <View style={styles.topLine}>
            <View style={[styles.identity, { gap: 8 * scale }]}>
              <Text style={[styles.sampleLabel, inactive && { color: colors.muted }]}>{displaySampleNumber}</Text>
              {onEditSample && !inactive ? (
                <Pressable
                  onPress={handleEditPress}
                  disabled={editDisabled}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit sample ${displaySampleNumber}`}
                  accessibilityState={{ disabled: editDisabled }}
                  hitSlop={8}
                  style={styles.editIconButton}
                >
                  <AntDesign name="edit" size={16} color={editDisabled ? colors.muted : colors.inkSoft} />
                </Pressable>
              ) : null}
            </View>
            <View style={[styles.headerActions, { gap: spacing.sm * scale }]}>
              {header.saved ? <Text style={styles.savedStatus}>Saved</Text> : null}
              {showRemove && !inactive ? <IconButton name="close"
                onPress={handleRemovePress}
                disabled={removeDisabled}
                accessibilityLabel={`Remove sample ${displaySampleNumber}`}
                color={removeDisabled ? colors.muted : colors.inkSoft}
              /> : null}
            </View>
          </View>

          <ScoreRow scores={scoreItems} totalScore={totalScore} scale={scale} rotatedSummary />
          {header.subtitle ? <Text style={styles.summaryLabel}>{header.subtitle}</Text> : null}
          {header.warning ? <Text style={styles.sectionLabel}>{header.warning}</Text> : null}
          {inactive ? <Text style={styles.sectionLabel}>Scan cup to include in your tasting</Text> : null}
          {inactive && !sample.identityHidden ? <View style={styles.fieldBlock}>
            <Text style={styles.sectionValue}>{sample.coffeeNameOrigin || "Coffee not set"}</Text>
            <Text style={styles.sectionLabel}>{getProcessLabel(sample.process) || "Process not set"}</Text>
          </View> : null}
        </Pressable>

        <Pressable
          onPress={() => { if (!inactive) setExpanded((value) => !value); }}
          disabled={inactive}
          accessibilityRole="button"
          accessibilityLabel={expanded ? "Collapse sample" : "Expand sample"}
          accessibilityState={{ expanded: !inactive && expanded, disabled: inactive }}
          style={styles.chevronRow}
          hitSlop={8}
        >
          <AppIcon name={expanded ? "chevron-up" : "chevron-down"} role="icon_navigation" size={22} />
        </Pressable>
      </View>

      {!inactive && expanded ? (
        <>
          <View style={styles.divider} />

          <View
            style={[
              styles.section,
              { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale, gap: 12 * scale },
            ]}
          >
            <View style={styles.fieldBlock}>
              <Text style={styles.sectionLabel}>{sample.identityHidden ? "Sample" : "Coffee Name / Origin"}</Text>
              <Text style={[styles.sectionValue, { marginTop: 2 * scale }]}>
                {sample.coffeeNameOrigin || "Coffee not set"}
              </Text>
            </View>

            <View style={styles.fieldBlock}>
              <Text style={styles.sectionLabel}>Process</Text>
              <Text style={[styles.sectionValue, { marginTop: 2 * scale }]}>
                {sample.identityHidden ? "Hidden during blind cupping" : getProcessLabel(sample.process) || "Process not set"}
              </Text>
            </View>
          </View>

          {!detailsReady ? <View style={[styles.section, { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale }]}>
            <Text style={styles.sectionLabel} accessibilityLiveRegion="polite">{detailMessage}</Text>
          </View> : <>
          <View style={styles.divider} />

          <View
            style={[
              styles.section,
              { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale, gap: 16 * scale },
            ]}
          >
            {status?.canonicalCva ? cvaDrawerNoteGroups(status.noteGroups, noteFields).map(group => <View key={group.key}>
              <Text style={styles.sectionLabel}>{group.label}</Text>
              <View style={[styles.notesBox, { borderRadius: 10 * scale, marginTop: 6 * scale }]}>
                <Text style={styles.notesBoxText}>{noteText(group.notes) || EMPTY_NOTE}</Text>
              </View>
              <KeywordPillRow pills={noteText(group.notes) ? detailData.flavourObservations.filter(observation => observation.sourceField === group.key) : []} scale={scale} style={{ marginTop: spacing.sm * scale }} />
            </View>) : noteFields.some(field => field.id === "affective_notes") ? <><View>
              <Text style={styles.sectionLabel}>Fragrance / Aroma Notes</Text>
              <View style={[styles.notesBox, { borderRadius: 10 * scale, marginTop: 6 * scale }]}>
                <Text style={styles.notesBoxText}>{fragranceAromaNotes || "No notes saved yet."}</Text>
              </View>
              <KeywordPillRow
                pills={noteText(fragranceAromaNotes) ? fragranceAromaPills : []}
                scale={scale}
                style={{ marginTop: 8 * scale }}
              />
            </View>
            <View>
              <Text style={styles.sectionLabel}>Flavour Notes</Text>
              <View style={[styles.notesBox, { borderRadius: 10 * scale, marginTop: 6 * scale }]}>
                <Text style={styles.notesBoxText}>{flavourNotes || "No notes saved yet."}</Text>
              </View>
              <KeywordPillRow pills={noteText(flavourNotes) ? flavourPills : []} scale={scale} style={{ marginTop: 8 * scale }} />
            </View></> : null}
          </View>

          <View style={styles.divider} />

          <View
            style={[
              styles.section,
              { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale, gap: 14 * scale },
            ]}
          >
            <View>
              <Text style={styles.sectionLabel}>Coffee Defects</Text>
              <View style={[styles.defectPillsRow, { gap: 6 * scale, marginTop: 8 * scale }]}>
                {beanDefects.map((defect) => (
                  <DefectPill key={defect.key} icon={DEFECT_ICON_NAMES[defect.key]}
                    label={defect.title.toLowerCase().replace(/^\w/, letter => letter.toUpperCase())} scale={scale} />
                ))}
              </View>
            </View>
            <View>
              <Text style={styles.sectionLabel}>Roast Defects</Text>
              <View style={[styles.defectPillsRow, { gap: 6 * scale, marginTop: 8 * scale }]}>
                {roastDefects.map((defect) => (
                  <DefectPill key={defect.key} icon={DEFECT_ICON_NAMES[defect.key]}
                    label={defect.title.toLowerCase().replace(/^\w/, letter => letter.toUpperCase())} scale={scale} />
                ))}
              </View>
            </View>
          </View>

          {supportsDefectNotes ? <>
            <View style={styles.divider} />
            <View style={[styles.section, { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale }]}>
              <Text style={styles.sectionLabel}>Defect notes</Text>
              <View style={[styles.notesBox, { borderRadius: 10 * scale, marginTop: 6 * scale }]}>
                <Text style={styles.notesBoxText}>{noteText(defectNotes) || EMPTY_NOTE}</Text>
              </View>
            </View>
          </> : null}

          {finalScore != null || header.provenance ? (
            <>
              <View style={styles.divider} />
              <View
                style={[
                  styles.section,
                  { paddingHorizontal: 14 * scale, paddingVertical: 14 * scale },
                ]}
              >
                <ScoreInformation heading="Final Score" paragraphs={[header.provenance]} {...scoreInformation} />
                <Text style={[styles.finalScoreText, { marginTop: 2 * scale }]}>{finalScore == null ? '—' : finalScore.toFixed(2)}</Text>
              </View>
            </>
          ) : null}
          </>}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.quietBorder,
    borderRadius: 14,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  collapsedBody: {},
  collapsedMain: {},
  topLine: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  identity: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerActions: { flexDirection: "row", alignItems: "center" },
  savedStatus: { ...typography.text_secondary_body, color: colors.inkSoft },
  summaryLabel: { ...typography.text_caption, color: colors.inkSoft, letterSpacing: 0, textTransform: "none", textAlign: "right" },
  sampleLabel: {
    ...typography.text_section_title,
    letterSpacing: 0,
  },
  editIconButton: {
    minWidth: 28,
    minHeight: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  removeIconButton: {
    minWidth: 32,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  removeIconButtonDisabled: {
    opacity: 0.6,
  },
  chevronRow: {
    alignItems: "center",
  },
  divider: {
    height: 1,
    backgroundColor: colors.quietBorder,
  },
  section: {},
  sectionLabel: {
    ...typography.text_caption,
    color: colors.inkSoft,
    letterSpacing: 0.3,
  },
  fieldBlock: {
    gap: spacing.xs,
  },
  sectionValue: {
    ...typography.text_body,
    fontSize: 16,
    letterSpacing: 0,
  },
  notesBox: {
    backgroundColor: colors.panel,
    padding: 12,
  },
  notesBoxText: {
    ...typography.text_secondary_body,
    letterSpacing: 0,
  },
  defectPillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  finalScoreText: {
    ...typography.text_secondary_metric,
    fontWeight: "800",
    color: colors.ink,
    letterSpacing: 0.2,
  },
});
