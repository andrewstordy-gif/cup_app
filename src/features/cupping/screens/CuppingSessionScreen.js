import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from "react-native";
import { IconButton } from "../../../components/ui/IconButton";
import Ionicons from "@expo/vector-icons/Ionicons";
import { TypographyAuditText as Text } from "../../../components/ui/TypographyAuditText";
import { Header } from "../../../components/ui/Header";
import { ScreenFooter } from "../../../components/ui/ScreenFooter";
import { WarningDialog } from "../../../components/ui/WarningDialog";
import { colors } from "../../../theme/colors";
import { spacing } from "../../../theme/spacing";
import { typography } from "../../../theme/typography";
import {
  deleteSessionById,
  getSessionSetupAccess,
  getLocalTastingPresentation,
  getSessionSampleFinalStatus,
  listSessions,
} from "../../../data/sessionRepository";
import { logAppError } from "../../../services/errorLogger";
import {
  getSessionStatusBadgeLabel,
} from "../constants/sessionDetails";
import { SessionStatusBadge } from "../../style-guide/components/SessionStatusBadge";
import { isPinnedForm } from "../../forms/sessionFormRoute";
import { projectSavedSessionIdentity } from "./savedSessionIdentity";

function CuppingSessionCard({ item, scale, onPress, onDelete }) {
  return (
    <View style={styles.sessionRow}>
      <Pressable
        onPress={() => onPress(item)}
        style={({ pressed }) => [styles.sessionOpen, { paddingVertical: 18 * scale, gap: spacing.xs * scale }, pressed && styles.sessionCardPressed]}
        accessibilityRole="button"
        accessibilityLabel={[`Open session ${item.title}${item.code ? `, ${item.code}` : ""}`, item.formLabel, item.category, item.date, item.statusLabel, item.uploadStatusLabel].filter(Boolean).join(", ")}
      >
        <Text style={styles.sessionTitle}>{item.title}</Text>
        <Text style={styles.sessionCategory}>{[item.formLabel, item.category].filter(Boolean).join(" · ")}</Text>
        {item.code ? <Text style={styles.sessionDate}>{item.code}</Text> : null}
        <View style={[styles.cardFooter, { gap: spacing.sm * scale }]}>
          <Text style={styles.sessionDate}>{item.date}</Text>
          <SessionStatusBadge status={item.statusLabel} />
        </View>
        {item.uploadStatusLabel && item.uploadStatusLabel !== "Not uploaded" ? <Text style={styles.sessionDate}>{item.uploadStatusLabel}</Text> : null}
      </Pressable>
      <View style={{ marginTop: 10 * scale }}>
        <IconButton name="close" color={colors.inkSoft}
          onPress={(event) => {
            event?.stopPropagation?.();
            onDelete(item);
          }}
          accessibilityLabel={`Delete session ${item.title}${item.code ? `, ${item.code}` : ""}`}
        />
      </View>
    </View>
  );
}

function EmptyState({ title, body }) {
  return (
    <View style={styles.emptyBlock}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>
  );
}

