import { WifiHigh, WifiSlash } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';
import type { Booth } from '@/types/booth';

interface ConnectionStatusProps {
  status: Booth['connection'];
}

export function ConnectionStatus({ status }: ConnectionStatusProps) {
  const connected = status === 'connected';
  const label = connected ? 'Connected' : status === 'reconnecting' ? 'Reconnecting' : 'Connection lost';
  const foreground = connected ? colors.success : status === 'reconnecting' ? colors.warning : colors.error;
  const background = connected ? colors.successSoft : status === 'reconnecting' ? colors.warningSoft : colors.errorSoft;

  return (
    <View accessibilityLiveRegion="polite" style={[styles.container, { backgroundColor: background }]}>
      {connected ? <WifiHigh color={foreground} size={17} weight="bold" /> : <WifiSlash color={foreground} size={17} weight="bold" />}
      <Text style={[styles.label, { color: foreground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radii.round,
    flexDirection: 'row',
    gap: spacing[2],
    minHeight: 32,
    paddingHorizontal: spacing[3],
  },
  label: {
    ...typography.caption,
  },
});

