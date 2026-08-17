import { ArrowLeft } from 'phosphor-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '@/theme';

import { IconButton } from './IconButton';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
  dark?: boolean;
}

export function ScreenHeader({ title, onBack, right, dark = false }: ScreenHeaderProps) {
  const iconColor = dark ? colors.cameraText : colors.textPrimary;

  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {onBack ? (
          <IconButton
            accessibilityLabel="Go back"
            icon={<ArrowLeft color={iconColor} size={22} weight="bold" />}
            onPress={onBack}
            variant={dark ? 'dark' : 'ghost'}
          />
        ) : null}
      </View>
      <Text numberOfLines={1} style={[styles.title, dark && styles.titleDark]}>
        {title}
      </Text>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 56,
    paddingVertical: spacing[1],
  },
  side: {
    alignItems: 'flex-start',
    minWidth: 52,
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  titleDark: {
    color: colors.cameraText,
  },
});

