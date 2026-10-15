import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar, IconButton, PrimaryButton, Screen } from '@/components';
import {
  boothFixture,
  captureRoundsForParticipants,
  countdownFixture,
  parseBoothParticipantCount,
  parseCaptureRound,
  parseFrameThemeId,
  participantFixtures,
} from '@/fixtures';
import { colors, radii, spacing, typography } from '@/theme';

export function CameraFixtureScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ code: string; frame?: string; participants?: string; round?: string }>();
  const code = params.code ?? boothFixture.code;
  const participantCount = parseBoothParticipantCount(params.participants);
  const frameThemeId = parseFrameThemeId(params.frame);
  const round = parseCaptureRound(params.round);
  const totalRounds = captureRoundsForParticipants(participantCount);
  const participants = participantFixtures.slice(0, participantCount);

  const startFixtureCountdown = () => {
    router.push({
      pathname: '/booth/[code]/countdown',
      params: {
        captureAtMs: String(Date.now() + countdownFixture.durationMs),
        code,
        frame: frameThemeId,
        participants: String(participantCount),
        round: String(round),
      },
    });
  };

  return (
    <Screen contentContainerStyle={styles.screen} dark padded={false}>
      <View style={styles.preview}>
        <Image
          accessibilityLabel="Fixture of your local camera preview with one person smiling"
          contentFit="cover"
          source={require('../../../../assets/remote-booth/camera-preview.jpg')}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.topShade} />
        <View style={styles.bottomShade} />

        <View style={styles.topOverlay}>
          <View style={styles.header}>
            <IconButton
              accessibilityLabel="Go back"
              icon={<MaterialCommunityIcons color={colors.cameraText} name="chevron-left" size={25} />}
              onPress={() => router.back()}
              variant="ghost"
            />
            <View style={styles.titleGroup}>
              <View style={styles.titleLine}>
                <Text style={styles.title}>{boothFixture.name}</Text>
                <MaterialCommunityIcons color={colors.accentPink} name="star-four-points" size={14} />
              </View>
              <Text style={styles.peopleCount}>{participants.length} people</Text>
              {totalRounds > 1 ? <Text style={styles.roundCopy}>Photo {round} of {totalRounds}</Text> : null}
            </View>
            <View style={styles.headerSpacer} />
          </View>

          <View accessibilityLabel="Participant readiness" style={styles.avatarRow}>
            {participants.map((participant) => (
              <Avatar
                key={participant.id}
                name={participant.displayName}
                portraitIndex={participant.portraitIndex}
                size={40}
                status="ready"
                tone={participant.avatarTone}
              />
            ))}
          </View>

          <View style={styles.messageCard}>
            <MaterialCommunityIcons color={colors.cameraText} name="camera-outline" size={16} />
            <Text style={styles.message}>Your friends are using their own cameras.</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <IconButton
            accessibilityLabel="Flash fixture control"
            icon={<MaterialCommunityIcons color={colors.cameraText} name="flash" size={22} />}
            onPress={() => undefined}
            variant="dark"
          />
          <View style={styles.readyButton}>
            <PrimaryButton label="I'm Ready" onPress={startFixtureCountdown} />
          </View>
          <IconButton
            accessibilityLabel="Switch camera fixture control"
            icon={<MaterialCommunityIcons color={colors.cameraText} name="camera-flip-outline" size={22} />}
            onPress={() => undefined}
            variant="dark"
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  preview: {
    backgroundColor: colors.cameraSurface,
    flex: 1,
    overflow: 'hidden',
  },
  topShade: {
    backgroundColor: colors.overlayStrong,
    height: 190,
    left: 0,
    opacity: 0.88,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  bottomShade: {
    backgroundColor: colors.overlayStrong,
    bottom: 0,
    height: 118,
    left: 0,
    opacity: 0.9,
    position: 'absolute',
    right: 0,
  },
  topOverlay: {
    gap: spacing[2],
    paddingHorizontal: spacing[5],
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 48,
  },
  headerSpacer: { height: 44, width: 44 },
  titleGroup: { alignItems: 'center', flex: 1 },
  titleLine: { alignItems: 'center', flexDirection: 'row', gap: spacing[1] },
  title: { ...typography.secondaryBody, color: colors.cameraText, fontWeight: '700' },
  peopleCount: { ...typography.caption, color: colors.cameraMuted },
  roundCopy: { ...typography.caption, color: colors.accentPink },
  avatarRow: { flexDirection: 'row', gap: spacing[2], justifyContent: 'center' },
  messageCard: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.overlayStrong,
    borderRadius: radii.round,
    flexDirection: 'row',
    gap: spacing[2],
    marginTop: spacing[1],
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
  },
  message: { ...typography.caption, color: colors.cameraText },
  controls: {
    alignItems: 'center',
    bottom: spacing[4],
    flexDirection: 'row',
    gap: spacing[3],
    left: spacing[5],
    position: 'absolute',
    right: spacing[5],
  },
  readyButton: { flex: 1 },
});
