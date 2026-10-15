import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar, Screen, ScreenHeader } from '@/components';
import {
  boothFixture,
  captureRoundsForParticipants,
  countdownFixture,
  parseBoothParticipantCount,
  parseCaptureRound,
  parseFrameThemeId,
  participantFixtures,
} from '@/fixtures';
import { colors, spacing, typography } from '@/theme';

import { CountdownValue } from '../components/CountdownValue';
import { useCountdownDisplay } from '../hooks/useCountdownDisplay';

export function CountdownScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    captureAtMs?: string;
    code?: string;
    frame?: string;
    participants?: string;
    round?: string;
  }>();
  const participantCount = parseBoothParticipantCount(params.participants);
  const frameThemeId = parseFrameThemeId(params.frame);
  const round = parseCaptureRound(params.round);
  const totalRounds = captureRoundsForParticipants(participantCount);
  const participants = participantFixtures.slice(0, participantCount);
  const [fallbackCaptureAt] = useState(() => Date.now() + countdownFixture.durationMs);
  const captureAtMs = Number(params.captureAtMs ?? fallbackCaptureAt);
  const source = useMemo(
    () => ({
      captureAtMs,
      nowMs: Date.now,
    }),
    [captureAtMs],
  );
  const { label } = useCountdownDisplay(source, countdownFixture.tickIntervalMs);
  const captured = label === countdownFixture.captureLabel;

  useEffect(() => {
    if (!captured) return;
    const transition = setTimeout(() => router.replace({
      pathname: '/photo-review',
      params: {
        code: params.code ?? boothFixture.code,
        frame: frameThemeId,
        participants: String(participantCount),
        round: String(round),
      },
    }), 700);
    return () => clearTimeout(transition);
  }, [captured, frameThemeId, params.code, participantCount, round, router]);

  return (
    <Screen contentContainerStyle={styles.screen} dark>
      <ScreenHeader dark onBack={() => router.back()} title={`${boothFixture.name} ✨`} />
      <View style={styles.participants}>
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
      {totalRounds > 1 ? <Text style={styles.roundLabel}>Photo {round} of {totalRounds}</Text> : null}

      <View style={styles.countdown}>
        <CountdownValue label={label} />
        <View style={styles.copy}>
          <Text style={styles.title}>{captured ? 'Capture!' : 'Get ready!'}</Text>
          <Text style={styles.subtitle}>{captured ? 'Nice one.' : 'Smile big'}</Text>
        </View>
      </View>

      <Text style={styles.fixtureNote}>Capturing at the shared booth time</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'space-between',
  },
  participants: {
    flexDirection: 'row',
    gap: spacing[2],
    justifyContent: 'center',
  },
  roundLabel: { ...typography.caption, color: colors.accentPink, textAlign: 'center' },
  countdown: {
    alignItems: 'center',
    gap: spacing[8],
  },
  copy: {
    alignItems: 'center',
    gap: spacing[2],
  },
  title: {
    ...typography.sectionTitle,
    color: colors.cameraText,
  },
  subtitle: {
    ...typography.body,
    color: colors.cameraMuted,
  },
  fixtureNote: {
    ...typography.caption,
    color: colors.cameraMuted,
    paddingBottom: spacing[3],
    textAlign: 'center',
  },
});
