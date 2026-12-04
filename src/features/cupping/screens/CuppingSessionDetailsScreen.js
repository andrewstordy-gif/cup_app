import React, { useEffect, useMemo, useRef, useState } from "react";
import { tagContext as readCodeTagContext, canonicalize } from '../../../data/sampleCodeProfile';
import { BackHandler, Modal, Platform, Pressable, StyleSheet, TextInput, useWindowDimensions, View } from "react-native";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { Header } from "../../../components/ui/Header";
import { ScreenContainer } from "../../../components/layout/ScreenContainer";
import { ScreenFooter, ScreenFooterDual } from "../../../components/ui/ScreenFooter";
import { full_page_button as FullPageButton } from "../../../components/ui/full_page_button";
import { AppIcon } from "../../../components/ui/AppIcon";
import { WarningDialog } from "../../../components/ui/WarningDialog";
import { LocalTastingActions } from '../components/LocalTastingActions';
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { cvaIdentity, formIdentity, isSessionFormReady, UNSUPPORTED_MESSAGE } from "../../forms/sessionFormRoute";
import { typography } from "../../../theme/typography";
import {
  readAndWriteNdefMinimal,
  readAndClearNdefMinimal,
  readNdefMinimal,
} from "../../../services/nfcServiceMinimal";
import {
  NFC_TAG_TYPES,
  classifyNfcTagReadResult,
  getNfcTagIdentifier,
  isSmartCupHardwareTag,
} from "../../../services/nfcTagClassifier";
import { playNfcFailureFeedback } from "../../../services/nfcFailureFeedback";
import { logAppError } from "../../../services/errorLogger";
import { AddCoffeeSampleSheet } from "../components/AddCoffeeSampleSheet";
import { CheckSampleScreen } from "../components/CheckSampleScreen";
import { CheckRemovalDialog } from '../components/CheckRemovalDialog';
import { CoffeeSampleCard } from "../components/CoffeeSampleCard";
import { CustomSquareMileSampleCard } from "../../forms/square-mile/CustomSquareMileSampleCard";
import { LegacySampleCard } from "../../forms/legacy/LegacySampleCard";
import { SessionStatusBadge } from "../../style-guide/components/SessionStatusBadge";
import { SessionTitleSummary } from "../components/SessionTitleSummary";
import { canShowSavedSessionIdentity, projectSavedSessionIdentity, projectSessionDetailsCard } from "./savedSessionIdentity";
import {
  buildCompactSessionMetadata,
  CUP_NUMBER_OPTIONS,
  CUPPING_FORM_OPTIONS,
  createPendingConflictError,
  createSample,
  doesMetadataMatchExpected,
  formatSessionDate,
  formatSessionDisplayId,
  generateSessionUUID,
  getSessionStatusBadgeLabel,
  getSessionTypeLabel,
  getCuppingFormLabel,
  normalizeCuppingModeKey,
  normalizeProcessKey,
  normalizePositiveInteger,
  normalizeSessionTypeKey,
  normalizeCupUuid,
  PENDING_CONFLICT_ERROR,
  resolveCupUUIDFromReadResult,
  SESSION_TYPE_OPTIONS,
} from "../constants/sessionDetails";
import {
  assertSessionReferenceAvailable,
  deleteSessionById,
  removeParticipantSample,
  removeCreatorTastingSample,
  completeLocalTasting,
  findPendingSessionByCupUUID,
  getLocalTastingPresentation,
  getSessionSampleFinalStatus,
  getLegacyResponse,
  getCustomSquareMileResponse,
  saveSessionWithSamples,
  getSessionSetupAccess,
  getSessionLockReadiness,
  lockSessionSetup,
  getPendingSampleAddition,
  stagePendingSampleAddition,
  markPendingSampleAdditionWritten,
  markPendingSampleAdditionVerified,
  commitPendingSampleAddition,
  getVerifiedQuickCuppingHandoff,
  getDraftSampleRemoval,stageDraftSampleRemoval,beginDraftSampleRemovalWrite,
  markDraftSampleRemovalWritten,inspectDraftSampleRemovalRead,commitDraftSampleRemoval,
  observePendingDraftRemovalRead,
  inspectCupReassignment,stageCupReassignment,beginCupReassignmentClear,inspectCupReassignmentClear,
  commitCupReassignmentClear,getCupReassignment,observePendingCupReassignmentRead,cancelStagedCupReassignment,
  inspectDirectCupReassignment,stageDirectCupReassignment,getDirectCupReassignment,
  prepareDirectCupReassignmentWrite,inspectDirectCupReassignmentWrite,commitDirectCupReassignment,cancelDirectCupReassignment,abandonUnverifiedDirectCupReassignment,
} from "../../../data/sessionRepository";
import {read as readDirectCupEnvelope,blank as isBlankDirectCupEnvelope} from "../../../data/directCupOldEnvelope";
import {logReassignmentProbe} from '../../../utils/reassignmentProbe';

const RECOVERED_SMART_CUP_TEXT3 = {
  triggerTemp: 40,
  maxStartTemp: 93,
  brewTime: 240,
  maxCupTemp: 70,
  maxTime: 3600,
  ledBrightness: 100,
};

// Only a warning decision, never saved-record identity or host authority.
function setupWarningSnapshot(input, pin) {
  return {
    cuppingForm: input.cuppingForm,
    cuppingMode: input.cuppingForm === 2 ? "open" : null,
    formKey: pin?.formKey ?? pin?.form_key,
    formVersion: pin?.formVersion ?? pin?.form_version,
    formHash: pin?.formHash ?? pin?.form_hash,
    samples: (input.samples || []).filter(sample => sample.cupUUID).map(sample => ({
      cuppingForm: sample.cuppingForm,
      cuppingMode: sample.cuppingMode,
    })),
  };
}