export function CuppingSessionScreen({
  onBackPress,
  onNewSessionPress,
  onSessionPress,
}) {
  const { width } = useWindowDimensions();
  const scale = Math.min(Math.max(width / 616, 0.58), 1.05);
  const [sessions, setSessions] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const deleteOperationRef = useRef(null);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState("");

  useEffect(() => {
    let isCancelled = false;

    const loadSessions = async () => {
      setIsLoading(true);
      setLoadError("");
      try {
        const rows = await listSessions();
        const sessionRows = await Promise.all(
          rows.map(async (row, index) => {
            const [presentation, sampleStatusById] = await Promise.all([
              getLocalTastingPresentation(row.id, { purpose: 'tasting' }),
              getSessionSampleFinalStatus(row.id),
            ]);
            const loadedSession = presentation.session;
            if (!loadedSession || loadedSession.id !== row.id) throw new Error('Session presentation is unavailable.');
            const samples = loadedSession?.samples || [];
            const visibleIdentity = projectSavedSessionIdentity(loadedSession, { allowOpen: true });
            const access = await getSessionSetupAccess(row.id);
            const statusLabel = getSessionStatusBadgeLabel({
              sessionId: row.id,
              tastingPresentation: presentation,
              samples,
              sampleStatusById,
              isSessionComplete: String(row.status || "").toLowerCase() === "complete",
            });

            return {
              id: row.id,
              canManageSetup: access.canManageSetup,
              title: visibleIdentity.sessionName || row.sessionDisplayId || "Untitled Session",
              code: visibleIdentity.identityHidden ? `Session ${index + 1}` : "",
              category: visibleIdentity.sessionType,
              formLabel: isPinnedForm(loadedSession, 1) ? "SCA CVA" : isPinnedForm(loadedSession, 2) ? "SCA Legacy" : "",
              status: row.status || "new",
              statusLabel,
              uploadStatusLabel: presentation.tasting?.activeSelection === true && typeof presentation.tasting?.isLocalCreator === 'boolean' &&
                ['Pending', 'In Progress', 'Complete'].includes(statusLabel) ? 'Not uploaded' : null,
              date: visibleIdentity.sessionDate,
            };
          })
        );
        if (isCancelled) return;
        setSessions(sessionRows);
      } catch (error) {
        if (!isCancelled) {
          setLoadError("Failed to load saved sessions.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadSessions();
    return () => { isCancelled = true; };
  }, []);

  const filteredSessions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return sessions;
    }

    return sessions.filter((session) =>
      [
        session.title,
        session.code,
        session.category,
        session.formLabel,
        session.statusLabel,
        session.date,
      ].some((value) => String(value || "").toLowerCase().includes(normalizedQuery))
    );
  }, [query, sessions]);

  const closeDeleteDialog = () => {
    setDeleteCandidate(null);
  };

  const handleConfirmDelete = async () => {
    if (deleteOperationRef.current) return;
    if (!deleteCandidate?.id) {
      closeDeleteDialog();
      return;
    }

    const sessionToDelete = deleteCandidate;
    const operation = { sessionId: sessionToDelete.id };
    deleteOperationRef.current = operation;

    try {
      await deleteSessionById(sessionToDelete.id);
      setSessions((prev) => prev.filter((session) => session.id !== sessionToDelete.id));
      setDeleteCandidate(current => current?.id === sessionToDelete.id ? null : current);
    } catch (error) {
      void logAppError({
        screen: "CuppingSessionScreen",
        route: "Sessions",
        flow: "delete_session",
        friendlyMessage: "Delete failed.",
        error: new Error("Delete failed."),
      });
      setDeleteCandidate(current => current?.id === sessionToDelete.id ? null : current);
      setDeleteErrorMessage("Delete failed.");
    } finally {
      if (deleteOperationRef.current === operation) deleteOperationRef.current = null;
    }
  };

  return (
    <View style={styles.screen}>
      <Header
        title="Sessions"
        variant="back"
        onBackPress={onBackPress}
        backAccessibilityLabel="Back"
      />

      <View
        style={[
          styles.searchBar,
          {
            marginHorizontal: 16 * scale,
            marginVertical: 12 * scale,
          },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.inkSoft} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search sessions"
          placeholderTextColor={colors.inkSoft}
          style={styles.searchInput}
          clearButtonMode="while-editing"
          accessibilityLabel="Search sessions"
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: 16 * scale,
            paddingTop: 0,
            paddingBottom: 48 * scale,
            gap: 0,
          },
        ]}
      >
        {filteredSessions.map((session) => (
          <CuppingSessionCard
            key={session.id}
            item={session}
            scale={scale}
            onPress={onSessionPress || (() => {})}
            onDelete={setDeleteCandidate}
          />
        ))}

        {loadError ? (
          <EmptyState title="Load error" body={loadError} />
        ) : null}

        {!loadError && isLoading ? (
          <EmptyState title="Loading" body="Loading saved sessions…" />
        ) : null}

        {!loadError && !isLoading && sessions.length === 0 ? (
          <EmptyState title="No sessions" body="No sessions found for the selected filter." />
        ) : null}

        {!loadError && !isLoading && sessions.length > 0 && filteredSessions.length === 0 ? (
          <EmptyState title="No matches" body="No sessions match your search." />
        ) : null}
      </ScrollView>

      <ScreenFooter
        label="ADD SESSION"
        onPress={onNewSessionPress || (() => {})}
        accessibilityLabel="Add session"
      />

      <WarningDialog
        visible={Boolean(deleteCandidate)}
        title="Delete Session?"
        message={
          deleteCandidate
            ? `Delete "${deleteCandidate.title}${deleteCandidate.code ? ` (${deleteCandidate.code})` : ""}"? This permanently deletes this local session, its samples, saved scores and notes from this device. Physical cups, other copies and any results already uploaded remain unchanged.`
            : ""
        }
        okLabel="Cancel"
        onDismiss={closeDeleteDialog}
        onOk={closeDeleteDialog}
        secondaryLabel="Delete"
        onSecondary={handleConfirmDelete}
      />

      <WarningDialog
        visible={Boolean(deleteErrorMessage)}
        title="Delete Failed"
        message={deleteErrorMessage}
        okLabel="OK"
        onDismiss={() => setDeleteErrorMessage("")}
        onOk={() => setDeleteErrorMessage("")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Session list
  listContent: {
    flexGrow: 1,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.input,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    ...typography.text_body,
    color: colors.ink,
    padding: 0,
    letterSpacing: 0,
  },

  // Quiet divider rows; open and delete are separate controls.
  sessionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderBottomWidth: 1,
    borderBottomColor: colors.quietBorder,
  },
  sessionOpen: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    alignItems: "stretch",
  },
  sessionCardPressed: { opacity: 0.7 },
  cardFooter: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  sessionTitle: {
    ...typography.text_body,
    letterSpacing: 0,
    flexShrink: 1,
  },
  sessionCategory: {
    ...typography.text_secondary_body,
    color: colors.inkSoft,
    letterSpacing: 0,
  },
  sessionDate: {
    ...typography.text_secondary_body,
    color: colors.inkSoft,
    letterSpacing: 0,
  },

  // Empty / error state
  emptyBlock: {
    paddingVertical: spacing.lg,
    alignItems: "center",
    gap: spacing.xs,
  },
  emptyTitle: {
    ...typography.text_body,
  },
  emptyBody: {
    ...typography.text_secondary_body,
    textAlign: "center",
  },

});
