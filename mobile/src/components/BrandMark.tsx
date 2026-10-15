import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      <Image
        accessibilityLabel="RemoteBooth camera bubble mark"
        contentFit="contain"
        source={require('../../assets/remote-booth/app-icon.png')}
        style={[styles.image, compact && styles.compactImage]}
      />
      {!compact ? <Text style={styles.wordmark}>RemoteBooth</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing[3],
  },
  compactContainer: {
    gap: 0,
  },
  image: {
    backgroundColor: colors.surface,
    borderRadius: radii.control,
    height: 58,
    width: 58,
  },
  compactImage: {
    borderRadius: radii.small,
    height: 38,
    width: 38,
  },
  wordmark: {
    ...typography.display,
    color: colors.textPrimary,
  },
});