function SessionTypeDropdown({ anchorRect, selected, onSelect, onDismiss, scale }) {
  if (!anchorRect) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onDismiss}>
      <Pressable style={styles.dropdownBackdrop} onPress={onDismiss} />
      <View
        style={[
          styles.dropdownMenu,
          { top: anchorRect.y + anchorRect.height, left: anchorRect.x, width: anchorRect.width },
        ]}
      >
        {SESSION_TYPE_OPTIONS.map((option, index) => (
          <Pressable
            key={option.key}
            onPress={() => {
              onSelect(String(option.key));
              onDismiss();
            }}
            style={[
              styles.dropdownOption,
              { paddingVertical: 14 * scale },
              index < SESSION_TYPE_OPTIONS.length - 1 && styles.dropdownOptionBorder,
              normalizeSessionTypeKey(selected) === option.key && styles.dropdownOptionSelected,
            ]}
            accessibilityRole="menuitem"
            accessibilityLabel={option.label}
          >
            <Text
              style={[
                styles.dropdownOptionText,
                normalizeSessionTypeKey(selected) === option.key && styles.dropdownOptionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </Modal>
  );
}

function SessionFormDropdown({ anchorRect, selected, onSelect, onDismiss, scale }) {
  if (!anchorRect) return null;
  return (
    <Modal visible transparent animationType="none" onRequestClose={onDismiss}>
      <Pressable style={styles.dropdownBackdrop} onPress={onDismiss} />
      <View style={[styles.dropdownMenu, { top: anchorRect.y + anchorRect.height, left: anchorRect.x, width: anchorRect.width }]}>
        {CUPPING_FORM_OPTIONS.map((option, index) => (
          <Pressable key={option.key} onPress={() => { onSelect(option.key); onDismiss(); }}
            accessibilityRole="menuitem" accessibilityLabel={option.label}
            style={[styles.dropdownOption, { paddingVertical: 14 * scale }, index < CUPPING_FORM_OPTIONS.length - 1 && styles.dropdownOptionBorder, selected === option.key && styles.dropdownOptionSelected]}>
            <Text style={[styles.dropdownOptionText, selected === option.key && styles.dropdownOptionTextSelected]}>{option.label}</Text>
          </Pressable>
        ))}
      </View>
    </Modal>
  );
}

function canRepairSmartCupNdefShape(tagClassification) {
  return (
    tagClassification.type === NFC_TAG_TYPES.NTAG_CUP ||
    tagClassification.type === NFC_TAG_TYPES.GENERIC_NDEF_TAG ||
    tagClassification.type === NFC_TAG_TYPES.EMPTY_TAG
  );
}

function buildRecoveredSmartCupText2(tag) {
  return {
    u: getNfcTagIdentifier(tag),
    t: 0,
    m: 0,
    b: 0,
  };
}

export function CuppingSessionDetailsScreen({
  onBackPress,
  onSaveSuccess,
  onLocalTastingRemovalStart,
  onOpenSample,
  onScanCupForAssessment,
  quickStartSessionTypeKey,
  onQuickStartSampleReady,
  sessionId = null,
}) {
  const { width, fontScale } = useWindowDimensions();
  const scale = Math.min(Math.max(width / 616, 0.58), 1.05);
  const [sessionUUID, setSessionUUID] = useState("");
  const [sessionDisplayId, setSessionDisplayId] = useState("");
  const savedSessionIdRef = useRef(sessionId);
  const [sessionDate, setSessionDate] = useState(() => formatSessionDate(new Date()));
  const [sessionName, setSessionName] = useState("");
  const [sessionType, setSessionType] = useState(null);
  const [samplesInSession, setSamplesInSession] = useState("");
  const [sessionStatus, setSessionStatus] = useState("pending");
  const sessionTypeRowRef = useRef(null);
  const sessionFormRowRef = useRef(null);
  const [sessionTypeAnchor, setSessionTypeAnchor] = useState(null);
  const [sessionFormAnchor, setSessionFormAnchor] = useState(null);

  const [samples, setSamples] = useState([]);
  const [participantRemoval, setParticipantRemoval] = useState(null);
  const participantRemovalRef = useRef(null);
  const participantRemovalBusyRef = useRef(null);
  const [isRemovingParticipantSample, setIsRemovingParticipantSample] = useState(false);

  const [isAddSheetVisible, setIsAddSheetVisible] = useState(false);
  const [sheetCoffeeNameOrigin, setSheetCoffeeNameOrigin] = useState("");
  const [sheetProcess, setSheetProcess] = useState("");
  const [sheetCupNumber, setSheetCupNumber] = useState(5);
  const [isSheetCupNumberDefault, setIsSheetCupNumberDefault] = useState(true);
  const [sessionForm, setSessionForm] = useState(() => sessionId || !quickStartSessionTypeKey ? null : cvaIdentity());
  const [sessionMode, setSessionMode] = useState(null);
  const [savedOpenEvidence, setSavedOpenEvidence] = useState(null);
  const [setupAccess, setSetupAccess] = useState(null);
  const [tastingPresentation, setTastingPresentation] = useState(null);
  const [presentationRevision, setPresentationRevision] = useState(0);
  const [lockReadiness, setLockReadiness] = useState(null);
  const [lockConfirmation, setLockConfirmation] = useState(null);
  const [isLockingSession, setIsLockingSession] = useState(false);
  const lockOperationRef = useRef(null);
  const ownsSavedSetup = setupAccess?.sessionId === sessionId && setupAccess.canManageSetup;
  const [sheetCuppingMode, setSheetCuppingMode] = useState("blind");
  const [isSheetCuppingModeDefault, setIsSheetCuppingModeDefault] = useState(true);
  const [sheetErrors, setSheetErrors] = useState({});
  const [editingSampleId, setEditingSampleId] = useState(null);
  const [scanStatusMessage, setScanStatusMessage] = useState("");
  const [isNfcWriting, setIsNfcWriting] = useState(false);
  const [verifyingSampleId, setVerifyingSampleId] = useState(null);
  const [rewritingSampleId, setRewritingSampleId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const saveOperationRef = useRef(null);
  const setupEpochRef = useRef(0);
  const setupContinuationRef = useRef(false);
  const savedSetupSnapshotRef = useRef(null);
  const savedSetupInputKeyRef = useRef(null);
  const currentSetupInputKeyRef = useRef(null);
  const pendingSetupExitRef = useRef(null);
  const [setupExitMessage, setSetupExitMessage] = useState("");
  const [isSessionDirty, setIsSessionDirty] = useState(false);
  const [isCompletingSession, setIsCompletingSession] = useState(false);
  const creatorCompletionOperationRef = useRef(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [overwriteDialogMessage, setOverwriteDialogMessage] = useState("");
  const [isOverwriteDialogVisible, setIsOverwriteDialogVisible] = useState(false);
  const [cupBlockedMessage, setCupBlockedMessage] = useState("");
  const [completeSessionMessage, setCompleteSessionMessage] = useState("");
  const [isCompleteSessionDialogVisible, setIsCompleteSessionDialogVisible] = useState(false);
  const completionBusyRef = useRef(null);
  const [isDeleteDialogVisible, setIsDeleteDialogVisible] = useState(false);
  const [sampleStatusById, setSampleStatusById] = useState({});
  const [sampleStatusContext, setSampleStatusContext] = useState(null);
  const [storedStatusRequestContext, setStoredStatusRequestContext] = useState(null);
  const activeDetailsLoadRef = useRef(null);
  const [readyDetailsLoad, setReadyDetailsLoad] = useState(null);
  const [checkingSampleId, setCheckingSampleId] = useState(null);
  const [checkSampleStatus, setCheckSampleStatus] = useState("pending");
  const [isCheckingCup, setIsCheckingCup] = useState(false);
  const quickStartAddSheetOpenedRef = useRef(false);
  const pendingQuickStartReadyRef = useRef(null);
  const pendingVerifiedQuickStartRef = useRef(null);
  const pendingCheckSampleOverridesRef = useRef({});
  const pendingAdditionRef = useRef(null);
  const verifiedObservationRef = useRef(null);
  const pendingAdditionBusyRef = useRef(null);
  const draftRemovalRef=useRef(null);
  const draftRemovalBusyRef=useRef(null);
  const draftRemovalDialogRef=useRef(null);
  const [draftRemoval,setDraftRemoval]=useState(null);
  const [draftRemovalDialog,setDraftRemovalDialog]=useState(null);
  const [isRemovingDraftSample,setIsRemovingDraftSample]=useState(false);
  const draftRemovalRenderEpoch=setupEpochRef.current;
  const cupReassignmentRef=useRef(null),cupReassignmentBusyRef=useRef(null),cupReassignmentPromptRef=useRef(null),cupReassignmentDialogRef=useRef(null);
  const cupReassignmentLaunchRef=useRef(null);
  const [cupReassignmentLaunch,setCupReassignmentLaunch]=useState(null);
  const [cupReassignment,setCupReassignment]=useState(null),[cupReassignmentPrompt,setCupReassignmentPrompt]=useState(null),[cupReassignmentDialog,setCupReassignmentDialog]=useState(null),[isReassigningCup,setIsReassigningCup]=useState(false);
  const cupReassignmentRenderEpoch=setupEpochRef.current;
  const reopenPendingDrawerRef = useRef(false);
  const [pendingSaveError, setPendingSaveError] = useState("");
  const quickStartSessionTypeValue = normalizeSessionTypeKey(quickStartSessionTypeKey);
  const isQuickStartSession = !sessionId && Boolean(quickStartSessionTypeValue);
  const sampleIdsKey = useMemo(
    () => samples.map((sample) => sample.id).join("|"),
    [samples]
  );
  const currentDetailsLoad = readyDetailsLoad &&
    activeDetailsLoadRef.current === readyDetailsLoad && readyDetailsLoad.sessionId === sessionId &&
    readyDetailsLoad.presentationRevision === presentationRevision &&
    readyDetailsLoad.quickStartSessionTypeValue === quickStartSessionTypeValue ? readyDetailsLoad : null;
  let statusRequestContext = storedStatusRequestContext;
  if (!statusRequestContext || statusRequestContext.sessionId !== sessionId ||
      statusRequestContext.sampleIdsKey !== sampleIdsKey || statusRequestContext.presentationRevision !== presentationRevision ||
      statusRequestContext.loadToken !== currentDetailsLoad) {
    statusRequestContext = { sessionId, sampleIdsKey, presentationRevision, loadToken: currentDetailsLoad };
    setStoredStatusRequestContext(statusRequestContext);
  }
  const cvaDetailStatusState = !sessionId ? 'unavailable' :
    currentDetailsLoad && sampleStatusContext?.loadToken === currentDetailsLoad &&
    sampleStatusContext?.requestContext === statusRequestContext &&
    sampleStatusContext?.sessionId === sessionId && sampleStatusContext?.sampleIdsKey === sampleIdsKey &&
    sampleStatusContext?.presentationRevision === presentationRevision &&
    (sampleStatusContext.failed || sampleStatusContext.statusMap === sampleStatusById)
      ? sampleStatusContext.failed ? 'unavailable' : 'ready' : 'loading';
  const isSessionComplete = sessionStatus === "complete";
  const visibleIdentity = useMemo(() => tastingPresentation?.session?.id === sessionId ? {
    identityHidden: tastingPresentation.identityHidden,
    sessionName,
    sessionType: getSessionTypeLabel(sessionType),
    sessionDate,
    samples,
  } : projectSavedSessionIdentity({
    cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
    formKey: sessionForm?.formKey,
    formVersion: sessionForm?.formVersion,
    formHash: sessionForm?.formHash,
    cuppingMode: sessionMode,
    sessionName,
    sessionType,
    sessionDate,
    samples,
  }, { allowOpen: savedOpenEvidence?.sessionId === sessionId && savedOpenEvidence.allowOpen }),
  [sessionForm, sessionMode, sessionName, sessionType, sessionDate, samples, savedOpenEvidence, sessionId, tastingPresentation]);
  const hideSavedIdentity = Boolean(sessionId) && visibleIdentity.identityHidden;
  const sessionStatusBadgeLabel = getSessionStatusBadgeLabel({
    status: isSessionDirty ? 'new' : sessionStatus,
    sessionId,
    tastingPresentation,
    samples,
    sampleStatusById,
    isSessionComplete: isSessionComplete && tastingPresentation?.session?.id === sessionId,
  });
  const canCompleteSession = sessionStatusBadgeLabel === "In Progress";
  const usesActiveCompletion = Boolean(sessionId && tastingPresentation?.session?.id === sessionId && tastingPresentation.tasting?.activeSelection);

  useEffect(() => {
    setupEpochRef.current += 1;
    cupReassignmentLaunchRef.current=null;setCupReassignmentLaunch(null);
    cupReassignmentRef.current=null;cupReassignmentBusyRef.current=null;cupReassignmentPromptRef.current=null;cupReassignmentDialogRef.current=null;
    setCupReassignment(null);setCupReassignmentPrompt(null);setCupReassignmentDialog(null);setIsReassigningCup(false);
    draftRemovalRef.current=null;
    draftRemovalBusyRef.current=null;
    draftRemovalDialogRef.current=null;
    setDraftRemoval(null);setDraftRemovalDialog(null);setIsRemovingDraftSample(false);
    if (pendingAdditionBusyRef.current) pendingAdditionBusyRef.current.cancelled = true;
    pendingAdditionRef.current = null;
    pendingVerifiedQuickStartRef.current = null;
    reopenPendingDrawerRef.current = false;
    setPendingSaveError("");
    setupContinuationRef.current = false;
    savedSetupSnapshotRef.current = null;
    savedSetupInputKeyRef.current = null;
    pendingSetupExitRef.current = null;
    saveOperationRef.current = null;
    completionBusyRef.current = null;
    creatorCompletionOperationRef.current = null;
    lockOperationRef.current = null;
    setLockReadiness(null);
    setLockConfirmation(null);
    setIsLockingSession(false);
    participantRemovalRef.current = null;
    setParticipantRemoval(null);
    setIsRemovingParticipantSample(false);
    setSetupExitMessage("");
    setIsSaving(false);
    setIsCompletingSession(false);
    return () => {
      setupEpochRef.current += 1;
      cupReassignmentLaunchRef.current=null;
      if (pendingAdditionBusyRef.current) pendingAdditionBusyRef.current.cancelled = true;
      pendingVerifiedQuickStartRef.current = null;
      pendingSetupExitRef.current = null;
      saveOperationRef.current = null;
      completionBusyRef.current = null;
      creatorCompletionOperationRef.current = null;
      lockOperationRef.current = null;
    };
  }, [sessionId, quickStartSessionTypeValue]);

  const requestSetupExit = (action) => {
    const pendingSetupWork = cupReassignmentBusyRef.current || draftRemovalBusyRef.current || lockOperationRef.current || saveOperationRef.current || pendingAdditionBusyRef.current || isNfcWriting || isCheckingCup ||
      isCompletingSession || isDeleting || participantRemovalBusyRef.current || isRemovingParticipantSample || verifyingSampleId || rewritingSampleId;
    if (!setupContinuationRef.current && !pendingSetupWork && !isSessionDirty) return action?.();
    if (pendingSetupWork) {
      setScanStatusMessage("Please wait for saving or cup setup to finish before leaving.");
      return;
    }
    const hasUnsavedSetupChanges = savedSetupInputKeyRef.current !== null
      ? savedSetupInputKeyRef.current !== currentSetupInputKeyRef.current : isSessionDirty;
    if (hasUnsavedSetupChanges) {
      pendingSetupExitRef.current = { action, epoch: setupEpochRef.current };
      setSetupExitMessage("Saved records will remain. Changes since your last Save will not be retained. Stay to finish setup?");
      return;
    }
    return action?.();
  };
  const stayInSetup = () => {
    pendingSetupExitRef.current = null;
    setSetupExitMessage("");
  };
  const leaveSetup = () => {
    if (lockOperationRef.current || saveOperationRef.current || pendingAdditionBusyRef.current || isNfcWriting || isCheckingCup ||
        isCompletingSession || isDeleting || verifyingSampleId || rewritingSampleId) return;
    const pending = pendingSetupExitRef.current;
    stayInSetup();
    if (pending?.epoch === setupEpochRef.current) pending.action?.();
  };

  useEffect(() => {
    const ready = pendingVerifiedQuickStartRef.current;
    if (!ready || !ready.isCurrent?.() || isCheckingCup || pendingAdditionBusyRef.current || !samples.some(sample => sample.id === ready.sample.id)) return;
    pendingVerifiedQuickStartRef.current = null;
    requestSetupExit(() => { if(ready.isCurrent()) return onQuickStartSampleReady?.(ready); });
  }, [samples, isCheckingCup, requestSetupExit, onQuickStartSampleReady]);

  useEffect(() => {
    if (!isLockingSession && !setupContinuationRef.current && !saveOperationRef.current?.protectSetup && !isSessionDirty) return undefined;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      requestSetupExit(onBackPress);
      return true;
    });
    return () => subscription.remove();
  }, [requestSetupExit, onBackPress, isLockingSession]);

  useEffect(() => {
    let isCancelled = false;

    const loadToken = { sessionId, presentationRevision, quickStartSessionTypeValue };
    activeDetailsLoadRef.current = loadToken;
    setReadyDetailsLoad(null);

    const loadSessionForEditing = async () => {
      setSetupAccess(null);
      setTastingPresentation(null);
      setSamples([]);
      setIsAddSheetVisible(false);
      setEditingSampleId(null);
      setSheetCoffeeNameOrigin('');
      setSheetProcess('');
      if (!sessionId) {
        let nextSessionUUID;
        try {
          nextSessionUUID = generateSessionUUID();
        } catch (error) {
          if (!isCancelled) {
            setSessionUUID("");
            setSessionDisplayId("");
            setScanStatusMessage(error?.message || "Secure session reference is unavailable.");
          }
          return;
        }
        if (isCancelled) {
          return;
        }

        savedSessionIdRef.current = null;
        setSessionUUID(nextSessionUUID);
        setSessionDisplayId(formatSessionDisplayId(nextSessionUUID));
        setSessionDate(formatSessionDate(new Date()));
        setSessionName("");
        setSessionType(quickStartSessionTypeValue ? String(quickStartSessionTypeValue) : null);
        setSamplesInSession("");
        setSessionStatus("new");
        setSessionForm(quickStartSessionTypeValue ? cvaIdentity() : null);
        setSessionMode(null);
        setSavedOpenEvidence(null);
        setSamples([]);
        setIsSessionDirty(false);
        setSessionTypeAnchor(null);
        setScanStatusMessage("");
        quickStartAddSheetOpenedRef.current = false;
        return;
      }

      try {
        const presentation = await getLocalTastingPresentation(sessionId, { purpose: 'setup' });
        const access = presentation.tasting;
        const loaded = presentation.session;
        if (!loaded || isCancelled) {
          return;
        }

        const loadedUuid = loaded.sessionUUID || loaded.id || generateSessionUUID();
        savedSessionIdRef.current = loaded.id;
        setSetupAccess({ sessionId, ...access });
        setTastingPresentation(presentation);
        setSessionUUID(loadedUuid);
        setSessionDisplayId(loaded.sessionDisplayId || formatSessionDisplayId(loadedUuid));
        setSessionDate(loaded.sessionDate ?? "");
        setSessionName(loaded.sessionName || "");
        setSessionType(loaded.sessionType ?? null);
        setSamplesInSession(String(loaded.samplesInSession || ""));
        setSessionStatus(loaded.status || "pending");
        setSessionForm({
          loadedSessionId: loaded.id,
          cuppingForm: loaded.cuppingForm,
          formKey: loaded.formKey,
          formVersion: loaded.formVersion,
          formHash: loaded.formHash,
          formLocked: Number(loaded.formLocked) === 1,
        });
        setSessionMode(loaded.cuppingMode || null);
        setSavedOpenEvidence({ sessionId, allowOpen: canShowSavedSessionIdentity(loaded) });
        setIsSessionDirty(false);
        setSamples(
          (loaded.samples || []).map((sample) =>
            ({
              ...createSample({
                id: sample.id,
                coffeeNameOrigin: sample.coffeeNameOrigin,
                process: sample.process,
                cupUUID: sample.cupUUID,
                cupNumber: sample.cupNumber,
                cuppingForm: sample.cuppingForm,
                sampleNumber: sample.sampleNumber,
                sampleCode: sample.sampleCode,
                verificationStatus: sample.verificationStatus,
              }),
              cuppingMode: normalizeCuppingModeKey(sample.cuppingMode),
              identityHidden: sample.identityHidden,
              tastingActive: sample.tastingActive,
              localRemoval: sample.localRemoval,
            })
          )
        );
        setSessionTypeAnchor(null);
        if (access.canManageSetup) {
          const reassigning=await getDirectCupReassignment({destinationId:loaded.id,isCurrent:()=>!isCancelled})||await getCupReassignment({destinationId:loaded.id,isCurrent:()=>!isCancelled});
          if(isCancelled)return;
          cupReassignmentRef.current=reassigning;setCupReassignment(reassigning);
          if(reassigning)restoreCupReassignmentFields(reassigning);
          const removing=reassigning?null:await getDraftSampleRemoval(loaded.id);
          if(isCancelled)return;
          draftRemovalRef.current=removing;setDraftRemoval(removing);
          const pending = removing||reassigning?null:await getPendingSampleAddition(loaded.id);
          if (isCancelled) return;
          if (pending) {
            pendingAdditionRef.current = pending;
            restorePendingAdditionFields(pending);
            setIsSessionDirty(true);
          }
        }
        setScanStatusMessage("");
        if (!isCancelled && loaded.id === sessionId && activeDetailsLoadRef.current === loadToken) {
          setReadyDetailsLoad(loadToken);
        }
      } catch (error) {
        void logAppError({
          screen: "CuppingSessionDetails",
          route: "Cupping Session Details",
          flow: "load_session",
          friendlyMessage: "Failed to load session.",
          error: new Error("Failed to load session."),
        });
        if (!isCancelled) {
          setSetupAccess({ sessionId, canManageSetup: false, failed: true });
          setScanStatusMessage("Failed to load session.");
        }
      }
    };

    loadSessionForEditing();

    return () => {
      isCancelled = true;
      if (activeDetailsLoadRef.current === loadToken) activeDetailsLoadRef.current = null;
    };
  }, [sessionId, quickStartSessionTypeValue, presentationRevision]);

  useEffect(() => {
    let isCancelled = false;

    const loadSampleStatuses = async () => {
      if (!sessionId) {
        setSampleStatusById({});
        setSampleStatusContext(null);
        return;
      }

      if (!currentDetailsLoad || activeDetailsLoadRef.current !== currentDetailsLoad) return;

      try {
        const statusMap = await getSessionSampleFinalStatus(sessionId);
        if (!isCancelled && activeDetailsLoadRef.current === currentDetailsLoad) {
          const currentStatuses = statusMap || {};
          setSampleStatusById(currentStatuses);
          setSampleStatusContext({ sessionId, sampleIdsKey, presentationRevision, requestContext: statusRequestContext, loadToken: currentDetailsLoad, statusMap: currentStatuses });
        }
      } catch (error) {
        void logAppError({
          screen: "CuppingSessionDetails",
          route: "Cupping Session Details",
          flow: "load_sample_statuses",
          friendlyMessage: "Could not load sample completion status.",
          error: new Error("Could not load sample completion status."),
        });
        if (!isCancelled && activeDetailsLoadRef.current === currentDetailsLoad) {
          setSampleStatusContext({ sessionId, sampleIdsKey, presentationRevision, requestContext: statusRequestContext, loadToken: currentDetailsLoad, failed: true });
          setScanStatusMessage("Could not load sample completion status.");
        }
      }
    };

    loadSampleStatuses();

    return () => {
      isCancelled = true;
    };
  }, [sessionId, sampleIdsKey, presentationRevision, statusRequestContext, currentDetailsLoad]);

  const formState = useMemo(
    () => ({
      sessionUUID,
      sessionDisplayId,
      sessionDate,
      sessionName,
      sessionType,
      samplesInSession,
      status: sessionStatus,
      cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
      cuppingMode: sessionMode,
      samples,
    }),
    [
      sessionUUID,
      sessionDisplayId,
      sessionDate,
      sessionName,
      sessionType,
      samplesInSession,
      sessionStatus,
      sessionForm,
      sessionMode,
      samples,
    ]
  );
  currentSetupInputKeyRef.current = JSON.stringify(formState);
  const isSessionLocked = samples.length > 0 || Boolean(sessionForm?.formLocked) || Boolean(pendingAdditionRef.current);
  const selectedForm = sessionForm?.cuppingForm ?? sessionForm?.f;
  const isLegacy = selectedForm === 2;
  const isCustom = selectedForm === 3;
  const isSessionFormSupported = isSessionFormReady(sessionId, sessionForm) && (!isLegacy || sessionMode === 'open') && (selectedForm!==3 || !samples.length && sessionMode == null && !sessionForm?.formLocked || ['open','blind'].includes(sessionMode) && samples.every(sample=>sample.cuppingMode===sessionMode));
  const isSessionFormLoading = Boolean(sessionId) && sessionForm?.loadedSessionId !== sessionId;
  const canEditSessionSetup = !cupReassignment && !isReassigningCup && !draftRemoval && !isRemovingDraftSample && (!sessionId || (isSessionFormSupported && ownsSavedSetup));
  const canRestartUnverifiedDirectAddition = Boolean(isAddSheetVisible && isSessionFormSupported && sessionStatus === 'new' &&
    cupReassignment?.purpose === 'direct' && cupReassignment.phase !== 'write_verified' &&
    savedSessionIdRef.current === cupReassignment.destinationId &&
    (sessionId ? ownsSavedSetup && sessionId === cupReassignment.destinationId : sessionUUID === cupReassignment.destinationId) &&
    !isReassigningCup && !draftRemoval && !isRemovingDraftSample);
  const canSelectSessionForm = !isSessionLocked && !isQuickStartSession && canEditSessionSetup;
  const lockInputKey = currentSetupInputKeyRef.current;
  const canLockSession = Boolean(sessionId && savedSessionIdRef.current === sessionId && !isQuickStartSession &&
    !draftRemoval && !isRemovingDraftSample &&
    sessionStatus === 'new' && ownsSavedSetup && isSessionFormSupported && !isSessionDirty && samples.length &&
    !isSaving && !isLockingSession && !isNfcWriting && !isCheckingCup && !isAddSheetVisible &&
    !isCompletingSession && !isDeleting && !isRemovingParticipantSample &&
    !verifyingSampleId && !rewritingSampleId && !pendingAdditionRef.current && !pendingAdditionBusyRef.current &&
    lockReadiness?.sessionId === sessionId && lockReadiness.inputKey === lockInputKey);

  useEffect(() => {
    let cancelled = false;
    setLockReadiness(null);
    if (sessionId && !isQuickStartSession && sessionStatus === 'new' && ownsSavedSetup &&
        isSessionFormSupported && !isSessionDirty && samples.length && !isSaving && !isNfcWriting &&
        !isCheckingCup && !pendingAdditionRef.current && !pendingAdditionBusyRef.current) {
      const epoch = setupEpochRef.current;
      getSessionLockReadiness(sessionId).then(ready => {
        if (!cancelled && epoch === setupEpochRef.current && currentSetupInputKeyRef.current === lockInputKey)
          setLockReadiness({ ...ready, inputKey: lockInputKey, epoch });
      }).catch(() => { /* unavailable or unfinished drafts stay disabled */ });
    }
    return () => { cancelled = true; };
  }, [sessionId, isQuickStartSession, sessionStatus, ownsSavedSetup, isSessionFormSupported, isSessionDirty,
    lockInputKey, isSaving, isNfcWriting, isCheckingCup, presentationRevision]);

  const handleRequestLockSession = () => {
    if (!canLockSession || lockOperationRef.current || saveOperationRef.current) return;
    setLockConfirmation(lockReadiness);
  };
  const handleConfirmLockSession = async () => {
    const request = lockConfirmation;
    if (!request || !canLockSession || request.sessionId !== sessionId || request.epoch !== setupEpochRef.current ||
        request.inputKey !== currentSetupInputKeyRef.current || lockOperationRef.current || saveOperationRef.current) return;
    lockOperationRef.current = request;
    setIsLockingSession(true);
    setLockConfirmation(null);
    try {
      await lockSessionSetup({ sessionId: request.sessionId, expectedSnapshot: request.snapshot });
      if (request.epoch !== setupEpochRef.current) return;
      setLockReadiness(null);
      setSetupAccess(previous => ({ ...previous, sessionId: request.sessionId, canManageSetup: false }));
      setPresentationRevision(value => value + 1);
    } catch (error) {
      if (request.epoch === setupEpochRef.current) setScanStatusMessage(error?.message || 'Session could not be locked. Reopen it and try again.');
    } finally {
      if (lockOperationRef.current === request) {
        lockOperationRef.current = null;
        setIsLockingSession(false);
      }
    }
  };

  const openSessionFormMenu = () => {
    if (!canSelectSessionForm) return;
    sessionFormRowRef.current?.measure((x, y, w, h, pageX, pageY) => {
      setSessionFormAnchor({ x: pageX, y: pageY, width: w, height: h });
    });
  };
  const selectSessionForm = (f) => {
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (!canSelectSessionForm) return;
    const pin = formIdentity(f);
    setSessionForm(sessionId ? { loadedSessionId: sessionId, cuppingForm: f, formKey: pin.form_key, formVersion: pin.form_version, formHash: pin.form_hash } : pin);
    setSessionMode(f === 2 ? 'open' : null);
    setScanStatusMessage(f === 2 ? 'Legacy currently supports Open Cupping only. Blind tasting is not yet available in this prototype.' : '');
    setIsSessionDirty(true);
  };

  const openSessionTypeMenu = () => {
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (isSessionLocked || !canEditSessionSetup) {
      return;
    }

    sessionTypeRowRef.current?.measure((x, y, w, h, pageX, pageY) => {
      setSessionTypeAnchor({ x: pageX, y: pageY, width: w, height: h });
    });
  };

  const handleUpdateSample = (sampleId, field, value) => {
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current) return;
    if (!canEditSessionSetup) return;
    setIsSessionDirty(true);
    setSamples((prev) =>
      prev.map((sample) => {
        if (sample.id !== sampleId) {
          return sample;
        }
        if (sampleStatusById?.[sample.id]?.isComplete) {
          return sample;
        }
        return { ...sample, [field]: value };
      })
    );
  };

  const handleRemoveSample = (sampleId) => {
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current || creatorCompletionOperationRef.current) return;
    const permission = samples.find(sample=>sample.id===sampleId)?.localRemoval;
    if (permission?.canRemove && permission.removalToken && !participantRemovalBusyRef.current && savedSessionIdRef.current === sessionId && tastingPresentation?.session?.id === sessionId) {
      const candidate = { sessionId, sampleId, token:permission.removalToken, label:permission.label, kind:permission.kind, epoch:setupEpochRef.current };
      participantRemovalRef.current = candidate;
      setParticipantRemoval(candidate);
      return;
    }
    if (!canEditSessionSetup) return;
    setIsSessionDirty(true);
    setSamples((prev) => prev.filter((sample) => sample.id !== sampleId));
  };

  const dismissParticipantRemoval = (expected = participantRemovalRef.current, settled = false) => {
    if (participantRemovalRef.current !== expected || participantRemovalBusyRef.current && !settled) return;
    participantRemovalRef.current = null;
    setParticipantRemoval(null);
  };

  const handleCompleteCreatorTasting = async () => {
    if (!usesActiveCompletion || !tastingPresentation?.tasting?.canComplete || creatorCompletionOperationRef.current ||
        isSessionDirty || isSaving || isNfcWriting || isRemovingParticipantSample || participantRemovalRef.current || lockOperationRef.current) return;
    const operation={sessionId,token:tastingPresentation.tasting.contextToken,epoch:setupEpochRef.current};
    creatorCompletionOperationRef.current=operation;setIsCompletingSession(true);
    const current=()=>creatorCompletionOperationRef.current===operation && setupEpochRef.current===operation.epoch && savedSessionIdRef.current===operation.sessionId;
    try {
      const result=await completeLocalTasting(operation.sessionId,{expectedContextToken:operation.token});
      if (!current()) return;
      if (result.status!=='complete') {
        const codes=(result.incompleteSamples||[]).map(item=>item.label).filter(code=>/^[A-Z0-9]{2}$/.test(code));
        setCompleteSessionMessage(`Finish and save the required scores${codes.length ? ` for ${codes.join(', ')}` : ''} before completing the session.`);
        setIsCompleteSessionDialogVisible(true);return;
      }
      const presentation=await getLocalTastingPresentation(operation.sessionId,{purpose:'tasting'});
      if (!current() || presentation.tasting.contextToken!==operation.token || !presentation.tasting.completed) return;
      setTastingPresentation(presentation);setSamples(presentation.session.samples);setSessionStatus(presentation.session.status);
      setSetupAccess({sessionId:operation.sessionId,...presentation.tasting});setPresentationRevision(value=>value+1);
    } catch {
      if (current()) {setCompleteSessionMessage('The saved tasting changed. Reopen the session and try again.');setIsCompleteSessionDialogVisible(true);}
    } finally {
      if (creatorCompletionOperationRef.current===operation) {creatorCompletionOperationRef.current=null;if(setupEpochRef.current===operation.epoch)setIsCompletingSession(false);}
    }
  };
  const confirmParticipantRemoval = async (expected = participantRemovalRef.current) => {
    const candidate = participantRemovalRef.current;
    if (!candidate || candidate !== expected || participantRemovalBusyRef.current || candidate.sessionId !== sessionId || savedSessionIdRef.current !== sessionId || candidate.epoch !== setupEpochRef.current) return;
    participantRemovalBusyRef.current = candidate;
    setIsRemovingParticipantSample(true);
    const finishRemoval = candidate.kind === 'creator-tasting' || candidate.kind === 'participant-tasting' ? onLocalTastingRemovalStart?.(candidate.sessionId,candidate.sampleId) : null;
    try {
      const remove = candidate.kind === 'creator-tasting' ? removeCreatorTastingSample : removeParticipantSample;
      const result = await remove({sessionId:candidate.sessionId,sampleId:candidate.sampleId,expectedRemovalToken:candidate.token});
      if (candidate.epoch !== setupEpochRef.current || participantRemovalRef.current !== candidate) return;
      setTastingPresentation(result.presentation);
      setSamples(result.presentation.session.samples);
      setSessionStatus(result.presentation.session.status);
      setSetupAccess({sessionId:candidate.sessionId,...result.presentation.tasting});
      setSampleStatusById(result.statuses);
      setIsSessionDirty(false);
      dismissParticipantRemoval(candidate, true);
      setPresentationRevision(value=>value+1);
    } catch {
      if (candidate.epoch !== setupEpochRef.current || participantRemovalRef.current !== candidate) return;
      dismissParticipantRemoval(candidate, true);
      setScanStatusMessage('Could not remove this local sample. Reopen the session and try again.');
      setPresentationRevision(value=>value+1);
    } finally {
      finishRemoval?.();
      if (participantRemovalBusyRef.current === candidate) participantRemovalBusyRef.current = null;
      if (candidate.epoch === setupEpochRef.current) setIsRemovingParticipantSample(false);
    }
  };

  const setSampleVerificationStatus = (sampleId, verificationStatus) => {
    setSamples((prev) =>
      prev.map((sample) =>
        sample.id === sampleId
          ? {
              ...sample,
              verificationStatus,
            }
          : sample
      )
    );
  };

  const restorePendingAdditionFields = (pending) => {
    const sample = pending.candidate;
    setEditingSampleId(null);
    setSheetCoffeeNameOrigin(sample.coffeeNameOrigin);
    setSheetProcess(sample.process);
    setSheetCupNumber(sample.cupNumber);
    setIsSheetCupNumberDefault(false);
    setSheetCuppingMode(sample.cuppingMode);
    setIsSheetCuppingModeDefault(false);
    setSessionName(pending.saveInput.sessionName);
    setSessionType(pending.saveInput.sessionType);
    setSheetErrors({});
    setCupBlockedMessage("");
  };
  const pendingFieldsUnchanged = (pending) => pending.candidate.coffeeNameOrigin === sheetCoffeeNameOrigin.trim() &&
    String(pending.candidate.process) === String(normalizeProcessKey(sheetProcess)) &&
    pending.candidate.cupNumber === sheetCupNumber && pending.candidate.cuppingMode === normalizeCuppingModeKey(sheetCuppingMode);
  const handleOpenAddSheet = () => {
    if(cupReassignmentBusyRef.current)return;
    if(cupReassignmentRef.current){restoreCupReassignmentFields(cupReassignmentRef.current);setIsAddSheetVisible(true);return;}
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current) return;
    if (!canEditSessionSetup) return;
    if (saveOperationRef.current || pendingAdditionBusyRef.current) return;
    if (pendingAdditionRef.current) {
      restorePendingAdditionFields(pendingAdditionRef.current);
      setIsAddSheetVisible(true);
      return;
    }
    if (hideSavedIdentity) {
      setScanStatusMessage("Sample setup is unavailable here until a host-only view is available.");
      return;
    }
    if (!isSessionFormSupported) {
      setScanStatusMessage(UNSUPPORTED_MESSAGE);
      return;
    }
    setEditingSampleId(null);
    setSheetCoffeeNameOrigin("");
    setSheetProcess("");
    setSheetCupNumber(5);
    setIsSheetCupNumberDefault(true);
    setSheetCuppingMode(isLegacy ? "open" : selectedForm===3?(sessionMode||samples[0]?.cuppingMode||"blind"):"blind");
    setIsSheetCuppingModeDefault(!isLegacy && !(selectedForm===3&&(sessionMode||samples.length)));
    setSheetErrors({});
    setScanStatusMessage("");
    setCupBlockedMessage("");
    setIsAddSheetVisible(true);
  };

  useEffect(() => {
    if (
      !isQuickStartSession ||
      quickStartAddSheetOpenedRef.current ||
      samples.length > 0 ||
      isAddSheetVisible
    ) {
      return;
    }

    quickStartAddSheetOpenedRef.current = true;
    handleOpenAddSheet();
  }, [isAddSheetVisible, isQuickStartSession, samples.length]);

  const handleCloseAddSheet = async () => {
    if (pendingAdditionBusyRef.current?.kind === 'write') pendingAdditionBusyRef.current.cancelled = true;
    const directBusy=cupReassignmentBusyRef.current;
    if(cupReassignmentRef.current?.purpose==='direct'&&directBusy)directBusy.cancelled=true;
    setIsAddSheetVisible(false);
    setEditingSampleId(null);
    setSheetErrors({});
    setScanStatusMessage("");
    setCupBlockedMessage("");
    const pending=cupReassignmentRef.current;
    if(pending?.purpose==='direct'&&pending.phase==='consented'&&!directBusy){
      const operation={epoch:setupEpochRef.current,operationId:pending.operationId};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
      const current=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&cupReassignmentRef.current?.operationId===operation.operationId;
      try{await cancelDirectCupReassignment({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});if(current()){cupReassignmentRef.current=null;setCupReassignment(null);}}
      catch{if(current())setScanStatusMessage('Reassignment status could not be confirmed. Reopen the saved session.');}
      finally{if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}}
    }
  };

  const handleOpenEditSheet = (sample) => {
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current) return;
    if (!canEditSessionSetup) return;
    if (pendingAdditionRef.current) { handleOpenAddSheet(); return; }
    if (hideSavedIdentity || !isSessionFormSupported || !sample || sampleStatusById?.[sample.id]?.isComplete) {
      return;
    }

    setEditingSampleId(sample.id);
    setSheetCoffeeNameOrigin(sample.coffeeNameOrigin || "");
    setSheetProcess(sample.process || "");
    setIsSheetCupNumberDefault(false);
    setSheetCupNumber(
      CUP_NUMBER_OPTIONS.includes(Number(sample.cupNumber)) ? Number(sample.cupNumber) : 5
    );
    setSheetCuppingMode(normalizeCuppingModeKey(sample.cuppingMode));
    setIsSheetCuppingModeDefault(false);
    setSheetErrors({});
    setScanStatusMessage("");
    setCupBlockedMessage("");
    setIsAddSheetVisible(true);
  };

  const validateAddSheet = () => {
    const nextErrors = {};

    if (!sheetCoffeeNameOrigin.trim()) {
      nextErrors.coffeeNameOrigin = "Coffee Name / Origin is required.";
    }

    if (!normalizeProcessKey(sheetProcess)) {
      nextErrors.process = "Process is required.";
    }

    if (!CUP_NUMBER_OPTIONS.includes(sheetCupNumber)) {
      nextErrors.cupNumber = "Cup number must be between 1 and 5.";
    }

    setSheetErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateEditSheet = () => {
    const nextErrors = {};

    if (!sheetCoffeeNameOrigin.trim()) {
      nextErrors.coffeeNameOrigin = "Coffee Name / Origin is required.";
    }

    if (!normalizeProcessKey(sheetProcess)) {
      nextErrors.process = "Process is required.";
    }

    setSheetErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSaveEditedSample = async () => {
    if (lockOperationRef.current) return;
    if (!canEditSessionSetup) return;
    if (hideSavedIdentity || !isSessionFormSupported || !editingSampleId || !validateEditSheet()) {
      return;
    }
    if(selectedForm===3&&sessionMode!=null&&sheetCuppingMode!==sessionMode){setScanStatusMessage('This session uses a different cupping mode. No cup was written.');return;}
    if (isLegacy && (sessionMode !== 'open' || sheetCuppingMode !== 'open')) {
      setScanStatusMessage('Legacy Blind Cupping is not yet available. No cup was written.');
      return;
    }

    const editedSampleId = editingSampleId;
    const overrides = {
      coffeeNameOrigin: sheetCoffeeNameOrigin.trim(),
      process: String(normalizeProcessKey(sheetProcess)),
      cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
      cuppingMode: normalizeCuppingModeKey(sheetCuppingMode),
    };

    setIsNfcWriting(true);
    const didRewriteCup = await handleRewriteSample(editedSampleId, overrides);
    setIsNfcWriting(false);

    if (!didRewriteCup) {
      return;
    }

    handleUpdateSample(editedSampleId, "coffeeNameOrigin", sheetCoffeeNameOrigin.trim());
    handleUpdateSample(editedSampleId, "process", String(normalizeProcessKey(sheetProcess)));
    handleUpdateSample(editedSampleId, "cuppingMode", normalizeCuppingModeKey(sheetCuppingMode));
    pendingCheckSampleOverridesRef.current = {
      ...pendingCheckSampleOverridesRef.current,
      [editedSampleId]: overrides,
    };
    setIsSessionDirty(true);
    setIsAddSheetVisible(false);
    setEditingSampleId(null);
    setSheetErrors({});
    setCheckingSampleId(editedSampleId);
    setCheckSampleStatus("pending");
  };

  const assertPendingCodeDispatch = async (operationId,epoch) => {
    if(epoch!==setupEpochRef.current||pendingAdditionBusyRef.current?.cancelled)throw new Error('Session setup changed. No cup was written.');
    const current=await getPendingSampleAddition(savedSessionIdRef.current);
    if(epoch!==setupEpochRef.current||pendingAdditionBusyRef.current?.cancelled||current?.operationId!==operationId||current.phase!=='check')throw new Error('Pending sample changed. No cup was written.');
  };

  const handleScanCup = async () => {
    let restartedDirect=false;
    if(cupReassignmentRef.current){
      const pending=cupReassignmentRef.current;
      if(pending.purpose!=='direct'||pending.phase==='write_verified'){await handleCupReassignmentAction();return;}
      if(!canRestartUnverifiedDirectAddition||cupReassignment?.operationId!==pending.operationId||cupReassignment?.revision!==pending.revision||cupReassignmentRenderEpoch!==setupEpochRef.current||cupReassignmentBusyRef.current||pendingAdditionBusyRef.current||saveOperationRef.current||lockOperationRef.current||draftRemovalRef.current||draftRemovalBusyRef.current)return;
      if(!validateAddSheet()||!['blind','open'].includes(sheetCuppingMode)||isLegacy&&sheetCuppingMode!=='open')return;
      const operation={kind:'restart',epoch:setupEpochRef.current,operationId:pending.operationId};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
      const current=()=>!operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&cupReassignmentRef.current?.operationId===pending.operationId&&cupReassignmentRef.current?.revision===pending.revision;
      try{
        await abandonUnverifiedDirectCupReassignment({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});
        if(!current())return;
        cupReassignmentRef.current=null;setCupReassignment(null);cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);cupReassignmentLaunchRef.current=null;setCupReassignmentLaunch(null);
        restartedDirect=true;
      }catch{
        if(current())try{const latest=await getDirectCupReassignment({destinationId:pending.destinationId,isCurrent:current});if(current()){cupReassignmentRef.current=latest;setCupReassignment(latest);setScanStatusMessage('Restart status could not be confirmed. Review the saved session before scanning again.');}}catch{if(current())setScanStatusMessage('Restart status could not be confirmed. Reopen the saved session.');}
        return;
      }finally{
        if(operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current){const cleanupCurrent=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current;try{const latest=await getDirectCupReassignment({destinationId:pending.destinationId,isCurrent:cleanupCurrent});if(cleanupCurrent()){cupReassignmentRef.current=latest;setCupReassignment(latest);}}catch{/* Keep durable recovery; no automatic scan. */}}
        if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}
      }
      if(operation.cancelled||operation.epoch!==setupEpochRef.current)return;
    }
    if(cupReassignmentBusyRef.current)return;
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current) return;
    const setupEpoch = setupEpochRef.current;
    if (pendingAdditionBusyRef.current || saveOperationRef.current) return;
    setCupBlockedMessage("");
    if (!canEditSessionSetup && !restartedDirect) {
      setScanStatusMessage("Session setup is read-only on this profile.");
      return;
    }
    if (!isSessionFormSupported || samples.some((sample) => sample.cuppingForm !== selectedForm)) {
      setScanStatusMessage(UNSUPPORTED_MESSAGE);
      return;
    }
    if(selectedForm===3&&sessionMode!=null&&sheetCuppingMode!==sessionMode){setScanStatusMessage('This session uses a different cupping mode. No cup was written.');return;}
    if (isLegacy && (sessionMode !== 'open' || sheetCuppingMode !== 'open')) {
      setScanStatusMessage('Legacy Blind Cupping is not yet available. No cup was written.');
      return;
    }
    if (!restartedDirect&&!validateAddSheet()) {
      return;
    }
    if (pendingAdditionRef.current?.phase === 'verified' && pendingFieldsUnchanged(pendingAdditionRef.current)) {
      if (isQuickStartSession && samples.length === 0 && typeof onQuickStartSampleReady === 'function') {
        pendingQuickStartReadyRef.current = { sessionId: sessionUUID, sample: pendingAdditionRef.current.candidate };
      }
      setPendingSaveError("");
      setIsAddSheetVisible(false);
      setCheckingSampleId(pendingAdditionRef.current.candidate.id);
      setCheckSampleStatus("pending");
      return;
    }

    const effectiveSessionName = isQuickStartSession ? sheetCoffeeNameOrigin.trim() : sessionName.trim();
    const effectiveSessionType = isQuickStartSession ? String(quickStartSessionTypeValue) : sessionType;
    const isFirstQuickStartSample = isQuickStartSession && samples.length === 0;

    if (!isQuickStartSession && !effectiveSessionName) {
      setScanStatusMessage("Please enter Session Name before scanning cup.");
      return;
    }

    const additionOperation = { epoch: setupEpoch, cancelled: false, kind: 'write' };
    pendingAdditionBusyRef.current = additionOperation;
    setIsNfcWriting(true);

    let reassignmentOffer=null;
    try {
      if (!pendingAdditionRef.current) {
        // Trust the locally pinned Open mode even before the first cup exists.
        const saved = await saveSessionWithSamples({ ...formState, sessionName: effectiveSessionName,
          sessionType: effectiveSessionType, existingSessionId: savedSessionIdRef.current, intent: 'setup' });
        if (setupEpoch !== setupEpochRef.current) return;
        savedSessionIdRef.current = saved.sessionId;
        setSessionStatus(saved.status);
      }
      if (setupEpoch !== setupEpochRef.current) return;
      if (!(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) throw new Error('Session setup is read-only on this profile.');
      await assertSessionReferenceAvailable(sessionUUID, savedSessionIdRef.current);
      setScanStatusMessage("Scan cup to write session data...");
      const writeResult = await readAndWriteNdefMinimal(async (result) => {
        if(await observePendingCupReassignmentRead(result,{isReadCurrent:()=>setupEpoch===setupEpochRef.current&&!additionOperation.cancelled}))throw new Error('reassignment:unfinished');
        if(await observePendingDraftRemovalRead(result,{isReadCurrent:()=>setupEpoch===setupEpochRef.current&&!additionOperation.cancelled}))throw new Error('removal:unfinished');
        if (setupEpoch !== setupEpochRef.current || !(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) throw new Error('Session setup changed. No cup was written.');
        await assertSessionReferenceAvailable(sessionUUID, savedSessionIdRef.current);
        const parsed = result?.parsed || {};
        const tag = result?.tag;
        // Explicit Add purpose only: old assignment bytes need not be a current
        // import. Protected envelope validation precedes the strict classifier.
        if([1,4].includes(result?.recordCount)){
          const oldEnvelope=readDirectCupEnvelope(result);
          if(!isBlankDirectCupEnvelope(oldEnvelope)&&oldEnvelope.assignment.typedMetadata?.u!==sessionUUID){
            reassignmentOffer=await inspectDirectCupReassignment({destinationId:savedSessionIdRef.current,readResult:result,isCurrent:()=>setupEpoch===setupEpochRef.current&&!additionOperation.cancelled});
            if(reassignmentOffer)throw new Error('reassignment:confirmation');
          }
        }
        const tagClassification = classifyNfcTagReadResult(result);
        const isSmartCupHardware = isSmartCupHardwareTag(tag);
        const isRepairableSmartCup =
          isSmartCupHardware &&
          tagClassification.type !== NFC_TAG_TYPES.SMART_CUP &&
          canRepairSmartCupNdefShape(tagClassification);
        if (isRepairableSmartCup) throw new Error('Incomplete Smart Cup records are not supported by this test. No cup was written.');
        if (isSmartCupHardware && tagClassification.type !== NFC_TAG_TYPES.SMART_CUP && !isRepairableSmartCup) {
          throw new Error("Smart cup records could not be read. Please retry and hold the phone still.");
        }
        const canUseNtagIdentifier =
          !isSmartCupHardware &&
          (tagClassification.type === NFC_TAG_TYPES.NTAG_CUP ||
            tagClassification.type === NFC_TAG_TYPES.GENERIC_NDEF_TAG ||
            tagClassification.type === NFC_TAG_TYPES.EMPTY_TAG);
        const detectedCupUUID =
          tagClassification.type === NFC_TAG_TYPES.SMART_CUP
            ? getNfcTagIdentifier(tag)
            : isRepairableSmartCup
              ? getNfcTagIdentifier(tag)
            : canUseNtagIdentifier
              ? getNfcTagIdentifier(tag)
              : null;
        if (!detectedCupUUID) {
          throw new Error("NFC tag format is not recognised yet. Please scan a smart cup or NTAG sticker.");
        }

        const normalizedDetectedCupUUID = normalizeCupUuid(detectedCupUUID);
        const conflictingSession = await findPendingSessionByCupUUID({
          cupUUID: normalizedDetectedCupUUID,
          excludeSessionId: sessionUUID,
        });

        if (conflictingSession) {
          throw createPendingConflictError();
        }

        const duplicateIndex = samples.findIndex(
          (sample) => normalizeCupUuid(sample.cupUUID) === normalizedDetectedCupUUID
        );
        if (duplicateIndex !== -1) throw new Error('This cup already has a sample in this session. Use another cup.');
        const sampleNumber = duplicateIndex === -1 ? samples.length + 1 : duplicateIndex + 1;
        const sessionSampleCount = Math.max(
          normalizePositiveInteger(samplesInSession, 0),
          samples.length + 1
        );
        const isNtagCup =
          !isSmartCupHardware &&
          (tagClassification.type === NFC_TAG_TYPES.NTAG_CUP ||
            tagClassification.type === NFC_TAG_TYPES.GENERIC_NDEF_TAG ||
            tagClassification.type === NFC_TAG_TYPES.EMPTY_TAG);
        let sessionMetadata = buildCompactSessionMetadata({
          coffeeNameOrigin: sheetCoffeeNameOrigin.trim(),
          process: normalizeProcessKey(sheetProcess),
          cupNumber: sheetCupNumber,
          samplesInSession: sessionSampleCount,
          sampleNumber,
          cuppingMode: normalizeCuppingModeKey(sheetCuppingMode),
          cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
          sessionName: effectiveSessionName,
          sessionType: normalizeSessionTypeKey(effectiveSessionType),
          sessionDate,
          sessionUUID,
        });
        let nextSamples =
          duplicateIndex === -1
            ? [
                ...samples,
                {
                  ...createSample({
                    id: pendingAdditionRef.current?.candidate.id,
                    coffeeNameOrigin: sheetCoffeeNameOrigin.trim(),
                    process: String(normalizeProcessKey(sheetProcess)),
                    cupUUID: normalizedDetectedCupUUID,
                    cupNumber: sheetCupNumber,
                    cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
                    sampleNumber,
                    verificationStatus: "pending",
                  }),
                  cuppingMode: normalizeCuppingModeKey(sheetCuppingMode),
                },
              ]
            : samples.map((sample, index) =>
                index === duplicateIndex
                  ? {
                      ...sample,
                      coffeeNameOrigin: sheetCoffeeNameOrigin.trim(),
                      process: String(normalizeProcessKey(sheetProcess)),
                      cupUUID: normalizedDetectedCupUUID,
                      cupNumber: sheetCupNumber,
                      cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f,
                      cuppingMode: normalizeCuppingModeKey(sheetCuppingMode),
                      sampleNumber,
                      verificationStatus: "pending",
                    }
                  : sample
              );

        const candidate = duplicateIndex === -1 ? nextSamples[nextSamples.length - 1] : nextSamples[duplicateIndex];
        const pending = await stagePendingSampleAddition({
          tagContext: readCodeTagContext(result),
          observedMetadata: tagClassification.metadataPayload,
          sessionId: savedSessionIdRef.current,
          expectedOperationId: pendingAdditionRef.current?.operationId ?? null,
          candidate,
          payload: sessionMetadata,
          saveInput: { sessionUUID, existingSessionId: savedSessionIdRef.current,
            cuppingForm: sessionForm?.cuppingForm ?? sessionForm?.f, cuppingMode: sessionMode,
            sessionDisplayId, sessionDate, sessionName: effectiveSessionName, sessionType: effectiveSessionType,
            samplesInSession: sessionSampleCount, status: sessionStatus, samples: nextSamples, intent: 'setup' },
        });
        sessionMetadata = pending.payload;
        nextSamples = pending.saveInput.samples;
        if (setupEpoch === setupEpochRef.current) pendingAdditionRef.current = pending;
        if (setupEpoch !== setupEpochRef.current || additionOperation.cancelled) throw new Error('Session setup changed. No cup was written.');
        return {
          metadataOnly: isNtagCup,
          beforeWrite: () => assertPendingCodeDispatch(pending.operationId,setupEpoch),
          records: isNtagCup
            ? { text4: sessionMetadata }
            : {
                text1: {
                  ...(tagClassification.type === NFC_TAG_TYPES.SMART_CUP ? parsed?.text1 || {} : {}),
                  state: 1,
                },
                text2: {},
                text3: tagClassification.type === NFC_TAG_TYPES.SMART_CUP ? parsed?.text3 : RECOVERED_SMART_CUP_TEXT3,
                text4: sessionMetadata,
              },
          result: {
            duplicateIndex,
            normalizedDetectedCupUUID,
            nextSamples,
          },
        };
      });
      if (setupEpoch !== setupEpochRef.current || additionOperation.cancelled || !(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) {
        setPresentationRevision(value => value + 1);
        return;
      }
      const writtenPending = await markPendingSampleAdditionWritten({
        sessionId: savedSessionIdRef.current,
        operationId: pendingAdditionRef.current.operationId,
      });
      if (setupEpoch === setupEpochRef.current) pendingAdditionRef.current = writtenPending;
      if (setupEpoch !== setupEpochRef.current || additionOperation.cancelled) return;
      const {
        duplicateIndex,
        normalizedDetectedCupUUID,
        nextSamples,
      } = writeResult.result || {};

      setSessionName(effectiveSessionName);
      setIsSessionDirty(true);
      setPendingSaveError("");

      const writtenSample =
        duplicateIndex !== -1
          ? nextSamples[duplicateIndex]
          : nextSamples[nextSamples.length - 1];
      setIsAddSheetVisible(false);
      if (duplicateIndex !== -1) {
        setScanStatusMessage(`Cup UUID ${normalizedDetectedCupUUID} overwritten. Check the cup to confirm.`);
      } else {
        setScanStatusMessage(`Cup ${normalizedDetectedCupUUID} written. Check the cup to add the sample.`);
      }
      if (
        isFirstQuickStartSample &&
        duplicateIndex === -1 &&
        typeof onQuickStartSampleReady === "function"
      ) {
        pendingQuickStartReadyRef.current = {
          sessionId: sessionUUID,
          sample: writtenSample,
        };
      }
      setCheckingSampleId(writtenSample?.id || null);
      setCheckSampleStatus("pending");
    } catch (error) {
      if(reassignmentOffer&&setupEpoch===setupEpochRef.current&&!additionOperation.cancelled){
        const prompt={...reassignmentOffer,epoch:setupEpoch,destinationId:savedSessionIdRef.current,drawerDraft:{coffeeNameOrigin:sheetCoffeeNameOrigin,process:String(sheetProcess),cupNumber:sheetCupNumber,cuppingMode:sheetCuppingMode}};
        cupReassignmentPromptRef.current=prompt;setCupReassignmentPrompt(prompt);setIsAddSheetVisible(false);return;
      }
      const safeError = error?.code === PENDING_CONFLICT_ERROR ? createPendingConflictError() : error;
      const message = safeError?.message || "NFC write failed.";
      const normalizedMessage = String(message).toLowerCase();
      const isUserCancelled =
        normalizedMessage.includes("scan cancelled") ||
        normalizedMessage.includes("session was cancelled");

      await playNfcFailureFeedback(safeError);
      void logAppError({
        screen: "CuppingSessionDetails",
        route: "Cupping Session Details",
        flow: "scan_add_sample",
        friendlyMessage: safeError?.code === PENDING_CONFLICT_ERROR ? message : "NFC cup assignment failed.",
        error: safeError?.code === PENDING_CONFLICT_ERROR ? safeError : new Error("NFC cup assignment failed."),
        context: {
          assignmentConflict: safeError?.code === PENDING_CONFLICT_ERROR,
        },
      });
      if (isUserCancelled) {
        setScanStatusMessage("");
      } else if (safeError?.code === PENDING_CONFLICT_ERROR) {
        const userMessage = message;
        // Keep the sheet open and show the conflict beside the retry action.
        // A second iOS modal can disappear behind the dismissing sheet.
        setCupBlockedMessage(userMessage);
        setScanStatusMessage(userMessage);
      } else {
        setScanStatusMessage(message);
      }
    } finally {
      if (pendingAdditionBusyRef.current === additionOperation) {
        pendingAdditionBusyRef.current = null;
        if (setupEpoch === setupEpochRef.current) setIsNfcWriting(false);
      }
    }
  };

  const handleVerifySample = async (sampleId, isCheckCurrent = () => true) => {
    const setupEpoch=setupEpochRef.current;
    const pending = pendingAdditionRef.current?.candidate.id === sampleId ? pendingAdditionRef.current : null;
    const current=()=>setupEpoch===setupEpochRef.current&&isCheckCurrent()&&
      (!pending||pendingAdditionRef.current?.operationId===pending.operationId);
    if(!current())return null;
    verifiedObservationRef.current=null;
    let comparisonStarted=false;
    const sample = pending?.candidate || samples.find((entry) => entry.id === sampleId);
    if (!sample) {
      return false;
    }

    const sampleForMetadata = {
      ...sample,
      ...(pendingCheckSampleOverridesRef.current[sampleId] || {}),
    };
    setVerifyingSampleId(sampleId);

    try {
      setScanStatusMessage(`Scan cup ${sample.cupUUID} to verify its session data...`);
      const result = await readNdefMinimal();
      if(!current())return null;
      if(await observePendingCupReassignmentRead(result,{isReadCurrent:current}))throw new Error('reassignment:unfinished');
      if(!current())return null;
      if(await observePendingDraftRemovalRead(result,{isReadCurrent:current}))throw new Error('removal:unfinished');
      if(!current())return null;
      comparisonStarted=true;
      const parsed = result?.parsed || {};
      const tag = result?.tag;
      const tagClassification = classifyNfcTagReadResult(result);
      const isSmartCupHardware = isSmartCupHardwareTag(tag);
      const isRepairableSmartCup =
        isSmartCupHardware &&
        tagClassification.type !== NFC_TAG_TYPES.SMART_CUP &&
        canRepairSmartCupNdefShape(tagClassification);
      if (isSmartCupHardware && tagClassification.type !== NFC_TAG_TYPES.SMART_CUP && !isRepairableSmartCup) {
        throw new Error("Smart cup records could not be read. Please retry and hold the phone still.");
      }
      const isNtagCup =
        !isSmartCupHardware &&
        (tagClassification.type === NFC_TAG_TYPES.NTAG_CUP ||
          tagClassification.type === NFC_TAG_TYPES.GENERIC_NDEF_TAG ||
          tagClassification.type === NFC_TAG_TYPES.EMPTY_TAG);
      const detectedCupUUID = normalizeCupUuid(
        getNfcTagIdentifier(tag)
      );
      const expectedCupUUID = normalizeCupUuid(sample.cupUUID);

      if (!detectedCupUUID || detectedCupUUID !== expectedCupUUID) {
        setSampleVerificationStatus(sampleId, "pending");
        setScanStatusMessage(
          `Scanned cup ${detectedCupUUID || "UNKNOWN"} does not match sample cup ${expectedCupUUID}.`
        );
        return false;
      }

      const expectedSampleNumber = samples.findIndex((entry) => entry.id === sampleId) + 1;
      const expectedSamplesInSession = normalizePositiveInteger(
        samplesInSession,
        Math.max(samples.length, expectedSampleNumber)
      );
      const expectedMetadata = pending?.payload || buildCompactSessionMetadata({
        coffeeNameOrigin: sampleForMetadata.coffeeNameOrigin,
        process: sampleForMetadata.process,
        cupNumber: sampleForMetadata.cupNumber,
        samplesInSession: expectedSamplesInSession,
        sampleNumber: expectedSampleNumber,
        cuppingMode: sampleForMetadata.cuppingMode,
        cuppingForm: sampleForMetadata.cuppingForm,
        sessionName: sessionName || pendingQuickStartReadyRef.current?.sample?.coffeeNameOrigin || sampleForMetadata.coffeeNameOrigin,
        sessionType,
        sessionDate,
        sessionUUID,
      });
      const actualMetadata =
        tagClassification.metadataPayload ||
        (parsed?.raw?.text4 ? JSON.parse(parsed.raw.text4) : parsed?.text4);

      const sameTagContext = !pending || canonicalize(readCodeTagContext(result)) === canonicalize(pending.tagContext);
      if (sameTagContext && doesMetadataMatchExpected(actualMetadata, expectedMetadata)) {
        const cupState = parsed?.text1?.s ?? parsed?.text1?.state;
        if (!isNtagCup && cupState !== 1) {
          setSampleVerificationStatus(sampleId, "pending");
          setScanStatusMessage(
            `Cup ${expectedCupUUID} session data verified but NDEF1 state is not ready (s=${cupState ?? "unknown"}). Check the cup hardware.`
          );
          return false;
        } else {
          if (!pending) setSampleVerificationStatus(sampleId, "verified");
          if (pending) verifiedObservationRef.current={operationId:pending.operationId,payload:actualMetadata,physicalUID:detectedCupUUID,tagContext:readCodeTagContext(result)};
          setScanStatusMessage(`Cup ${expectedCupUUID} verified successfully.`);
          const { [sampleId]: _verifiedOverride, ...remainingOverrides } = pendingCheckSampleOverridesRef.current;
          pendingCheckSampleOverridesRef.current = remainingOverrides;
          return true;
        }
      } else {
        setSampleVerificationStatus(sampleId, "pending");
        setScanStatusMessage(`Cup ${expectedCupUUID} does not match the expected session data. Please write again.`);
        return false;
      }
    } catch (error) {
      if(!current())return null;
      const message = error?.message || "Unable to verify cup.";
      const normalizedMessage = String(message).toLowerCase();
      const isUserCancelled =
        normalizedMessage.includes("scan cancelled") ||
        normalizedMessage.includes("session was cancelled");

      await playNfcFailureFeedback(error);
      if(!current())return null;
      void logAppError({
        screen: "CuppingSessionDetails",
        route: "Cupping Session Details",
        flow: "verify_sample_cup",
        friendlyMessage: "Cup verification failed.",
        error: new Error("Cup verification failed."),
      });

      if (isUserCancelled) {
        setScanStatusMessage("");
      } else {
        setScanStatusMessage(comparisonStarted?message:"Cup check could not be completed. Scan the same cup again; no re-write is needed.");
      }
      // Null means no completed comparison, never verified or a payload mismatch.
      return comparisonStarted?false:null;
    } finally {
      if(current())setVerifyingSampleId(null);
    }
  };

  const handleRewriteSample = async (sampleId, overrides = {}) => {
    const setupEpoch = setupEpochRef.current;
    if (!canEditSessionSetup) return false;
    if (!isSessionFormSupported || samples.some((sample) => sample.cuppingForm !== selectedForm)) {
      setScanStatusMessage(UNSUPPORTED_MESSAGE);
      return false;
    }
    const pending = pendingAdditionRef.current?.candidate.id === sampleId ? pendingAdditionRef.current : null;
    const sample = pending?.candidate || samples.find((entry) => entry.id === sampleId);
    if (!sample) {
      return false;
    }

    const sampleForMetadata = { ...sample, ...overrides };
    const expectedCupUUID = normalizeCupUuid(sample.cupUUID);
    const expectedSampleNumber = samples.findIndex((entry) => entry.id === sampleId) + 1;
    const expectedSamplesInSession = normalizePositiveInteger(
      samplesInSession,
      Math.max(samples.length, expectedSampleNumber)
    );
    let expectedMetadata = pending?.payload || buildCompactSessionMetadata({
      coffeeNameOrigin: sampleForMetadata.coffeeNameOrigin,
      process: sampleForMetadata.process,
      cupNumber: sampleForMetadata.cupNumber,
      samplesInSession: expectedSamplesInSession,
      sampleNumber: expectedSampleNumber,
      cuppingMode: sampleForMetadata.cuppingMode,
      cuppingForm: sampleForMetadata.cuppingForm,
      sessionName,
      sessionType,
      sessionDate,
      sessionUUID,
    });

    setRewritingSampleId(sampleId);

    try {
      if (!(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) throw new Error('Session setup is read-only on this profile.');
      setScanStatusMessage(`Scan cup ${expectedCupUUID} to rewrite its session data...`);
      await readAndWriteNdefMinimal(async (result) => {
        if(await observePendingCupReassignmentRead(result,{isReadCurrent:()=>setupEpoch===setupEpochRef.current}))throw new Error('reassignment:unfinished');
        if(await observePendingDraftRemovalRead(result,{isReadCurrent:()=>setupEpoch===setupEpochRef.current}))throw new Error('removal:unfinished');
        if (setupEpoch !== setupEpochRef.current || !(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) throw new Error('Session setup changed. No cup was written.');
        if (pending) {
          const current = await getPendingSampleAddition(pending.sessionId);
          if (!current || current.operationId !== pending.operationId) throw new Error('Pending cup setup changed. No cup was written.');
        }
        const parsed = result?.parsed || {};
        const tag = result?.tag;
        const tagClassification = classifyNfcTagReadResult(result);
        const isSmartCupHardware = isSmartCupHardwareTag(tag);
        const isRepairableSmartCup =
          isSmartCupHardware &&
          tagClassification.type !== NFC_TAG_TYPES.SMART_CUP &&
          canRepairSmartCupNdefShape(tagClassification);
        if (isRepairableSmartCup) throw new Error('Incomplete Smart Cup records are not supported by this test. No cup was written.');
        if (isSmartCupHardware && tagClassification.type !== NFC_TAG_TYPES.SMART_CUP && !isRepairableSmartCup) {
          throw new Error("Smart cup records could not be read. Please retry and hold the phone still.");
        }
        const isNtagCup =
          !isSmartCupHardware &&
          (tagClassification.type === NFC_TAG_TYPES.NTAG_CUP ||
            tagClassification.type === NFC_TAG_TYPES.GENERIC_NDEF_TAG ||
            tagClassification.type === NFC_TAG_TYPES.EMPTY_TAG);

        if (isNtagCup) {
          const detectedTagId = normalizeCupUuid(getNfcTagIdentifier(tag));
          if (!detectedTagId || detectedTagId !== expectedCupUUID) {
            throw new Error(`Scanned cup ${detectedTagId || "UNKNOWN"} does not match sample cup ${expectedCupUUID}.`);
          }
          if (!pending) throw new Error('Editing a committed code assignment is not enabled in this test.');
          const staged = await stagePendingSampleAddition({sessionId:pending.sessionId,expectedOperationId:pending.operationId,candidate:pending.candidate,saveInput:pending.saveInput,tagContext:readCodeTagContext(result),observedMetadata:tagClassification.metadataPayload});
          if(setupEpoch!==setupEpochRef.current)throw new Error('Session setup changed. No cup was written.');
          pendingAdditionRef.current=staged;
          expectedMetadata=staged.payload;
          return {
            metadataOnly: true,
            beforeWrite: () => assertPendingCodeDispatch(staged.operationId,setupEpoch),
            records: { text4: expectedMetadata },
          };
        } else if (tagClassification.type === NFC_TAG_TYPES.SMART_CUP || isRepairableSmartCup) {
          const detectedCupUUID = normalizeCupUuid(
            getNfcTagIdentifier(tag)
          );
          if (!detectedCupUUID || detectedCupUUID !== expectedCupUUID) {
            throw new Error(`Scanned cup ${detectedCupUUID || "UNKNOWN"} does not match sample cup ${expectedCupUUID}.`);
          }
          if (!pending) throw new Error('Editing a committed code assignment is not enabled in this test.');
          const staged = await stagePendingSampleAddition({sessionId:pending.sessionId,expectedOperationId:pending.operationId,candidate:pending.candidate,saveInput:pending.saveInput,tagContext:readCodeTagContext(result),observedMetadata:tagClassification.metadataPayload});
          if(setupEpoch!==setupEpochRef.current)throw new Error('Session setup changed. No cup was written.');
          pendingAdditionRef.current=staged;
          expectedMetadata=staged.payload;
          return {
            metadataOnly: false,
            beforeWrite: () => assertPendingCodeDispatch(staged.operationId,setupEpoch),
            records: {
              text1:
                tagClassification.type === NFC_TAG_TYPES.SMART_CUP
                  ? { ...parsed?.text1, state: 1 }
                  : { state: 1 },
              text2: {},
              text3:
                tagClassification.type === NFC_TAG_TYPES.SMART_CUP
                  ? parsed?.text3 || {}
                  : RECOVERED_SMART_CUP_TEXT3,
              text4: expectedMetadata,
            },
          };
        } else {
          throw new Error("NFC tag format is not recognised yet. Please scan the matching cup or NTAG sticker.");
        }
      });
      if (pending) {
        const written=await markPendingSampleAdditionWritten({sessionId:pending.sessionId,operationId:pendingAdditionRef.current.operationId});
        if(setupEpoch!==setupEpochRef.current)return false;
        pendingAdditionRef.current=written;
        setCheckingSampleId(written.candidate.id);
      }
      if (setupEpoch !== setupEpochRef.current || !(await getSessionSetupAccess(savedSessionIdRef.current)).canManageSetup) {
        setPresentationRevision(value => value + 1);
        return false;
      }
      setSampleVerificationStatus(sampleId, "pending");
      setScanStatusMessage(`Cup ${expectedCupUUID} rewritten. Please run Check Cup to verify it.`);
      return true;
    } catch (error) {
      const message = error?.message || "Unable to rewrite cup.";
      const normalizedMessage = String(message).toLowerCase();
      const isUserCancelled =
        normalizedMessage.includes("scan cancelled") ||
        normalizedMessage.includes("session was cancelled");

      await playNfcFailureFeedback(error);
      void logAppError({
        screen: "CuppingSessionDetails",
        route: "Cupping Session Details",
        flow: "rewrite_sample_cup",
        friendlyMessage: "Cup rewrite failed.",
        error: new Error("Cup rewrite failed."),
      });

      if (isUserCancelled) {
        setScanStatusMessage("");
      } else {
        setScanStatusMessage(message);
      }
      return false;
    } finally {
      setRewritingSampleId(null);
    }
  };

  const checkedSample = checkingSampleId
    ? pendingAdditionRef.current?.candidate.id === checkingSampleId ? pendingAdditionRef.current.candidate : samples.find((entry) => entry.id === checkingSampleId)
    : null;
  const checkedSampleIndex = checkedSample
    ? samples.findIndex((entry) => entry.id === checkedSample.id)
    : -1;
  const checkedSampleNumber = Number(checkedSample?.sampleNumber) > 0
    ? Number(checkedSample.sampleNumber)
    : checkedSampleIndex + 1;

  const handleCloseCheckSample = () => {
    if (pendingAdditionRef.current?.candidate.id === checkingSampleId) {
      if (pendingAdditionBusyRef.current) return;
      restorePendingAdditionFields(pendingAdditionRef.current);
      setCheckingSampleId(null);
      setCheckSampleStatus("pending");
      setPendingSaveError("");
      if (Platform.OS === 'ios') reopenPendingDrawerRef.current = true;
      else setIsAddSheetVisible(true);
      return;
    }
    if(pendingAdditionBusyRef.current?.kind==='standalone-check'){
      pendingAdditionBusyRef.current.cancelled=true;setVerifyingSampleId(null);
    }
    if (checkingSampleId) {
      const { [checkingSampleId]: _closedOverride, ...remainingOverrides } = pendingCheckSampleOverridesRef.current;
      pendingCheckSampleOverridesRef.current = remainingOverrides;
    }
    pendingQuickStartReadyRef.current = null;
    setCheckingSampleId(null);
    setCheckSampleStatus("pending");
    setIsCheckingCup(false);
  };

  const handleScanToCheckCup = async () => {
    if (!checkingSampleId) {
      return;
    }
    if(pendingAdditionRef.current&&pendingAdditionRef.current.candidate.id!==checkingSampleId)return;

    const pending = pendingAdditionRef.current?.candidate.id === checkingSampleId ? pendingAdditionRef.current : null;
    if (pending) {
      if (pendingAdditionBusyRef.current) return;
      const operation = { epoch: setupEpochRef.current, operationId: pending.operationId, kind: 'check', cancelled: false };
      pendingAdditionBusyRef.current = operation;
      const current = () => pendingAdditionBusyRef.current===operation && !operation.cancelled && operation.epoch === setupEpochRef.current && pendingAdditionRef.current?.operationId === operation.operationId;
      setIsCheckingCup(true);
      setPendingSaveError("");
      try {
        const verified = pending.phase === 'verified' ? true : await handleVerifySample(checkingSampleId,current);
        if (!current()) return;
        if (verified!==true) {
          setCheckSampleStatus(verified===false?"mismatch":"pending");
          if(verified===null)setPendingSaveError("Cup check could not be completed. Scan the same cup again; no re-write is needed.");
          return;
        }
        if (pending.phase !== 'verified') {
          const observation=verifiedObservationRef.current;
          if(observation?.operationId!==pending.operationId)throw new Error('Cup check changed.');
          const marked = await markPendingSampleAdditionVerified({sessionId:pending.sessionId,...observation});
          if (!current()) return;
          pendingAdditionRef.current = marked;
        }
        operation.kind = 'commit';
        const quickStart=pendingQuickStartReadyRef.current;
        const quickHandoff=quickStart&&typeof onQuickStartSampleReady==='function'
          ? await getVerifiedQuickCuppingHandoff({sessionId:pending.sessionId,operationId:pending.operationId,isCurrent:current}) : null;
        if(!current())return;
        const saved = await commitPendingSampleAddition({sessionId:pending.sessionId,operationId:pending.operationId});
        if (!current()) return;
        const nextSamples = pending.saveInput.samples.map(sample => ({
          ...samples.find(prior => prior.id === sample.id), ...sample,
          ...(sample.id === pending.candidate.id ? { verificationStatus: 'verified' } : {}),
        }));
        savedSessionIdRef.current = saved.sessionId;
        setSessionStatus(saved.status);
        setSamples(nextSamples);
        if(pending.saveInput.cuppingForm===3)setSessionMode(pending.candidate.cuppingMode);
        setSessionName(pending.saveInput.sessionName);
        setIsSessionDirty(true);
        savedSetupSnapshotRef.current = setupWarningSnapshot({cuppingForm:pending.saveInput.cuppingForm,samples:nextSamples},sessionForm);
        savedSetupInputKeyRef.current = JSON.stringify({...formState, sessionName:pending.saveInput.sessionName,
          sessionType:pending.saveInput.sessionType, samples:nextSamples});
        pendingAdditionRef.current = null;
        setCheckingSampleId(null);
        setCheckSampleStatus("pending");
        setScanStatusMessage("Cup verified and sample saved locally.");
        pendingQuickStartReadyRef.current = null;
        if (quickStart && quickHandoff) pendingVerifiedQuickStartRef.current = Object.freeze({
          sessionId:saved.sessionId,sample:nextSamples.find(sample=>sample.id===quickHandoff.sampleId),handoff:quickHandoff,
          isCurrent:()=>operation.epoch===setupEpochRef.current&&savedSessionIdRef.current===saved.sessionId,
        });
      } catch (error) {
        if (current()) {
          setCheckSampleStatus("pending");
          setPendingSaveError(pendingAdditionRef.current?.phase === 'verified'
            ? "The cup was verified, but saving could not be confirmed. Retry or reopen the session; no re-write is needed."
            : "The verification result could not be saved. Scan the same cup again to retry.");
        }
      } finally {
        if (pendingAdditionBusyRef.current === operation) {
          pendingAdditionBusyRef.current = null;
          setIsCheckingCup(false);setVerifyingSampleId(null);
        }
      }
      return;
    }

    if(pendingAdditionBusyRef.current)return;
    const operation={epoch:setupEpochRef.current,kind:'standalone-check',cancelled:false};
    pendingAdditionBusyRef.current=operation;
    const current=()=>pendingAdditionBusyRef.current===operation&&!operation.cancelled&&operation.epoch===setupEpochRef.current;
    setIsCheckingCup(true);
    setPendingSaveError("");
    let verified,wasCurrent=false;
    try{verified=await handleVerifySample(checkingSampleId,current);wasCurrent=current();}
    finally{if(pendingAdditionBusyRef.current===operation){pendingAdditionBusyRef.current=null;setIsCheckingCup(false);setVerifyingSampleId(null);}}
    if(!wasCurrent)return;

    if (verified===true) {
      const pendingQuickStartReady = pendingQuickStartReadyRef.current;
      pendingQuickStartReadyRef.current = null;
      setCheckingSampleId(null);
      setCheckSampleStatus("pending");

      if (pendingQuickStartReady && typeof onQuickStartSampleReady === "function") {
        requestSetupExit(() => onQuickStartSampleReady(pendingQuickStartReady));
      }
      return;
    }

    setCheckSampleStatus(verified===false?"mismatch":"pending");
    if(verified===null)setPendingSaveError("Cup check could not be completed. Scan the same cup again; no re-write is needed.");
  };

  const handleRewriteFromCheckScreen = async () => {
    if (!checkingSampleId) {
      return;
    }
    const pending = pendingAdditionRef.current?.candidate.id === checkingSampleId ? pendingAdditionRef.current : null;
    if (pending) {
      if (pendingAdditionBusyRef.current) return;
      const operation = { epoch: setupEpochRef.current, operationId: pending.operationId, kind: 'rewrite', cancelled: false };
      pendingAdditionBusyRef.current = operation;
      setIsCheckingCup(true);
      try {
        const rewritten = await handleRewriteSample(checkingSampleId);
        if (!operation.cancelled && operation.epoch === setupEpochRef.current) {
          setCheckSampleStatus(rewritten ? "pending" : "mismatch");
        }
      } finally {
        if (pendingAdditionBusyRef.current === operation) {
          pendingAdditionBusyRef.current = null;
          if (operation.epoch === setupEpochRef.current) setIsCheckingCup(false);
        }
      }
      return;
    }

    setIsCheckingCup(true);
    const rewritten = await handleRewriteSample(
      checkingSampleId,
      pendingCheckSampleOverridesRef.current[checkingSampleId] || {}
    );
    setIsCheckingCup(false);

    if (rewritten) {
      setCheckSampleStatus("pending");
    } else {
      setCheckSampleStatus("mismatch");
    }
  };

  const restoreCupReassignmentFields = pending => {
    const draft=pending.drawerDraft;setSheetCoffeeNameOrigin(draft.coffeeNameOrigin);setSheetProcess(draft.process);
    setSheetCupNumber(draft.cupNumber);setSheetCuppingMode(draft.cuppingMode);setSheetErrors({});
    if(pending.purpose==='direct'){setIsSheetCupNumberDefault(false);setIsSheetCuppingModeDefault(false);}
    setScanStatusMessage(pending.purpose==='direct'?(pending.phase==='write_verified'?'The cup is verified. Resume saving; no re-write is needed.':'Use SCAN & ADD CUP to write these details to the same cup, then check it separately. No automatic write will occur.'):pending.phase==='clear_verified'?'The clear is verified. Resume saving it before adding the cup.':'Cup reassignment is unfinished. Resume its clear/check before adding a cup.');
  };
  const handleDismissCupReassignmentPrompt = expected => {
    if(!expected||(cupReassignmentPromptRef.current!==expected&&cupReassignmentLaunchRef.current?.prompt!==expected)||expected.epoch!==setupEpochRef.current)return;
    const busy=cupReassignmentBusyRef.current;
    if(busy&&!['consent','launch'].includes(busy.kind))return;
    if(busy)busy.cancelled=true;
    cupReassignmentLaunchRef.current=null;setCupReassignmentLaunch(null);
    cupReassignmentPromptRef.current=null;setCupReassignmentPrompt(null);setIsAddSheetVisible(true);
  };
  const handleConfirmCupReassignment = async expected => {
    if(!expected||cupReassignmentPromptRef.current!==expected||expected.epoch!==setupEpochRef.current||cupReassignmentBusyRef.current)return;
    const operation={kind:'consent',epoch:expected.epoch};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
    const current=()=>!operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&cupReassignmentPromptRef.current===expected;
    try{
      const pending=await stageDirectCupReassignment({observation:expected.observation,consentVersion:1,drawerDraft:expected.drawerDraft,isCurrent:current});
      if(!current())return;cupReassignmentRef.current=pending;setCupReassignment(pending);
      if(isQuickStartSession&&samples.length===0&&typeof onQuickStartSampleReady==='function')pendingQuickStartReadyRef.current={sessionId:pending.destinationId};
      restoreCupReassignmentFields(pending);setIsAddSheetVisible(false);
      const launch={prompt:expected,epoch:operation.epoch,destinationId:pending.destinationId,operationId:pending.operationId,revision:pending.revision};
      cupReassignmentLaunchRef.current=launch;setCupReassignmentLaunch(launch);
      cupReassignmentPromptRef.current=null;setCupReassignmentPrompt(null);
    }catch{if(current()){setScanStatusMessage('Reassignment could not be started. Scan again to check its current assignment.');cupReassignmentPromptRef.current=null;setCupReassignmentPrompt(null);setIsAddSheetVisible(true);}}
    finally{
      if(operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current){
        const cleanupCurrent=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current;
        try{const pending=await getDirectCupReassignment({destinationId:expected.destinationId,isCurrent:cleanupCurrent});if(cleanupCurrent()){cupReassignmentRef.current=pending;setCupReassignment(pending);}}catch{/* Any durable consent remains recoverable; never arm a scan. */}
      }
      if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}
    }
  };
  const handleCupReassignmentModalDismiss = async expected => {
    if(!expected||cupReassignmentLaunchRef.current!==expected||expected.epoch!==setupEpochRef.current||cupReassignmentPromptRef.current||savedSessionIdRef.current!==expected.destinationId||cupReassignmentRef.current?.operationId!==expected.operationId||cupReassignmentRef.current?.revision!==expected.revision)return;
    expected.nativeDismissed=true;
    if(cupReassignmentBusyRef.current)return;
    const operation={kind:'launch',epoch:expected.epoch};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
    const current=()=>cupReassignmentLaunchRef.current===expected&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&!cupReassignmentPromptRef.current&&savedSessionIdRef.current===expected.destinationId&&cupReassignmentRef.current?.operationId===expected.operationId&&cupReassignmentRef.current?.revision===expected.revision;
    try{
      const pending=await getDirectCupReassignment({destinationId:expected.destinationId,isCurrent:current});
      if(!current()||pending?.operationId!==expected.operationId||pending.revision!==expected.revision||pending.phase!=='consented')return;
      cupReassignmentLaunchRef.current=null;setCupReassignmentLaunch(null);
      cupReassignmentBusyRef.current=null;setIsReassigningCup(false);
      await handleDirectCupReassignmentAction();
    }catch{if(current())setScanStatusMessage('Reassignment could not start. Reopen ADD SAMPLE to check its current status.');}
    finally{
      if(cupReassignmentLaunchRef.current===expected){cupReassignmentLaunchRef.current=null;if(expected.epoch===setupEpochRef.current)setCupReassignmentLaunch(null);}
      if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}
    }
  };
  useEffect(()=>{
    if(cupReassignmentLaunch&&(Platform.OS!=='ios'||cupReassignmentLaunch.nativeDismissed)&&!cupReassignmentPrompt&&!isReassigningCup)void handleCupReassignmentModalDismiss(cupReassignmentLaunch);
  },[cupReassignmentLaunch,cupReassignmentPrompt,isReassigningCup]);
  const handleCloseCupReassignment = async expected => {
    if(!expected||cupReassignmentDialogRef.current!==expected||expected.epoch!==setupEpochRef.current||cupReassignmentBusyRef.current||expected.operationId!==cupReassignmentRef.current?.operationId||expected.revision!==cupReassignmentRef.current?.revision)return;
    const pending=cupReassignmentRef.current,operation={epoch:expected.epoch};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
    const current=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current;
    try{
      if(pending.phase==='staged'){await cancelStagedCupReassignment({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});if(!current())return;cupReassignmentRef.current=null;setCupReassignment(null);}
      if(pending.purpose==='direct'&&pending.phase==='consented'){await cancelDirectCupReassignment({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});if(!current())return;cupReassignmentRef.current=null;setCupReassignment(null);}
      if(!current())return;cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setIsAddSheetVisible(true);
      if(pending.phase!=='staged')setScanStatusMessage(pending.purpose==='direct'?(pending.phase==='write_verified'?'The cup is verified. Use SAVE SAMPLE; no re-write is needed.':'Use SCAN & ADD CUP to write current details to the same cup, then check it separately.'):'Cup reassignment is unfinished. Use RESUME CUP CHECK to continue.');
    }catch{if(current())setScanStatusMessage('Reassignment status could not be confirmed. Reopen the saved session.');}
    finally{if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}}
  };
  const handleDirectCupReassignmentAction = async (expectedDialog=null,rewrite=false,restartFromDrawer=false) => {
    const original=cupReassignmentRef.current;
    if(original?.purpose!=='direct'||cupReassignment?.operationId!==original.operationId||cupReassignmentRenderEpoch!==setupEpochRef.current||cupReassignmentBusyRef.current||pendingAdditionBusyRef.current||saveOperationRef.current||lockOperationRef.current)return;
    if(expectedDialog&&(cupReassignmentDialogRef.current!==expectedDialog||expectedDialog.operationId!==original.operationId||expectedDialog.revision!==original.revision||expectedDialog.epoch!==setupEpochRef.current))return;
    if(restartFromDrawer)return; // R155 drawer restart abandons then uses fresh Add.
    if(rewrite&&expectedDialog?.mode!=='rewrite')return;
    const operation={epoch:setupEpochRef.current,operationId:original.operationId};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
    const current=()=>!operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&cupReassignmentRef.current?.operationId===operation.operationId;
    const remember=pending=>{if(!current())throw new Error('direct_reassignment:unfinished');cupReassignmentRef.current=pending;setCupReassignment(pending);return pending;};
    const show=(pending,mode,message='')=>{if(!current())return;const dialog={destinationId:pending.destinationId,operationId:pending.operationId,revision:pending.revision,epoch:operation.epoch,mode,message};cupReassignmentDialogRef.current=dialog;setCupReassignmentDialog(dialog);setIsAddSheetVisible(false);};
    const command=pending=>({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});
    const currentDraft={coffeeNameOrigin:sheetCoffeeNameOrigin.trim(),process:String(normalizeProcessKey(sheetProcess)),cupNumber:sheetCupNumber,cuppingMode:normalizeCuppingModeKey(sheetCuppingMode)};
    let probeCategory=null,dispatchMayHaveStarted=false;
    try{
      let pending=original;
      if(pending.phase==='consented'||rewrite){
        const drawerDraft=currentDraft;
        probeCategory='native-request';logReassignmentProbe('ui-write',probeCategory);
        await readAndWriteNdefMinimal(async readResult=>{
          probeCategory='read-callback';logReassignmentProbe('ui-write',probeCategory);
          if(!current())throw new Error('direct_reassignment:unfinished');
          probeCategory='observers';
          await observePendingCupReassignmentRead(readResult,{isReadCurrent:current});
          if(await observePendingDraftRemovalRead(readResult,{isReadCurrent:current}))throw new Error('removal:unfinished');
          if(!current())throw new Error('direct_reassignment:unfinished');
          probeCategory='prepare-call';logReassignmentProbe('ui-write',probeCategory);
          const prepared=await prepareDirectCupReassignmentWrite({...command(pending),readResult,drawerDraft});
          probeCategory='prepared';logReassignmentProbe('ui-write',probeCategory);
          pending=remember(prepared.pending);return {...prepared,beforeWrite:async()=>{await prepared.beforeWrite();if(!current())throw new Error('direct_reassignment:unfinished');dispatchMayHaveStarted=true;}};
        });
        probeCategory='native-return';logReassignmentProbe('ui-write',probeCategory);
        if(current())show(pending,'check');return;
      }
      if(pending.phase!=='write_verified'){
        let readResult;try{readResult=await readNdefMinimal();}catch{if(current())show(pending,'check','The cup could not be read. Scan the same cup again; no re-write is needed.');return;}
        if(!current())return;
        await observePendingCupReassignmentRead(readResult,{isReadCurrent:current});
        if(!current())return;
        if(await observePendingDraftRemovalRead(readResult,{isReadCurrent:current}))throw new Error('removal:unfinished');
        if(!current())return;
        const checked=await inspectDirectCupReassignmentWrite({...command(pending),readResult});pending=remember(checked.pending);
        if(checked.disposition!=='written'){show(pending,['original','own_attempt'].includes(checked.disposition)?'rewrite':'check','The new assignment was not verified. Check the same cup again, or explicitly re-write only its recognised previous assignment.');return;}
      }
      if(canonicalize(currentDraft)!==canonicalize(pending.drawerDraft)){show(pending,'rewrite','The details have changed. Explicitly re-write the same cup with these details, then check it again.');return;}
      const saved=await commitDirectCupReassignment(command(pending));if(!current())return;
      const quickStart=pendingQuickStartReadyRef.current;
      const quickHandoff=quickStart&&typeof onQuickStartSampleReady==='function'?await getVerifiedQuickCuppingHandoff({sessionId:saved.sessionId,operationId:saved.attemptId,isCurrent:current}):null;
      if(!current())return;
      const presentation=await getLocalTastingPresentation(saved.sessionId,{purpose:'setup'});if(!current())return;
      const nextSamples=presentation.session.samples.map(sample=>({...sample,...(sample.id===saved.sampleId?{verificationStatus:'verified'}:{})}));
      setSamples(nextSamples);if(presentation.session.cuppingForm===3)setSessionMode(presentation.session.cuppingMode);setSessionStatus(presentation.session.status);setIsSessionDirty(true);
      savedSetupSnapshotRef.current=setupWarningSnapshot({cuppingForm:sessionForm?.cuppingForm??sessionForm?.f,samples:nextSamples},sessionForm);
      savedSetupInputKeyRef.current=JSON.stringify({...formState,samples:nextSamples});
      cupReassignmentRef.current=null;setCupReassignment(null);cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setIsAddSheetVisible(false);
      setScanStatusMessage('Cup verified and sample saved locally.');pendingQuickStartReadyRef.current=null;
      if(quickStart&&quickHandoff)pendingVerifiedQuickStartRef.current=Object.freeze({sessionId:saved.sessionId,sample:nextSamples.find(sample=>sample.id===quickHandoff.sampleId),handoff:quickHandoff,isCurrent:()=>operation.epoch===setupEpochRef.current&&savedSessionIdRef.current===saved.sessionId});
    }catch{
      if(probeCategory)logReassignmentProbe('ui-write',probeCategory,true);
      if(current())try{
        const pending=await getDirectCupReassignment({destinationId:original.destinationId,isCurrent:current});if(!current())return;
        if(pending){remember(pending);if(probeCategory&&!dispatchMayHaveStarted&&pending.phase!=='write_verified'){cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setIsAddSheetVisible(true);setScanStatusMessage('This attempt did not reach a cup write. Review the details and use SCAN & ADD CUP to try again.');}else if(pending.phase==='consented'){restoreCupReassignmentFields(pending);setIsAddSheetVisible(true);}else show(pending,pending.phase==='write_verified'?'save':'check','Reassignment is unfinished. Continue checking or saving; no automatic write occurred.');}
        else{cupReassignmentRef.current=null;setCupReassignment(null);cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setPresentationRevision(value=>value+1);setScanStatusMessage('Saving acknowledgement could not be confirmed. Reopen the session to check its saved state.');}
      }catch{if(current())setScanStatusMessage('Reassignment status could not be confirmed. Reopen the saved session.');}
    }finally{
      if(operation.cancelled&&cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current){
        const cleanupCurrent=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current;
        try{const pending=await getDirectCupReassignment({destinationId:original.destinationId,isCurrent:cleanupCurrent});if(cleanupCurrent()){cupReassignmentRef.current=pending;setCupReassignment(pending);}}catch{/* Retain unfinished state; no stale UI or automatic radio action. */}
      }
      if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}
    }
  };
  const handleCupReassignmentAction = async (expectedDialog=null) => {
    const original=cupReassignmentRef.current;
    if(original?.purpose==='direct')return handleDirectCupReassignmentAction(expectedDialog);
    if(!original||cupReassignment?.operationId!==original.operationId||cupReassignmentRenderEpoch!==setupEpochRef.current||cupReassignmentBusyRef.current||pendingAdditionBusyRef.current||saveOperationRef.current||lockOperationRef.current)return;
    if(expectedDialog&&(cupReassignmentDialogRef.current!==expectedDialog||expectedDialog.operationId!==original.operationId||expectedDialog.revision!==original.revision||expectedDialog.epoch!==setupEpochRef.current))return;
    const operation={epoch:setupEpochRef.current,operationId:original.operationId};cupReassignmentBusyRef.current=operation;setIsReassigningCup(true);
    const current=()=>cupReassignmentBusyRef.current===operation&&operation.epoch===setupEpochRef.current&&cupReassignmentRef.current?.operationId===operation.operationId;
    const remember=pending=>{if(!current())throw new Error('reassignment:unfinished');cupReassignmentRef.current=pending;setCupReassignment(pending);return pending;};
    const show=(pending,mode,message='')=>{const dialog={destinationId:pending.destinationId,operationId:pending.operationId,revision:pending.revision,epoch:operation.epoch,mode,message};cupReassignmentDialogRef.current=dialog;setCupReassignmentDialog(dialog);setIsAddSheetVisible(false);};
    try{
      let pending=original;
      if(pending.phase==='staged'||expectedDialog?.mode==='retry'){
        await readAndClearNdefMinimal(async readResult=>{
          if(!current())throw new Error('reassignment:unfinished');
          const command=await beginCupReassignmentClear({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,readResult,isCurrent:current});
          pending=remember(command.pending);return command;
        },{onRead:async readResult=>{
          if(!current())throw new Error('reassignment:unfinished');
          await observePendingCupReassignmentRead(readResult,{isReadCurrent:current});
          if(await observePendingDraftRemovalRead(readResult,{isReadCurrent:current}))throw new Error('removal:unfinished');
        }});
        if(current())show(pending,'verify');return;
      }
      if(pending.phase!=='clear_verified'){
        const readResult=await readNdefMinimal();if(!current())return;
        if(await observePendingDraftRemovalRead(readResult,{isReadCurrent:current}))throw new Error('removal:unfinished');
        const checked=await inspectCupReassignmentClear({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,readResult,isCurrent:current});
        pending=remember(checked.pending);
        if(checked.disposition!=='cleared'){show(pending,checked.disposition==='original'?'retry':'verify',checked.disposition==='original'?'':'Reassignment is unfinished. Scan the same cup again to verify clearing.');return;}
      }
      await commitCupReassignmentClear({destinationId:pending.destinationId,operationId:pending.operationId,expectedRevision:pending.revision,isCurrent:current});
      if(!current())return;cupReassignmentRef.current=null;setCupReassignment(null);cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setIsAddSheetVisible(true);
      setScanStatusMessage('Previous assignment cleared. Edit the details, then SCAN & ADD CUP.');
    }catch{
      if(current()){
        try{const pending=await getCupReassignment({destinationId:original.destinationId,isCurrent:current});if(!current())return;
          if(pending){remember(pending);show(pending,pending.phase==='clear_verified'?'save':pending.phase==='staged'?'clear':'verify','Reassignment status is unfinished. Continue checking or saving; no automatic write occurred.');}
          else{cupReassignmentRef.current=null;setCupReassignment(null);cupReassignmentDialogRef.current=null;setCupReassignmentDialog(null);setIsAddSheetVisible(true);setScanStatusMessage('Clear acknowledgement could not be confirmed. Scan current cup contents before adding.');}
        }catch{if(current())setScanStatusMessage('Reassignment status could not be confirmed. Reopen the saved session.');}
      }
    }finally{if(cupReassignmentBusyRef.current===operation){cupReassignmentBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsReassigningCup(false);}}
  };

  const handleCloseDraftRemoval = expected => {
    if(!expected||draftRemovalDialogRef.current!==expected||draftRemovalBusyRef.current||expected.epoch!==setupEpochRef.current)return;
    draftRemovalDialogRef.current=null;setDraftRemovalDialog(null);
  };
  const handleDraftRemoval = async (retry=false,expectedDialog=null) => {
    if(cupReassignmentRef.current||cupReassignmentBusyRef.current)return;
    if(expectedDialog&&(draftRemovalDialogRef.current!==expectedDialog||expectedDialog.sessionId!==sessionId||
      expectedDialog.operationId!==draftRemovalRef.current?.operationId||expectedDialog.epoch!==setupEpochRef.current))return;
    if(draftRemovalRenderEpoch!==setupEpochRef.current||draftRemovalBusyRef.current||saveOperationRef.current||lockOperationRef.current||pendingAdditionRef.current||pendingAdditionBusyRef.current||
      isAddSheetVisible||isNfcWriting||isCheckingCup||isDeleting||!sessionId||!ownsSavedSetup||sessionStatus!=='new')return;
    if(isSessionDirty){setScanStatusMessage('Save or discard your setup changes before removing a sample.');return;}
    const operation={epoch:setupEpochRef.current,sessionId};
    const current=()=>draftRemovalBusyRef.current===operation&&operation.epoch===setupEpochRef.current;
    draftRemovalBusyRef.current=operation;setIsRemovingDraftSample(true);
    let release=null;
    const remember=pending=>{if(!current())throw new Error('removal:context_changed');draftRemovalRef.current=pending;setDraftRemoval(pending);return pending;};
    const showDialog=value=>{const dialog=value?{...value,sessionId,operationId:draftRemovalRef.current?.operationId,epoch:operation.epoch}:null;draftRemovalDialogRef.current=dialog;setDraftRemovalDialog(dialog);};
    try{
      release=onLocalTastingRemovalStart?.(sessionId,draftRemovalRef.current?.sampleId);
      let pending=draftRemovalRef.current;
      if(!pending||retry){
        await readAndClearNdefMinimal(async readResult=>{
          if(!current())throw new Error('removal:context_changed');
          if(await observePendingCupReassignmentRead(readResult,{isReadCurrent:current}))throw new Error('reassignment:unfinished');
          pending=remember(pending?await getDraftSampleRemoval(sessionId):await stageDraftSampleRemoval({sessionId,readResult}));
          return {frozen:pending.frozen,beforeWrite:async()=>{
            if(!current())throw new Error('removal:context_changed');
            remember(await beginDraftSampleRemovalWrite({sessionId,operationId:pending.operationId,expectedBytesHash:pending.frozen.bytesHash}));
            if(!current())throw new Error('removal:context_changed');
          }};
        },{onRead:async readResult=>{
          if(!current())throw new Error('removal:context_changed');
          if(await observePendingCupReassignmentRead(readResult,{isReadCurrent:current}))throw new Error('reassignment:unfinished');
          if(await observePendingDraftRemovalRead(readResult,{isReadCurrent:current})&&!pending)throw new Error('removal:unfinished');
        }});
        if(!current())return;
        remember(await markDraftSampleRemovalWritten({sessionId,operationId:pending.operationId}));
        showDialog({mode:'verify'});return;
      }
      if(pending.phase!=='verified'){
        const readResult=await readNdefMinimal();if(!current())return;
        if(await observePendingCupReassignmentRead(readResult,{isReadCurrent:current}))throw new Error('reassignment:unfinished');
        const checked=await inspectDraftSampleRemovalRead({sessionId,operationId:pending.operationId,readResult,isReadCurrent:current});
        pending=remember(checked.pending);
        if(checked.disposition!=='cleared'){
          showDialog({mode:checked.disposition==='original'?'retry':'verify',message:checked.disposition==='original'?'':'Removal is unfinished. Scan the same cup again to verify its cleared assignment.'});return;
        }
      }
      await commitDraftSampleRemoval({sessionId,operationId:pending.operationId});
      if(!current())return;
      draftRemovalRef.current=null;setDraftRemoval(null);showDialog(null);
      setScanStatusMessage('Sample removed. Session remains DRAFT.');
      setPresentationRevision(value=>value+1);
    }catch{
      if(current()){
        // A failed mark/commit never manufactures a transient verification.
        // Reload the durable phase; next user action is read-first or save-only.
        let pending=null;try{pending=await getDraftSampleRemoval(sessionId);}catch{
          if(current())setSetupAccess({sessionId,canManageSetup:false,failed:true});
        }
        if(current()){
          draftRemovalRef.current=pending;setDraftRemoval(pending);
          showDialog(pending?{mode:pending.phase==='verified'?'save':'verify',message:pending.phase==='verified'?'':'Removal is unfinished. Keep this cup and rescan to verify before trying a clear again.'}:null);
          setScanStatusMessage('Removal status could not be confirmed. Reopen the saved session before continuing.');
          if(!pending)setPresentationRevision(value=>value+1);
        }
      }
    }finally{
      if(typeof release==='function')release();
      if(draftRemovalBusyRef.current===operation){draftRemovalBusyRef.current=null;if(operation.epoch===setupEpochRef.current)setIsRemovingDraftSample(false);}
    }
  };

  const handleSave = async () => {
    if(cupReassignmentRef.current||cupReassignmentBusyRef.current)return;
    if(draftRemovalRef.current||draftRemovalBusyRef.current)return;
    if (lockOperationRef.current) return;
    if (pendingAdditionRef.current || pendingAdditionBusyRef.current) {
      setScanStatusMessage("Finish the pending cup check from Add Sample before saving.");
      return;
    }
    if (!canEditSessionSetup) return;
    if (!isSessionFormSupported) {
      setScanStatusMessage('Select a session form before saving.');
      return;
    }
    if (saveOperationRef.current) return;
    const request = { ...formState, samples: formState.samples.map(sample => ({ ...sample })) };
    const requestKey = JSON.stringify(request);
    const snapshot = setupWarningSnapshot(request, sessionForm);
    const savesDraft = !isQuickStartSession && request.status === 'new';
    const startsContinuation = !sessionId && !isQuickStartSession &&
      request.cuppingForm === 1 && request.samples.length === 0;
    const operation = { epoch: setupEpochRef.current, protectSetup: savesDraft || startsContinuation || setupContinuationRef.current };
    saveOperationRef.current = operation;
    setIsSaving(true);

    try {
      const result = await saveSessionWithSamples({
        ...request,
        ...(savesDraft ? { intent: 'setup' } : {}),
        existingSessionId: savedSessionIdRef.current,
      });
      if (operation.epoch !== setupEpochRef.current) return;
      savedSessionIdRef.current = result.sessionId;
      savedSetupSnapshotRef.current = snapshot;
      const hasNewerChanges = currentSetupInputKeyRef.current !== requestKey;
      savedSetupInputKeyRef.current = JSON.stringify({ ...request, status: result.status });
      setSessionStatus(result.status);
      setIsSessionDirty(hasNewerChanges);
      if (startsContinuation) setupContinuationRef.current = true;
      if (hasNewerChanges) {
        setScanStatusMessage("Earlier draft saved locally. You have newer changes to save before leaving setup.");
        return;
      }
      if (savesDraft) {
        setScanStatusMessage(`Draft saved locally (${result.savedSampleCount} samples).`);
        onSaveSuccess?.(result.sessionId);
        return;
      }
      if (setupContinuationRef.current && request.cuppingForm === 1) {
        setScanStatusMessage(`Draft saved locally (${result.savedSampleCount} samples). You can return to this draft from Sessions.`);
        return;
      }
      setScanStatusMessage(`Session saved locally (${result.savedSampleCount} samples).`);
      if (onSaveSuccess) {
        onSaveSuccess(result.sessionId);
      } else if (onBackPress) {
        onBackPress();
      }
    } catch (error) {
      if (operation.epoch !== setupEpochRef.current) return;
      void logAppError({
        screen: "CuppingSessionDetails",
        route: "Cupping Session Details",
        flow: "save_session",
        friendlyMessage: "Save failed.",
        error: new Error("Save failed."),
        context: {
          sampleCount: samples.length,
        },
      });
      setScanStatusMessage(hideSavedIdentity ? "Save failed." : error?.message || "Save failed.");
    } finally {
      if (saveOperationRef.current === operation && operation.epoch === setupEpochRef.current) {
        saveOperationRef.current = null;
        setIsSaving(false);
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (!sessionId) {
      setIsDeleteDialogVisible(false);
      return;
    }

    setIsDeleting(true);
    setupEpochRef.current+=1;

    try {
      const result = await deleteSessionById(sessionId);
      if (!result?.deleted) {
        setScanStatusMessage("Session was already removed.");
      } else {
        setScanStatusMessage("Session deleted.");
      }

      setIsDeleteDialogVisible(false);
      if (onBackPress) {
        onBackPress();
      }
    } catch (error) {
      void logAppError({
        screen: "CuppingSessionDetails",
        route: "Cupping Session Details",
        flow: "delete_session",
        friendlyMessage: "Delete failed.",
        error: new Error("Delete failed."),
        context: {
          sampleCount: samples.length,
        },
      });
      setScanStatusMessage(hideSavedIdentity ? "Delete failed." : error?.message || "Delete failed.");
      setIsDeleteDialogVisible(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const showScanFooter = sessionStatusBadgeLabel === "Pending" && !isSessionDirty;
  const showInProgressFooter = canCompleteSession;
  const footerDisabled = isLockingSession || isSaving || isCompletingSession || isDeleting || isNfcWriting || isRemovingParticipantSample || isRemovingDraftSample || Boolean(draftRemoval) || isReassigningCup || Boolean(cupReassignment);
  const showCompactSessionTitle = ["Pending", "In Progress", "Complete"].includes(sessionStatusBadgeLabel);

  return (
    <View style={styles.screen}>
      <Header
        title={sessionId ? "Session Details" : "New Session"}
        variant="back"
        onBackPress={() => requestSetupExit(onBackPress)}
        backAccessibilityLabel="Back"
        debugTag="CuppingSessionDetailsScreen"
      />

      <ScreenContainer>
        {showCompactSessionTitle ? (
          <>
            <SessionTitleSummary
              name={sessionId ? visibleIdentity.sessionName : sessionName}
              sessionType={sessionId ? visibleIdentity.sessionType : getSessionTypeLabel(sessionType)}
              formLabel={isSessionFormLoading ? "Checking saved session form…" : isSessionFormSupported ? getCuppingFormLabel(selectedForm) : "Older or unsupported prototype form"}
              dateLabel={sessionId ? visibleIdentity.sessionDate : sessionDate}
              sessionCode={sessionDisplayId}
              status={sessionStatusBadgeLabel.toUpperCase()}
              uploadStatusLabel={usesActiveCompletion && isSessionFormSupported ? 'Not uploaded' : null}
            />
            {isSessionFormLoading || !isSessionFormSupported ? (
              <Text style={styles.metaValueMuted}>
                {isSessionFormLoading ? "Tasting actions are unavailable until the session form is checked." : UNSUPPORTED_MESSAGE}
              </Text>
            ) : null}
          </>
        ) : (
        <View style={[styles.metaList, { gap: 14 * scale }]}>
          <View style={[styles.metaRow, { paddingBottom: 14 * scale }]}>
            <Text style={styles.metaLabel}>Session Name</Text>
            <TextInput
              value={sessionId ? visibleIdentity.sessionName : sessionName}
              onChangeText={value => { if(draftRemovalRef.current||draftRemovalBusyRef.current)return; setSessionName(value); setIsSessionDirty(true); }}
              placeholder="Enter session name"
              placeholderTextColor={colors.action}
              style={[styles.input, { marginTop: 4 * scale }, (isSessionLocked || !canEditSessionSetup) && styles.metaInputDisabled]}
              editable={!isSessionLocked && canEditSessionSetup}
              selectTextOnFocus={!isSessionLocked && canEditSessionSetup}
              accessibilityLabel="Session name"
              accessibilityState={{ disabled: isSessionLocked || !canEditSessionSetup }}
            />
          </View>

          <Pressable
            ref={sessionTypeRowRef}
            onPress={openSessionTypeMenu}
            disabled={isSessionLocked || !canEditSessionSetup}
            accessibilityRole="button"
            accessibilityLabel="Select session type"
            accessibilityState={{ expanded: Boolean(sessionTypeAnchor), disabled: isSessionLocked || !canEditSessionSetup }}
            style={[styles.metaRow, { paddingBottom: 14 * scale }]}
          >
            <Text style={styles.metaLabel}>Session Type</Text>
            <View style={[styles.typeRowValue, { marginTop: 4 * scale }]}>
              <Text
                style={[
                  styles.metaValue,
                  !sessionType && styles.metaValuePlaceholder,
                  (isSessionLocked || !canEditSessionSetup) && styles.metaValueDisabled,
                ]}
              >
                {sessionId ? visibleIdentity.sessionType : sessionType ? getSessionTypeLabel(sessionType) : "Select type"}
              </Text>
              <AppIcon
                name="chevron-down"
                role="icon_navigation"
                size={22}
                color={isSessionLocked || !canEditSessionSetup ? colors.muted : colors.inkSoft}
              />
            </View>
          </Pressable>

          <Pressable ref={sessionFormRowRef} onPress={openSessionFormMenu}
            disabled={!canSelectSessionForm}
            accessibilityRole="button" accessibilityLabel={isSessionLocked || isQuickStartSession
              ? `Session form, ${getCuppingFormLabel(selectedForm)}, locked after cup assignment`
              : selectedForm ? `Select session form, current ${getCuppingFormLabel(selectedForm)}` : 'Select session form, required'}
            accessibilityState={{ disabled: !canSelectSessionForm, expanded: Boolean(sessionFormAnchor) }}
            style={[styles.metaRow, { paddingBottom: 14 * scale }]}>
            <Text style={styles.metaLabel}>Session Form</Text>
            <Text style={[styles.metaValue, { marginTop: 4 * scale }, !selectedForm && !sessionId && styles.metaValuePlaceholder]}>
              {isSessionFormLoading ? "Checking saved session form…" : !sessionId && !selectedForm ? "Select form" : isSessionFormSupported ? getCuppingFormLabel(selectedForm) : "Older or unsupported prototype form"}
            </Text>
            <Text style={styles.metaValueMuted}>
              {isSessionFormLoading ? "Tasting actions are unavailable until the session form is checked." : !sessionId && !selectedForm ? "Choose a form before saving or adding cups." : isSessionFormSupported ? (isLegacy ? "Open Cupping only in this prototype. Blind Legacy tasting is not yet available." : "Pinned for this session once cups are assigned.") : UNSUPPORTED_MESSAGE}
            </Text>
          </Pressable>

          <View style={{ paddingBottom: 14 * scale, gap: spacing.sm }}>
            <Text style={styles.metaValueMuted} accessibilityLabel="Session date">
              {sessionId ? visibleIdentity.sessionDate : sessionDate}
            </Text>
            <Text style={styles.metaValueMuted} accessibilityLabel={`Session code ${sessionDisplayId}`}>
              {sessionDisplayId}
            </Text>
            <SessionStatusBadge status={sessionStatusBadgeLabel} />
          </View>
        </View>
        )}

        <View style={styles.samplesSection}>
          <View style={[styles.samplesHeader, { marginTop: showCompactSessionTitle ? spacing.md : 32 * scale }]}>
            <Text style={styles.samplesHeading}>SAMPLES</Text>
          </View>

          {samples.map((sample, index) => isSessionFormSupported && isLegacy ? (
            <LegacySampleCard key={sample.tastingActive == null ? sample.id : `${sample.id}:${sample.tastingActive ? 'active' : 'inactive'}`} sample={sessionId ? visibleIdentity.samples[index] : sample} inactive={sample.tastingActive === false} index={index} scale={scale} status={sampleStatusById?.[sample.id]}
              sessionId={sessionStatusBadgeLabel === 'Draft' ? null : sessionId} refreshKey={presentationRevision} fontScale={fontScale} readSavedAssessment={getLegacyResponse} formPin={sessionForm} defaultExpanded={isSessionComplete}
              onRemove={handleRemoveSample} canRemove={sessionStatusBadgeLabel !== 'Draft' && Boolean(sample.localRemoval?.canRemove) && !isRemovingParticipantSample && !isCompletingSession}
              showRemove={sessionStatusBadgeLabel !== 'Draft' && Boolean(sample.localRemoval?.canRemove)}
              onPress={sample.tastingActive !== false && sessionStatusBadgeLabel !== 'Draft' && !isSessionDirty && sample.cupUUID && typeof onOpenSample === 'function'
                ? () => requestSetupExit(() => onOpenSample(sample, index, samples.length, { sessionId: savedSessionIdRef.current, isSessionComplete: Boolean(sampleStatusById?.[sample.id]?.isComplete) }))
                : undefined} />
          ) : isSessionFormSupported && isCustom ? (
            <CustomSquareMileSampleCard key={sample.tastingActive == null ? sample.id : `${sample.id}:${sample.tastingActive ? 'active' : 'inactive'}`}
              sample={sessionId ? visibleIdentity.samples[index] : sample} inactive={sample.tastingActive === false} index={index} scale={scale} fontScale={fontScale}
              status={sampleStatusById?.[sample.id]} sessionId={sessionStatusBadgeLabel === 'Draft' ? null : sessionId} refreshKey={presentationRevision}
              readSavedAssessment={getCustomSquareMileResponse} formPin={sessionForm} defaultExpanded={isSessionComplete}
              onRemove={handleRemoveSample} canRemove={Boolean(sample.localRemoval?.canRemove) && !isRemovingParticipantSample && !isCompletingSession}
              showRemove={Boolean(sample.localRemoval?.canRemove)}
              onPress={sample.tastingActive === true && sessionStatusBadgeLabel !== 'Draft' && !isSessionDirty && sample.cupUUID && typeof onOpenSample === 'function'
                ? () => requestSetupExit(() => onOpenSample(sample,index,samples.length,{sessionId:savedSessionIdRef.current,isSessionComplete:Boolean(sampleStatusById?.[sample.id]?.isComplete)})) : undefined} />
          ) : isSessionFormSupported && selectedForm === 1 ? (
            <CoffeeSampleCard
              key={sample.tastingActive == null ? sample.id : `${sample.id}:${sample.tastingActive ? 'active' : 'inactive'}`}
              sample={projectSessionDetailsCard(sessionId ? visibleIdentity.samples[index] : sample, sessionStatusBadgeLabel, index)}
              inactive={sample.tastingActive === false}
              index={index}
              scale={scale}
              onRemove={handleRemoveSample}
              canRemove={sessionStatusBadgeLabel !== 'Draft' && !lockOperationRef.current && !isRemovingParticipantSample && !isCompletingSession && (sample.localRemoval?.canRemove || samples.length > 0 && canEditSessionSetup)}
              showRemove={sessionStatusBadgeLabel !== 'Draft' && (canEditSessionSetup || Boolean(sample.localRemoval?.canRemove))}
              participantLocalRemoval={Boolean(sample.localRemoval?.canRemove)}
              sessionId={sessionStatusBadgeLabel === 'Draft' ? null : sessionId}
              refreshKey={presentationRevision}
              detailStatusState={cvaDetailStatusState}
              formPin={sessionForm}
              status={sampleStatusById?.[sample.id]}
              defaultExpanded={isSessionComplete}
              onEditSample={sessionStatusBadgeLabel === 'Draft' || showInProgressFooter || !canEditSessionSetup ? undefined : lockOperationRef.current ? undefined : () => handleOpenEditSheet(sample)}
              onOpenSample={
                sample.tastingActive !== false && sessionStatusBadgeLabel !== 'Draft' && !isSessionDirty && isSessionFormSupported && sample.cupUUID && typeof onOpenSample === "function"
                  ? () =>
                      requestSetupExit(() => onOpenSample(sample, index, samples.length, {
                        sessionId: savedSessionIdRef.current,
                        isSessionComplete: Boolean(sampleStatusById?.[sample.id]?.isComplete),
                      }))
                  : undefined
              }
            />
          ) : (
            <View key={sample.id} style={[styles.metaRow, { marginTop: 16 * scale, paddingBottom: 14 * scale }]}>
              <Text style={styles.metaLabel}>Sample {index + 1}</Text>
              <Text style={styles.metaValueMuted}>Older prototype record — scoring and editing unavailable.</Text>
            </View>
          ))}

          {!isSessionComplete && !showInProgressFooter && isSessionFormSupported && (canEditSessionSetup || Boolean(cupReassignment)) ? (
            <FullPageButton
              label="ADD SAMPLE"
              onPress={handleOpenAddSheet}
              disabled={isLockingSession || isRemovingDraftSample || Boolean(draftRemoval) || isReassigningCup}
              accessibilityLabel="Open add sample sheet"
              style={[styles.addSampleButton, { marginTop: 24 * scale }]}
              textStyle={styles.addSampleButtonText}
            />
          ) : null}
          {sessionId && sessionStatus==='new' && sessionStatusBadgeLabel==='Draft' && ownsSavedSetup && isSessionFormSupported && (samples.length>0||draftRemoval) ?
            <Pressable onPress={()=>handleDraftRemoval()} disabled={isRemovingDraftSample||isSaving||isLockingSession||isNfcWriting||Boolean(pendingAdditionRef.current)||Boolean(pendingAdditionBusyRef.current)}
              accessibilityRole="button" accessibilityLabel="Scan cup to remove sample"
              accessibilityState={{disabled:isRemovingDraftSample||isSaving||isLockingSession||isNfcWriting||Boolean(pendingAdditionRef.current)||Boolean(pendingAdditionBusyRef.current)}}
              style={({pressed})=>[styles.removeSampleAction,pressed&&styles.removeSampleActionPressed]}>
              <Text style={[styles.removeSampleActionText,(isRemovingDraftSample||isSaving||isLockingSession||isNfcWriting||Boolean(pendingAdditionRef.current)||Boolean(pendingAdditionBusyRef.current))&&styles.removeSampleActionTextDisabled]}>Remove sample</Text>
            </Pressable> : null}
        </View>

        {sessionId && !ownsSavedSetup && (setupAccess?.sessionId !== sessionId || setupAccess.failed) ? <Text style={styles.scanStatusText}>{setupAccess?.sessionId === sessionId
          ? "Local ownership could not be checked. Session setup is unavailable; reopen the session to retry."
          : "Checking local session ownership…"}</Text> : null}
        {draftRemoval ? <Text style={styles.scanStatusText}>{draftRemoval.phase==='verified'
          ? 'Removal is verified but not saved. Press REMOVE SAMPLE to retry saving; no cup write is needed.'
          : 'Removal is unfinished. Keep the same cup and press REMOVE SAMPLE to rescan and continue.'}</Text> : null}
        {cupReassignment ? <Text style={styles.scanStatusText}>{cupReassignment.purpose==='direct'?'Cup reassignment is unfinished. Open ADD SAMPLE to resume its write/check or save the verified sample.':'Cup reassignment is unfinished. Open ADD SAMPLE to resume its clear/check before adding a cup.'}</Text> : null}
        {scanStatusMessage ? <Text style={styles.scanStatusText}>{scanStatusMessage}</Text> : null}
        {sessionId && tastingPresentation?.session?.id === sessionId && isSessionFormSupported ?
          <LocalTastingActions sessionId={sessionId} tasting={tastingPresentation.tasting}
            disabled={isSessionDirty || isSaving || isNfcWriting || isRemovingParticipantSample}
            onCompleted={() => setPresentationRevision(value => value + 1)} /> : null}

      </ScreenContainer>

      {usesActiveCompletion && isSessionComplete && isSessionFormSupported && typeof onScanCupForAssessment === 'function' ? (
        <ScreenFooterDual primaryLabel="" primaryIcon={<AppIcon name="upload" role="icon_navigation" color={colors.inkSoft} />}
          primaryIconOnly primaryDisabled primaryAccessibilityLabel="Upload results unavailable; upload is not connected"
          secondaryLabel="SCAN CUP" onSecondaryPress={onScanCupForAssessment}
          secondaryDisabled={footerDisabled || typeof onScanCupForAssessment!=='function'} secondaryStyle={styles.scanFooterButton}
          secondaryTextStyle={styles.scanFooterButtonText} secondaryAccessibilityLabel="Scan cup for assessment" />
      ) : usesActiveCompletion && !isSessionComplete ? (
        <ScreenFooterDual primaryLabel="COMPLETE SESSION" onPrimaryPress={handleCompleteCreatorTasting}
          primaryLoading={isCompletingSession} primaryDisabled={footerDisabled || !tastingPresentation?.tasting?.canComplete}
          primaryAccessibilityLabel="Complete session" secondaryLabel="SCAN CUP" onSecondaryPress={onScanCupForAssessment}
          secondaryDisabled={footerDisabled || typeof onScanCupForAssessment!=='function'} secondaryStyle={styles.scanFooterButton}
          secondaryTextStyle={styles.scanFooterButtonText} secondaryAccessibilityLabel="Scan cup for assessment" />
      ) : sessionId && (!ownsSavedSetup || tastingPresentation?.tasting?.started || isSessionComplete) ? (isSessionFormSupported && typeof onScanCupForAssessment === 'function' ? (
        <ScreenFooter label="SCAN CUP" onPress={onScanCupForAssessment} disabled={footerDisabled}
          accessibilityLabel="Scan cup for assessment" buttonStyle={styles.scanFooterButton} />
      ) : null) : sessionId && !isSessionFormSupported ? null : showScanFooter ? (
        <ScreenFooter
          label="SCAN CUP"
          onPress={() => requestSetupExit(onScanCupForAssessment)}
          disabled={footerDisabled || !isSessionFormSupported || typeof onScanCupForAssessment !== "function"}
          accessibilityLabel="Scan cup for assessment"
          buttonStyle={styles.scanFooterButton}
        />
      ) : sessionStatusBadgeLabel === "Draft" ? (
        <ScreenFooterDual
          primaryLabel="SAVE"
          onPrimaryPress={handleSave}
          primaryLoading={isSaving}
          primaryDisabled={footerDisabled || !isSessionFormSupported}
          primaryAccessibilityLabel="Save cupping session details"
          secondaryLabel="LOCK SESSION"
          onSecondaryPress={handleRequestLockSession}
          secondaryDisabled={!canLockSession}
          secondaryLoading={isLockingSession}
          secondaryStyle={{ backgroundColor: canLockSession ? colors.ink : colors.muted }}
          secondaryTextStyle={{}}
        />
      ) : (
        <ScreenFooter
          label="SAVE"
          onPress={handleSave}
          loading={isSaving}
          disabled={footerDisabled || !isSessionFormSupported}
          accessibilityLabel="Save cupping session details"
        />
      )}

      <Modal
        visible={Boolean(checkingSampleId)}
        transparent
        animationType="fade"
        onRequestClose={handleCloseCheckSample}
        onDismiss={() => {
          if (reopenPendingDrawerRef.current && pendingAdditionRef.current) {
            reopenPendingDrawerRef.current = false;
            setIsAddSheetVisible(true);
          }
        }}
      >
        <CheckSampleScreen
          sampleNumber={checkedSampleNumber}
          status={checkSampleStatus}
          loading={isCheckingCup}
          onScanToCheck={handleScanToCheckCup}
          onRewrite={handleRewriteFromCheckScreen}
          onClose={handleCloseCheckSample}
          closeDisabled={Boolean(pendingAdditionRef.current) && isCheckingCup}
          saveError={pendingSaveError}
          retrySave={pendingAdditionRef.current?.phase === 'verified'}
        />
      </Modal>

      <Modal visible={Boolean(draftRemovalDialog)} transparent animationType="fade" onRequestClose={()=>handleCloseDraftRemoval(draftRemovalDialog)}>
        <CheckRemovalDialog mode={draftRemovalDialog?.mode} message={draftRemovalDialog?.message} busy={isRemovingDraftSample}
          onAction={()=>handleDraftRemoval(draftRemovalDialog?.mode==='retry',draftRemovalDialog)} onClose={()=>handleCloseDraftRemoval(draftRemovalDialog)}/>
      </Modal>
      <Modal visible={Boolean(cupReassignmentDialog)} transparent animationType="fade" onRequestClose={()=>handleCloseCupReassignment(cupReassignmentDialog)}>
        {cupReassignment?.purpose==='direct'?<CheckSampleScreen status={cupReassignmentDialog?.mode==='rewrite'?'mismatch':'pending'} loading={isReassigningCup} closeDisabled={isReassigningCup}
          retrySave={cupReassignment?.phase==='write_verified'&&cupReassignmentDialog?.mode!=='rewrite'} saveError={cupReassignmentDialog?.message||''}
          onScanToCheck={()=>handleDirectCupReassignmentAction(cupReassignmentDialog)} onRewrite={()=>handleDirectCupReassignmentAction(cupReassignmentDialog,true)} onClose={()=>handleCloseCupReassignment(cupReassignmentDialog)}/>:<CheckRemovalDialog purpose="reassignment" mode={cupReassignmentDialog?.mode} message={cupReassignmentDialog?.message} busy={isReassigningCup}
          onAction={()=>handleCupReassignmentAction(cupReassignmentDialog)} onClose={()=>handleCloseCupReassignment(cupReassignmentDialog)}/>
        }
      </Modal>
      <WarningDialog visible={Boolean(cupReassignmentPrompt)} title="Reassign Cup?" message={cupReassignmentPrompt?.message}
        onModalDismiss={()=>handleCupReassignmentModalDismiss(cupReassignmentLaunch)}
        variant="cupping-choice" okLabel="Reassign Cup" onOk={()=>handleConfirmCupReassignment(cupReassignmentPrompt)}
        secondaryLabel="Cancel" secondaryButtonStyle={{backgroundColor:colors.panel}} secondaryButtonTextStyle={{color:colors.ink}} onSecondary={()=>handleDismissCupReassignmentPrompt(cupReassignmentPrompt||cupReassignmentLaunch?.prompt)} onDismiss={()=>handleDismissCupReassignmentPrompt(cupReassignmentPrompt||cupReassignmentLaunch?.prompt)}/>

      <AddCoffeeSampleSheet
        visible={isAddSheetVisible}
        mode={editingSampleId ? "edit" : "add"}
        cupUUID=""
        coffeeNameOrigin={sheetCoffeeNameOrigin}
        process={sheetProcess}
        cupNumber={sheetCupNumber}
        isCupNumberDefault={isSheetCupNumberDefault}
        cuppingForm={sessionForm?.cuppingForm ?? sessionForm?.f}
        cuppingMode={sheetCuppingMode}
        lockedCuppingMode={isLegacy || isCustom && Boolean(sessionMode || samples.length)}
        isCuppingModeDefault={isSheetCuppingModeDefault}
        errors={sheetErrors}
        loading={isNfcWriting || isReassigningCup || Boolean(pendingAdditionRef.current) && isCheckingCup}
        scanLabel={cupReassignment?cupReassignment.purpose==='direct'?(cupReassignment.phase==='write_verified'?'SAVE SAMPLE':'SCAN & ADD CUP'):cupReassignment.phase==='staged'?'SCAN CUP TO CLEAR':cupReassignment.phase==='clear_verified'?'SAVE CLEAR':'RESUME CUP CHECK':undefined}
        statusMessage={scanStatusMessage}
        errorMessage={cupBlockedMessage}
        onChangeCoffeeNameOrigin={value => { if (!pendingAdditionBusyRef.current) setSheetCoffeeNameOrigin(value); }}
        onChangeProcess={value => { if (!pendingAdditionBusyRef.current) setSheetProcess(value); }}
        onSelectCupNumber={(value) => {
          if (pendingAdditionBusyRef.current) return;
          setSheetCupNumber(value);
          setIsSheetCupNumberDefault(false);
        }}
        onSelectCuppingMode={(value) => {
          if (pendingAdditionBusyRef.current) return;
          setSheetCuppingMode(value);
          setIsSheetCuppingModeDefault(false);
        }}
        onClose={handleCloseAddSheet}
        onScanCup={handleScanCup}
        onSave={handleSaveEditedSample}
      />

      <WarningDialog visible={Boolean(lockConfirmation) && lockConfirmation.sessionId === sessionId && lockConfirmation.epoch === setupEpochRef.current}
        title="Lock Session" message="This will lock the session so it can’t be changed."
        okLabel="OK" onOk={handleConfirmLockSession} onDismiss={() => setLockConfirmation(null)} />

      <WarningDialog
        visible={Boolean(setupExitMessage)}
        title="Leave setup?"
        message={setupExitMessage}
        okLabel="Stay"
        onOk={stayInSetup}
        onDismiss={stayInSetup}
        secondaryLabel="Leave"
        onSecondary={leaveSetup}
      />

      <WarningDialog visible={Boolean(participantRemoval) && participantRemoval.sessionId === sessionId && tastingPresentation?.session?.id === sessionId && participantRemoval.epoch === setupEpochRef.current}
        title={participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? 'Remove Sample' : 'Remove local sample?'}
        message={participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? 'Remove this sample from your cupping session.' : `Delete ${participantRemoval?.label || 'this sample'} and its saved scores and notes from this phone? The physical cup and creator's copy will not change.`}
        okLabel={participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? 'REMOVE' : 'Cancel'}
        onOk={()=>participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? confirmParticipantRemoval(participantRemoval) : dismissParticipantRemoval(participantRemoval)} onDismiss={()=>dismissParticipantRemoval(participantRemoval)}
        secondaryLabel={participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? undefined : 'Delete'} onSecondary={participantRemoval?.kind === 'creator-tasting' || participantRemoval?.kind === 'participant-tasting' ? undefined : ()=>confirmParticipantRemoval(participantRemoval)} />

      <WarningDialog
        visible={isOverwriteDialogVisible}
        title="Cup Updated"
        message={overwriteDialogMessage}
        okLabel="OK"
        onDismiss={() => setIsOverwriteDialogVisible(false)}
        onOk={() => setIsOverwriteDialogVisible(false)}
      />

      <WarningDialog
        visible={isCompleteSessionDialogVisible}
        title={usesActiveCompletion ? 'Session not complete' : 'Complete Session'}
        message={completeSessionMessage}
        okLabel="OK"
        onDismiss={() => setIsCompleteSessionDialogVisible(false)}
        onOk={() => setIsCompleteSessionDialogVisible(false)}
      />

      <WarningDialog
        visible={isDeleteDialogVisible}
        title="Delete Session?"
        message="This will permanently delete the session and all saved sample feedback stored on this device."
        okLabel="Delete Session"
        onDismiss={() => setIsDeleteDialogVisible(false)}
        onOk={handleConfirmDelete}
        secondaryLabel="Cancel"
        onSecondary={() => setIsDeleteDialogVisible(false)}
      />
      <SessionTypeDropdown
        anchorRect={sessionTypeAnchor}
        selected={sessionType}
        onSelect={value => { if(draftRemovalRef.current||draftRemovalBusyRef.current)return; setSessionType(value); setIsSessionDirty(true); }}
        onDismiss={() => setSessionTypeAnchor(null)}
        scale={scale}
      />
      <SessionFormDropdown
        anchorRect={sessionFormAnchor}
        selected={selectedForm}
        onSelect={selectSessionForm}
        onDismiss={() => setSessionFormAnchor(null)}
        scale={scale}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  metaList: {
    width: "100%",
  },
  metaRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.quietBorder,
  },
  metaLabel: {
    ...typography.text_secondary_body,
    fontWeight: "700",
    letterSpacing: 0,
  },
  metaValueMuted: {
    ...typography.text_field_auto,
    letterSpacing: 0,
  },
  metaValue: {
    ...typography.text_section_title,
    letterSpacing: 0,
  },
  metaValuePlaceholder: {
    color: colors.action,
  },
  metaValueDisabled: {
    color: colors.muted,
  },
  input: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0,
    color: "#414B53",
    padding: 0,
  },
  metaInputDisabled: {
    color: colors.muted,
  },
  typeRowValue: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  dropdownMenu: {
    position: "absolute",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.quietBorder,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dropdownOption: {
    paddingHorizontal: 16,
  },
  dropdownOptionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.quietBorder,
  },
  dropdownOptionSelected: {
    backgroundColor: colors.panel,
  },
  dropdownOptionText: {
    ...typography.text_body,
    letterSpacing: 0,
  },
  dropdownOptionTextSelected: {
    fontWeight: "800",
  },
  samplesSection: {
    gap: spacing.sm,
  },
  samplesHeader: {
    paddingTop: 16,
  },
  samplesHeading: {
    ...typography.text_caption,
  },
  addSampleButton: {
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.muted,
  },
  addSampleButtonText: {
    color: colors.ink,
  },
  removeSampleAction: {
    minHeight: 44,
    marginTop: spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  removeSampleActionPressed: {
    opacity: 0.88,
  },
  removeSampleActionText: {
    ...typography.text_secondary_body,
    color: colors.action,
    textAlign: "center",
  },
  removeSampleActionTextDisabled: {
    color: colors.muted,
  },
  scanStatusText: {
    ...typography.text_secondary_body,
    fontSize: 13,
    marginTop: 2,
  },
  completeButton: {
    backgroundColor: colors.ink,
  },
  completeButtonText: {
    color: colors.surface,
  },
  scanFooterButton: {
    backgroundColor: colors.action,
  },
  scanFooterButtonText: {
    color: colors.surface,
  },
  uploadFooter: {
    borderTopWidth: 1,
    borderTopColor: colors.quietBorder,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
    alignItems: "center",
  },
  uploadButton: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.muted,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadButtonPressed: {
    opacity: 0.88,
  },
});
