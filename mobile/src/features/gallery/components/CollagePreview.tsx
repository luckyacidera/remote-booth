import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { FixturePortrait } from '@/components';
import { participantFixtures } from '@/fixtures';
import { colors, frameThemeColors, radii, shadows, spacing, typography } from '@/theme';
import type { CollageLayout, FrameThemeId, GalleryParticipantCount } from '@/types/booth';

interface CollagePreviewProps {
  participantCount: GalleryParticipantCount;
  layout: CollageLayout;
  frameThemeId?: FrameThemeId;
  compact?: boolean;
  title?: string;
  date?: string;
}

const frameIconByTheme: Record<FrameThemeId, keyof typeof MaterialCommunityIcons.glyphMap> = {
  classic: 'heart-outline',
  spotify: 'music-note',
  instagram: 'camera-outline',
  scrapbook: 'content-cut',
  midnight: 'weather-night',
};

function gridCellStyle(count: number, index: number): ViewStyle {
  if (count === 1) return styles.singleCell;
  if (count === 2) return styles.halfCell;
  if (count === 3 && index === 2) return styles.wideCell;
  return styles.quarterCell;
}

export function CollagePreview({
  participantCount,
  layout,
  frameThemeId = 'classic',
  compact = false,
  title = 'Besties Night',
  date = 'Aug 18, 2026',
}: CollagePreviewProps) {
  const people = participantFixtures.slice(0, participantCount);
  const photoSlots = participantCount === 2 ? [...people, ...people] : people;
  const palette = frameThemeColors[frameThemeId];

  if (compact) {
    return (
      <View style={[styles.thumbnail, { backgroundColor: palette.frame }]}>
        <View style={[styles.thumbnailPhotos, layout === 'strip' && styles.thumbnailStrip]}>
          {photoSlots.map((participant, index) => (
            <FixturePortrait
              key={`${participant.id}-${index}`}
              index={participant.portraitIndex}
              style={layout === 'strip' ? styles.thumbnailStripCell : styles.thumbnailGridCell}
            />
          ))}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.frame,
        layout === 'strip' ? styles.stripFrame : styles.gridFrame,
        { backgroundColor: palette.paper, borderColor: palette.frame },
      ]}>
      <View style={styles.frameTitleLine}>
        <MaterialCommunityIcons color={palette.accent} name={frameIconByTheme[frameThemeId]} size={17} />
        <Text numberOfLines={1} style={[styles.frameTitle, { color: palette.ink }]}>{title}</Text>
        <MaterialCommunityIcons color={palette.accent} name="star-four-points-outline" size={17} />
      </View>

      <View style={[styles.photos, layout === 'strip' ? styles.stripPhotos : styles.gridPhotos]}>
        {photoSlots.map((participant, index) => (
          <FixturePortrait
            accessibilityLabel={`${participant.displayName}, photo ${Math.floor(index / participantCount) + 1}, in the final booth result`}
            key={`${participant.id}-${index}`}
            index={participant.portraitIndex}
            style={[
              styles.photoCell,
              layout === 'strip' ? styles.stripCell : gridCellStyle(photoSlots.length, index),
            ] as ViewStyle[]}
          />
        ))}
      </View>

      <View style={styles.dateLine}>
        <Text style={[styles.date, { color: palette.ink }]}>{date}</Text>
        <MaterialCommunityIcons color={palette.accent} name={frameIconByTheme[frameThemeId]} size={16} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    ...shadows.card,
    alignSelf: 'center',
    borderRadius: radii.small,
    borderWidth: 7,
    gap: spacing[2],
    padding: spacing[2],
  },
  stripFrame: { width: 182 },
  gridFrame: { maxWidth: 330, width: '100%' },
  frameTitleLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[1], justifyContent: 'center' },
  frameTitle: { ...typography.sectionTitle, flexShrink: 1, textAlign: 'center' },
  photos: { backgroundColor: colors.surface, overflow: 'hidden' },
  stripPhotos: { gap: 3 },
  gridPhotos: { flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
  photoCell: { borderRadius: 2 },
  stripCell: { height: 92, width: '100%' },
  singleCell: { height: 260, width: '100%' },
  halfCell: { height: 150, width: '49%' },
  quarterCell: { height: 126, width: '49%' },
  wideCell: { height: 116, width: '100%' },
  dateLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[1], justifyContent: 'center' },
  date: { ...typography.caption },
  thumbnail: {
    alignItems: 'center',
    borderRadius: radii.small,
    height: 68,
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 5,
    width: 104,
  },
  thumbnailPhotos: { flexDirection: 'row', flexWrap: 'wrap', gap: 2, height: '100%', width: '100%' },
  thumbnailStrip: { alignContent: 'center', flexDirection: 'column', flexWrap: 'nowrap', width: 24 },
  thumbnailGridCell: { height: '48%', width: '48%' },
  thumbnailStripCell: { flex: 1, width: '100%' },
});
