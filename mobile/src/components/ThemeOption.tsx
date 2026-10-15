import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, themePreviewColors, typography } from '@/theme';
import type { BoothTheme, ThemeId } from '@/types/booth';

interface ThemeOptionProps {
  theme: BoothTheme;
  selected: boolean;
  onPress: () => void;
}

const previewByTheme: Record<ThemeId, (typeof themePreviewColors)[keyof typeof themePreviewColors]> = {
  classic: themePreviewColors.classic,
  monochrome: themePreviewColors.monochrome,
  vintage: themePreviewColors.vintage,
  film: themePreviewColors.film,
};

export function ThemeOption({ theme, selected, onPress }: ThemeOptionProps) {
  const preview = previewByTheme[theme.id];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`${theme.name} theme`}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.container, selected && styles.selected, pressed && styles.pressed]}>
      <View style={[styles.preview, { backgroundColor: preview.background }]}>
        <Image
          contentFit="cover"
          source={require('../../assets/remote-booth/camera-preview.jpg')}
          style={styles.previewImage}
        />
        <View style={[styles.previewTint, { backgroundColor: preview.background }]} />
        {selected ? (
          <View style={styles.check}>
            <MaterialCommunityIcons color={colors.accentText} name="check" size={12} />
          </View>
        ) : null}
      </View>
      <Text style={[styles.label, selected && styles.selectedLabel]}>{theme.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: colors.border,
    borderRadius: radii.control,
    borderWidth: 1,
    gap: spacing[1],
    padding: spacing[1],
    width: 78,
  },
  selected: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
  },
  pressed: {
    opacity: 0.86,
  },
  preview: {
    alignItems: 'center',
    borderRadius: radii.small,
    height: 60,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  previewImage: {
    ...StyleSheet.absoluteFill,
  },
  previewTint: {
    ...StyleSheet.absoluteFill,
    opacity: 0.2,
  },
  check: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radii.round,
    height: 22,
    justifyContent: 'center',
    position: 'absolute',
    right: spacing[1],
    top: spacing[1],
    width: 22,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  selectedLabel: {
    color: colors.accent,
  },
});
