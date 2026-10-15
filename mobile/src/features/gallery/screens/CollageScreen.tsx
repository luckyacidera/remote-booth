import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton, Screen, ScreenHeader, SecondaryButton } from '@/components';
import { frameThemeFixtures, parseFrameThemeId } from '@/fixtures';
import { colors, frameThemeColors, radii, spacing, typography } from '@/theme';
import type { CollageLayout, FrameThemeId } from '@/types/booth';

import { CollagePreview } from '../components/CollagePreview';

function parseCount(value: string | string[] | undefined): 1 | 2 | 3 | 4 {
  const count = Number(value);
  return count === 1 || count === 2 || count === 3 ? count : 4;
}

export function CollageScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ frame?: string; layout?: string; participants?: string }>();
  const [layout, setLayout] = useState<CollageLayout>(params.layout === 'strip' ? 'strip' : 'grid');
  const [participantCount, setParticipantCount] = useState<1 | 2 | 3 | 4>(() => parseCount(params.participants));
  const [frameThemeId, setFrameThemeId] = useState<FrameThemeId>(() => parseFrameThemeId(params.frame));
  const [saved, setSaved] = useState(false);

  const share = async () => {
    await Share.share({ message: 'Besties Night on RemoteBooth' });
  };

  return (
    <Screen scroll>
      <ScreenHeader onBack={() => router.replace('/')} title="Your RemoteBooth" />

      <View style={styles.controls}>
        <View accessibilityRole="radiogroup" style={styles.segmented}>
          {(['strip', 'grid'] as const).map((option) => (
            <Pressable
              accessibilityLabel={`${option} collage layout`}
              accessibilityRole="radio"
              accessibilityState={{ checked: layout === option }}
              key={option}
              onPress={() => setLayout(option)}
              style={[styles.segment, layout === option && styles.segmentSelected]}>
              <MaterialCommunityIcons
                color={layout === option ? colors.accentText : colors.textSecondary}
                name={option === 'strip' ? 'view-agenda-outline' : 'view-grid-outline'}
                size={17}
              />
              <Text style={[styles.segmentLabel, layout === option && styles.segmentLabelSelected]}>
                {option === 'strip' ? 'Strip' : 'Grid'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.countSelector}>
          <Text style={styles.countLabel}>People</Text>
          {[1, 2, 3, 4].map((count) => (
            <Pressable
              accessibilityLabel={`${count} participant collage`}
              accessibilityRole="radio"
              accessibilityState={{ checked: participantCount === count }}
              key={count}
              onPress={() => setParticipantCount(count as 1 | 2 | 3 | 4)}
              style={[styles.countButton, participantCount === count && styles.countButtonSelected]}>
              <Text style={[styles.countText, participantCount === count && styles.countTextSelected]}>{count}</Text>
            </Pressable>
          ))}
        </View>

        <View accessibilityRole="radiogroup" style={styles.frameSelector}>
          <Text style={styles.countLabel}>Frame</Text>
          <ScrollView
            contentContainerStyle={styles.frameOptions}
            horizontal
            showsHorizontalScrollIndicator={false}>
            {frameThemeFixtures.map((theme) => {
              const selected = theme.id === frameThemeId;
              const palette = frameThemeColors[theme.id];
              return (
                <Pressable
                  accessibilityLabel={`${theme.name} frame`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  key={theme.id}
                  onPress={() => setFrameThemeId(theme.id)}
                  style={[
                    styles.frameOption,
                    { backgroundColor: selected ? palette.paper : colors.surface, borderColor: selected ? palette.frame : colors.border },
                  ]}>
                  <View style={[styles.frameSwatch, { backgroundColor: palette.accent }]} />
                  <Text style={[styles.frameOptionText, selected && { color: palette.ink }]}>{theme.name}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>

      <View style={styles.previewArea}>
        <CollagePreview frameThemeId={frameThemeId} layout={layout} participantCount={participantCount} />
      </View>

      <View style={styles.actions}>
        <View style={styles.actionRow}>
          <View style={styles.action}>
            <SecondaryButton
              icon={<MaterialCommunityIcons color={saved ? colors.success : colors.textPrimary} name={saved ? 'check' : 'download-outline'} size={19} />}
              label={saved ? 'Saved' : 'Save'}
              onPress={() => setSaved(true)}
            />
          </View>
          <View style={styles.action}>
            <SecondaryButton
              icon={<MaterialCommunityIcons color={colors.textPrimary} name="share-variant-outline" size={19} />}
              label="Share"
              onPress={share}
            />
          </View>
        </View>
        <PrimaryButton label="Create Another Booth" onPress={() => router.replace('/create')} />
        {saved ? <Text accessibilityLiveRegion="polite" style={styles.savedMessage}>Collage saved to your fixture gallery.</Text> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  controls: { alignItems: 'center', gap: spacing[3], paddingBottom: spacing[3] },
  segmented: { backgroundColor: colors.surfaceSubtle, borderRadius: radii.control, flexDirection: 'row', padding: 3 },
  segment: { alignItems: 'center', borderRadius: 11, flexDirection: 'row', gap: spacing[1], minHeight: 38, paddingHorizontal: spacing[4] },
  segmentSelected: { backgroundColor: colors.accent },
  segmentLabel: { ...typography.caption, color: colors.textSecondary },
  segmentLabelSelected: { color: colors.accentText },
  countSelector: { alignItems: 'center', flexDirection: 'row', gap: spacing[2] },
  countLabel: { ...typography.caption, color: colors.textSecondary, marginRight: spacing[1] },
  countButton: { alignItems: 'center', borderColor: colors.border, borderRadius: radii.round, borderWidth: 1, height: 34, justifyContent: 'center', width: 34 },
  countButtonSelected: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  countText: { ...typography.caption, color: colors.textSecondary },
  countTextSelected: { color: colors.accent },
  frameSelector: { gap: spacing[2], width: '100%' },
  frameOptions: { gap: spacing[2], paddingHorizontal: spacing[1] },
  frameOption: {
    alignItems: 'center',
    borderRadius: radii.control,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing[2],
    minHeight: 44,
    paddingHorizontal: spacing[3],
  },
  frameSwatch: { borderRadius: radii.round, height: 12, width: 12 },
  frameOptionText: { ...typography.caption, color: colors.textSecondary },
  previewArea: { alignItems: 'center', minHeight: 430 },
  actions: { gap: spacing[3], paddingBottom: spacing[3], paddingTop: spacing[4] },
  actionRow: { flexDirection: 'row', gap: spacing[3] },
  action: { flex: 1 },
  savedMessage: { ...typography.caption, color: colors.success, textAlign: 'center' },
});
