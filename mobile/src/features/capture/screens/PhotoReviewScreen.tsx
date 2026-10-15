import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton, Screen, ScreenHeader, SecondaryButton } from '@/components';
import {
  boothFixture,
  captureRoundsForParticipants,
  parseBoothParticipantCount,
  parseCaptureRound,
  parseFrameThemeId,
  photoReviewFixtures,
} from '@/fixtures';
import { colors, radii, spacing, typography } from '@/theme';
import type { PhotoReviewState } from '@/types/booth';

function parseState(value: string | string[] | undefined): PhotoReviewState {
  return value === 'uploading' || value === 'uploaded' || value === 'failed' ? value : 'review';
}

export function PhotoReviewScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    code?: string;
    frame?: string;
    participants?: string;
    round?: string;
    state?: string;
  }>();
  const code = params.code ?? boothFixture.code;
  const participantCount = parseBoothParticipantCount(params.participants);
  const frameThemeId = parseFrameThemeId(params.frame);
  const round = parseCaptureRound(params.round);
  const totalRounds = captureRoundsForParticipants(participantCount);
  const [state, setState] = useState<PhotoReviewState>(() => parseState(params.state));
  const [shouldAdvance, setShouldAdvance] = useState(false);
  const fixture = photoReviewFixtures[state];

  useEffect(() => {
    if (state !== 'uploading' || !shouldAdvance) return;
    const uploaded = setTimeout(() => setState('uploaded'), 1200);
    return () => clearTimeout(uploaded);
  }, [shouldAdvance, state]);

  useEffect(() => {
    if (state !== 'uploaded' || !shouldAdvance) return;
    const next = setTimeout(() => {
      if (round < totalRounds) {
        router.replace({
          pathname: '/booth/[code]/camera',
          params: {
            code,
            frame: frameThemeId,
            participants: String(participantCount),
            round: '2',
          },
        });
        return;
      }

      router.replace({
        pathname: '/waiting-for-photos',
        params: {
          frame: frameThemeId,
          participants: String(participantCount),
        },
      });
    }, 700);
    return () => clearTimeout(next);
  }, [code, frameThemeId, participantCount, round, router, shouldAdvance, state, totalRounds]);

  const beginFixtureUpload = () => {
    setShouldAdvance(true);
    setState('uploading');
  };

  const retake = () => {
    router.replace({
      pathname: '/booth/[code]/camera',
      params: {
        code,
        frame: frameThemeId,
        participants: String(participantCount),
        round: String(round),
      },
    });
  };

  return (
    <Screen contentContainerStyle={styles.screen} dark>
      <ScreenHeader dark onBack={() => router.back()} title={`${boothFixture.name} ✨`} />
      <Text style={styles.peopleCount}>
        {participantCount} people{totalRounds > 1 ? `, photo ${round} of ${totalRounds}` : ''}
      </Text>

      <View style={styles.photoFrame}>
        <Image
          accessibilityLabel="Your captured fixture photo for Besties Night"
          contentFit="cover"
          source={require('../../../../assets/remote-booth/camera-preview.jpg')}
          style={styles.photo}
        />
      </View>

      <View style={styles.statusArea}>
        <View style={styles.statusLine}>
          {state === 'uploaded' ? <MaterialCommunityIcons color={colors.success} name="check-circle" size={19} /> : null}
          {state === 'failed' ? <MaterialCommunityIcons color={colors.error} name="alert-circle" size={19} /> : null}
          <Text accessibilityLiveRegion="polite" style={[styles.status, state === 'failed' && styles.failedStatus]}>
            {fixture.label}
          </Text>
        </View>
        {fixture.progress !== undefined ? (
          <View style={styles.progressLine}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${fixture.progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{fixture.progress}%</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.actions}>
        {state === 'review' ? (
          <>
            <View style={styles.action}><SecondaryButton accessibilityHint={`Returns to the camera for photo ${round}`} label="Retake" onPress={retake} /></View>
            <View style={styles.action}><PrimaryButton label="Use Photo" onPress={beginFixtureUpload} /></View>
          </>
        ) : null}
        {state === 'failed' ? (
          <>
            <View style={styles.action}><SecondaryButton accessibilityHint={`Returns to the camera for photo ${round}`} label="Retake" onPress={retake} /></View>
            <View style={styles.action}><PrimaryButton label="Retry" onPress={beginFixtureUpload} /></View>
          </>
        ) : null}
        {state === 'uploading' ? <SecondaryButton label="Cancel" onPress={() => { setShouldAdvance(false); setState('review'); }} /> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing[2] },
  peopleCount: { ...typography.caption, color: colors.cameraMuted, marginTop: -spacing[2], textAlign: 'center' },
  photoFrame: {
    borderColor: colors.surface,
    borderRadius: radii.media,
    borderWidth: 4,
    flex: 1,
    marginTop: spacing[2],
    maxHeight: 500,
    overflow: 'hidden',
  },
  photo: { height: '100%', width: '100%' },
  statusArea: { gap: spacing[3], paddingVertical: spacing[3] },
  statusLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[2] },
  status: { ...typography.secondaryBody, color: colors.cameraText },
  failedStatus: { color: colors.error },
  progressLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[3] },
  progressTrack: { backgroundColor: colors.cameraBorder, borderRadius: 3, flex: 1, height: 6, overflow: 'hidden' },
  progressFill: { backgroundColor: colors.accent, borderRadius: 3, height: '100%' },
  progressText: { ...typography.caption, color: colors.cameraText, width: 36 },
  actions: { flexDirection: 'row', gap: spacing[3], paddingBottom: spacing[1] },
  action: { flex: 1 },
});
