import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TypographyAuditText as Text } from '../../../components/ui/TypographyAuditText';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';

export function CvaInstructionHeading({ title, trailing }) {
  return <View style={styles.row}>
    <Text style={styles.title}>{title}</Text>
    {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
  </View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  title: { ...typography.text_section_title, flex: 1, flexShrink: 1, minWidth: 0 },
  trailing: { flexShrink: 0, alignItems: 'flex-end' },
});
