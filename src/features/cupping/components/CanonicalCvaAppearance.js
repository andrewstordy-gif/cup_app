import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TypographyAuditText as Text } from '../../../components/ui/TypographyAuditText';
import { IconButton } from '../../../components/ui/IconButton';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';

export function CvaInstructionHeading({ title, instruction, trailing, context }) {
  const [opened, setOpened] = useState(null);
  const expanded = opened === context;
  if (opened != null && !expanded) setOpened(null);
  return <>
    <View style={styles.row}>
      <View style={styles.label}>
        <Text style={styles.title}>{title}</Text>
        <IconButton name="info-circle" role="icon_status" color={colors.inkSoft}
          accessibilityLabel={`About ${title}`} onPress={() => setOpened(expanded ? null : context)}
          accessibilityState={{ expanded }} />
      </View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </View>
    {expanded ? <Text style={styles.instruction}>{instruction}</Text> : null}
  </>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  label: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', flex: 1, minWidth: 0, gap: spacing.xs },
  title: { ...typography.text_section_title, flexShrink: 1, minWidth: 0, maxWidth: '100%' },
  trailing: { flexShrink: 0, alignItems: 'flex-end' },
  instruction: { ...typography.text_secondary_body, color: colors.inkSoft, marginVertical: spacing.xs },
});
