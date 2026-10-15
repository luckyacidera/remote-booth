import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen, ScreenHeader } from '@/components';
import { galleryFixtures } from '@/fixtures';
import { colors, radii, shadows, spacing, typography } from '@/theme';

import { CollagePreview } from '../components/CollagePreview';

export function GalleryScreen() {
  const router = useRouter();

  return (
    <Screen scroll>
      <ScreenHeader onBack={() => router.back()} title="My Booths" />
      <View style={styles.list}>
        {galleryFixtures.map((booth) => (
          <Pressable
            accessibilityHint="Opens the saved fixture collage"
            accessibilityLabel={`${booth.name}, ${booth.date}, ${booth.participantCount} participants`}
            accessibilityRole="button"
            key={booth.id}
            onPress={() => router.push(`/collage?layout=${booth.layout}&participants=${booth.participantCount}&frame=${booth.frameThemeId}`)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
            <CollagePreview compact frameThemeId={booth.frameThemeId} layout={booth.layout} participantCount={booth.participantCount} />
            <View style={styles.details}>
              <Text numberOfLines={1} style={styles.name}>{booth.name}</Text>
              <Text style={styles.date}>{booth.date}</Text>
              <View style={styles.peopleLine}>
                <MaterialCommunityIcons color={colors.textSecondary} name="account-multiple-outline" size={15} />
                <Text style={styles.people}>{booth.participantCount} participants</Text>
              </View>
            </View>
            <MaterialCommunityIcons color={colors.textSecondary} name="chevron-right" size={22} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing[3], paddingBottom: spacing[6], paddingTop: spacing[2] },
  row: {
    ...shadows.card,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.control,
    flexDirection: 'row',
    gap: spacing[3],
    minHeight: 88,
    padding: spacing[3],
  },
  rowPressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
  details: { flex: 1, gap: spacing[1] },
  name: { ...typography.bodyStrong, color: colors.textPrimary },
  date: { ...typography.caption, color: colors.textSecondary },
  peopleLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[1] },
  people: { ...typography.caption, color: colors.textSecondary },
});
