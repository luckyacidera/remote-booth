import { CheckCircle, Clock, CloudSlash, WifiHigh } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';

export type StatusBadgeVariant = 'neutral' | 'ready' | 'waiting' | 'reconnecting' | 'offline';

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
} as const;

function StatusIcon({ variant, color }: { variant: StatusBadgeVariant; color: string }) {
  switch (variant) {
    case 'ready':
      return <CheckCircle color={color} size={14} weight="fill" />;
    case 'waiting':
    case 'reconnecting':
      return <Clock color={color} size={14} weight="bold" />;
    case 'offline':
      return <CloudSlash color={color} size={14} weight="bold" />;
    default:
      return <WifiHigh color={color} size={14} weight="bold" />;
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

