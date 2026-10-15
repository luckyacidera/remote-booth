import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, frameThemeColors, radii, spacing, typography } from '@/theme';
import type { FrameTheme, FrameThemeId } from '@/types/booth';

import { FixturePortrait } from './FixturePortrait';

interface FrameThemeOptionProps {
  theme: FrameTheme;
  selected: boolean;
  onPress: () => void;
}

const iconByTheme: Record<FrameThemeId, keyof typeof MaterialCommunityIcons.glyphMap> = {
  classic: 'heart-outline',
  spotify: 'music-note',
  instagram: 'camera-outline',
  scrapbook: 'content-cut',
  midnight: 'weather-night',
};

export function FrameThemeOption({ theme, selected, onPress }: FrameThemeOptionProps) {
  const palette = frameThemeColors[theme.id];

  return (
    <Pressable
      accessibilityLabel={`${theme.name} frame`}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}>
      <View
        style={[
          styles.preview,
          { backgroundColor: palette.paper, borderColor: selected ? colors.accent : palette.frame },
        ]}>
        <View style={styles.photoRow}>
          <FixturePortrait index={0} style={styles.photo} />
          <FixturePortrait index={1} style={styles.photo} />
        </View>
        <MaterialCommunityIcons color={palette.accent} name={iconByTheme[theme.id]} size={14} />
        {selected ? (
          <View style={styles.check}>
            <MaterialCommunityIcons color={colors.accentText} name="check" size={11} />
          </View>
        ) : null}
      </View>
      <Text numberOfLines={1} style={[styles.label, selected && styles.selectedLabel]}>{theme.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: { gap: spacing[2], width: 86 },
  pressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  preview: {
    alignItems: 'center',
    borderRadius: radii.input,
    borderWidth: 2,
    gap: spacing[1],
    height: 66,
    justifyContent: 'center',
    overflow: 'hidden',
    padding: spacing[1],
    position: 'relative',
  },
  photoRow: { flexDirection: 'row', gap: 2 },
  photo: { borderRadius: 2, height: 36, width: 28 },
  check: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radii.round,
    height: 18,
    justifyContent: 'center',
    position: 'absolute',
    right: 4,
    top: 4,
    width: 18,
  },
  label: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
  selectedLabel: { color: colors.accent, fontWeight: '700' },
});
