import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';

export type StatusBadgeVariant = 'neutral' | 'ready' | 'waiting' | 'reconnecting' | 'offline' | 'uploaded' | 'uploading' | 'failed';

interface StatusBadgeProps {
  label: string;
  variant?: StatusBadgeVariant;
}

const variantStyles = {
  neutral: { background: colors.surfaceSubtle, foreground: colors.textSecondary },
  ready: { background: colors.successSoft, foreground: colors.success },
  waiting: { background: colors.warningSoft, foreground: colors.warning },
  reconnecting: { background: colors.warningSoft, foreground: colors.warning },
  offline: { background: colors.errorSoft, foreground: colors.error },
  uploaded: { background: colors.successSoft, foreground: colors.success },
  uploading: { background: colors.accentSoft, foreground: colors.accent },
  failed: { background: colors.errorSoft, foreground: colors.error },
} as const;

function StatusIcon({ variant, color }: { variant: StatusBadgeVariant; color: string }) {
  switch (variant) {
    case 'ready':
    case 'uploaded':
      return <MaterialCommunityIcons color={color} name="check-circle" size={14} />;
    case 'waiting':
    case 'reconnecting':
    case 'uploading':
      return <MaterialCommunityIcons color={color} name="clock-outline" size={14} />;
    case 'offline':
    case 'failed':
      return <MaterialCommunityIcons color={color} name="cloud-off-outline" size={14} />;
    default:
      return <MaterialCommunityIcons color={color} name="wifi" size={14} />;
  }
}

export function StatusBadge({ label, variant = 'neutral' }: StatusBadgeProps) {
  const palette = variantStyles[variant];

  return (
    <View
      accessibilityLabel={label}
      style={[styles.container, { backgroundColor: palette.background }]}>
      <StatusIcon color={palette.foreground} variant={variant} />
      <Text style={[styles.label, { color: palette.foreground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radii.round,
    flexDirection: 'row',
    gap: spacing[1],
    minHeight: 28,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
  },
  label: {
    ...typography.caption,
  },
});
