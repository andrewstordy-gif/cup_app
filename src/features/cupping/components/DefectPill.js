import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TypographyAuditText as Text } from '../../../components/ui/TypographyAuditText';
import { AppIcon } from '../../../components/ui/AppIcon';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';

// Recorded defect presentation only; never an action or score calculation.
export function DefectPill({ label, icon, scale = 1 }) {
  return <View accessible accessibilityLabel={label} style={[styles.pill, {
    paddingVertical: 4 * scale, paddingHorizontal: spacing.sm * scale,
    gap: spacing.xs * scale, borderRadius: 15 * scale,
  }]}>
    {icon ? <View accessible={false} style={styles.iconSlot}>
      <AppIcon name={icon} role="icon_compact" size={icon === 'defect-overdeveloped' ? 14 : 12} color={colors.inkSoft} />
    </View> : null}
    <Text style={styles.label}>{label}</Text>
  </View>;
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%', backgroundColor: colors.panel },
  iconSlot: { minWidth: 16, minHeight: 16, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  label: { ...typography.text_caption, color: colors.inkSoft, lineHeight: 16, letterSpacing: 0, textTransform: 'none', flexShrink: 1 },
});
