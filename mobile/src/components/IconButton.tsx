import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, layout, radii } from '@/theme';

interface IconButtonProps {
  accessibilityLabel: string;
  icon: ReactNode;
  onPress: () => void;
  accessibilityHint?: string;
  selected?: boolean;
  variant?: 'light' | 'dark' | 'ghost';
}

export function IconButton({
  accessibilityLabel,
  accessibilityHint,
  icon,
  onPress,
  selected = false,
  variant = 'light',
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ selected }}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'light' && styles.light,
        variant === 'dark' && styles.dark,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}>
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: radii.round,
    height: layout.minimumTouchTarget,
    justifyContent: 'center',
    width: layout.minimumTouchTarget,
  },
  light: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  dark: {
    backgroundColor: colors.cameraSurface,
    borderColor: colors.cameraBorder,
    borderWidth: 1,
  },
  selected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
});

