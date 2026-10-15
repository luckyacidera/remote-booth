import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar, PrimaryButton, Screen, ScreenHeader, StatusBadge } from '@/components';
import {
  boothFixture,
  captureRoundsForParticipants,
  getWaitingForPhotosFixture,
  parseBoothParticipantCount,
  parseFrameThemeId,
} from '@/fixtures';
import { colors, radii, spacing, typography } from '@/theme';

export function WaitingForPhotosScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ complete?: string; frame?: string; participants?: string }>();
  const participantCount = parseBoothParticipantCount(params.participants);
  const frameThemeId = parseFrameThemeId(params.frame);
  const captureRounds = captureRoundsForParticipants(participantCount);
  const expectedPhotoCount = participantCount * captureRounds;
  const waitingForPhotosFixture = getWaitingForPhotosFixture(participantCount);
  const [complete, setComplete] = useState(params.complete === 'true');

  useEffect(() => {
    if (complete) return;
    const finish = setTimeout(() => setComplete(true), 4200);
    return () => clearTimeout(finish);
  }, [complete]);

  return (
    <Screen contentContainerStyle={styles.screen} dark>
      <ScreenHeader dark title={`${boothFixture.name} ✨`} />

      <View style={styles.summary}>
        <View style={styles.readyIcon}>
          <MaterialCommunityIcons color={colors.success} name="check" size={26} />
        </View>
        <Text accessibilityRole="header" style={styles.title}>Your photos are ready</Text>
        <Text style={styles.subtitle}>{complete ? 'Everyone is in!' : 'Waiting for everyone...'}</Text>
        <Text accessibilityLiveRegion="polite" style={styles.progressCopy}>
          {complete ? `${expectedPhotoCount} of ${expectedPhotoCount} photos received` : `${expectedPhotoCount - 1} of ${expectedPhotoCount} photos received`}
        </Text>
      </View>

      <View style={styles.list}>
        {waitingForPhotosFixture.map(({ participant, status }) => {
          const resolvedStatus = complete && status === 'uploading' ? 'uploaded' : status;
          const label = resolvedStatus === 'uploaded' ? 'Uploaded' : resolvedStatus === 'uploading' ? 'Uploading...' : resolvedStatus === 'failed' ? 'Failed' : 'Reviewing';
          const badgeVariant = resolvedStatus === 'uploaded' ? 'uploaded' : resolvedStatus === 'uploading' ? 'uploading' : resolvedStatus === 'failed' ? 'failed' : 'neutral';
          return (
            <View key={participant.id} style={styles.row}>
              <Avatar name={participant.displayName} portraitIndex={participant.portraitIndex} size={40} tone={participant.avatarTone} />
              <Text style={styles.name}>{participant.displayName}</Text>
              <StatusBadge label={label} variant={badgeVariant} />
            </View>
          );
        })}
      </View>

      <View style={styles.footer}>
        {complete ? (
          <PrimaryButton
            label="View Collage"
            onPress={() => router.replace({
              pathname: '/collage',
              params: {
                frame: frameThemeId,
                layout: participantCount === 2 ? 'strip' : 'grid',
                participants: String(participantCount),
              },
            })}
          />
        ) : (
          <Text style={styles.waitingNote}>Photos appear here as each friend finishes.</Text>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing[5] },
  summary: { alignItems: 'center', gap: spacing[2], paddingTop: spacing[3] },
  readyIcon: {
    alignItems: 'center',
    backgroundColor: colors.successSoft,
    borderRadius: radii.round,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  title: { ...typography.sectionTitle, color: colors.cameraText },
  subtitle: { ...typography.body, color: colors.cameraMuted },
  progressCopy: { ...typography.bodyStrong, color: colors.cameraText, marginTop: spacing[2] },
  list: { gap: spacing[2] },
  row: {
    alignItems: 'center',
    backgroundColor: colors.cameraSurface,
    borderColor: colors.cameraBorder,
    borderRadius: radii.control,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing[3],
    minHeight: 62,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  name: { ...typography.bodyStrong, color: colors.cameraText, flex: 1 },
  footer: { flex: 1, justifyContent: 'flex-end', paddingBottom: spacing[2] },
  waitingNote: { ...typography.caption, color: colors.cameraMuted, textAlign: 'center' },
});
