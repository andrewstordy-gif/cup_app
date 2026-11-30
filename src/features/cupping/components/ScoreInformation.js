import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { TypographyAuditText as Text } from '../../../components/ui/TypographyAuditText';
import { IconButton, CloseButton } from '../../../components/ui/IconButton';
import { full_page_button as FullPageButton } from '../../../components/ui/full_page_button';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';

const contextIdentities = new WeakMap();
function contextIdentity(value) {
  if (value && (typeof value === 'object' || typeof value === 'function')) {
    if (!contextIdentities.has(value)) contextIdentities.set(value, Symbol());
    return contextIdentities.get(value);
  }
  return value;
}

// Keep only opaque render identities/revisions in dialog state, never responses.
// Clear during render so collapsing/reopening or changing a result cannot revive
// a previously opened dialog, even before passive effects have run.
export function useScoreInformation(context) {
  const identities = context.map(contextIdentity);
  const [openedFor, setOpenedFor] = useState(null);
  const visible = Boolean(context[0] && openedFor && openedFor.length === identities.length &&
    identities.every((value, index) => Object.is(value, openedFor[index])));
  if (openedFor && !visible) setOpenedFor(null);
  return { visible, onOpen: event => { event?.stopPropagation?.(); if (context[0]) setOpenedFor(identities); },
    onDismiss: event => { event?.stopPropagation?.(); setOpenedFor(null); } };
}

export function ScoreInformation({ heading = 'Final score', paragraphs = [], visible, onOpen, onDismiss }) {
  const content = paragraphs.filter(value => typeof value === 'string' && value.length > 0);
  return <>
    <View style={styles.headingRow}>
      <Text style={styles.heading}>{heading}</Text>
      {content.length ? <IconButton name="info-circle" role="icon_status" color={colors.inkSoft}
        accessibilityLabel="About this score" onPress={onOpen} style={styles.infoButton} /> : null}
    </View>
    {visible && content.length ? <Modal transparent visible animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onDismiss} accessibilityLabel="Dismiss score information" />
        <View style={styles.dialog} accessibilityViewIsModal>
          <CloseButton onPress={onDismiss} accessibilityLabel="Close score information" style={styles.closeButton} />
          <Text style={styles.title}>About this score</Text>
          <ScrollView style={styles.messageScroll} contentContainerStyle={styles.messages}>
            {content.map((paragraph, index) => <Text key={index} style={styles.message}>{paragraph}</Text>)}
          </ScrollView>
          <FullPageButton label="Done" accessibilityLabel="Done" onPress={onDismiss} />
        </View>
      </View>
    </Modal> : null}
  </>;
}

// Same neutral dialog/control pattern as WarningDialog; the bounded scroll body
// is local because long provenance must remain readable with enlarged text.
const styles = StyleSheet.create({
  headingRow: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.xs },
  heading: { ...typography.text_caption, color: colors.inkSoft, flexShrink: 1 },
  infoButton: { minWidth: 44, minHeight: 44, flexShrink: 0 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.35)', justifyContent: 'center', padding: spacing.md },
  dialog: { maxHeight: '90%', borderWidth: 1, borderColor: colors.border, borderRadius: 14,
    backgroundColor: colors.surface, padding: spacing.md, gap: spacing.sm },
  closeButton: { position: 'absolute', top: 8, right: 8, width: 44, height: 44, zIndex: 1 },
  title: { ...typography.text_body, paddingRight: 44 },
  messageScroll: { flexShrink: 1 },
  messages: { gap: spacing.sm },
  message: { ...typography.text_secondary_body, lineHeight: 20 },
});
