import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';

import {
  ConnectionStatus,
  IconButton,
  ParticipantRow,
  PrimaryButton,
  Screen,
  SecondaryButton,
  StatusBadge,
} from '@/components';
import {
  captureRoundsForParticipants,
  getLobbyFixture,
  parseBoothParticipantCount,
  parseFrameThemeId,
} from '@/fixtures';
import { colors, spacing, typography } from '@/theme';
import type { LobbyState } from '@/types/booth';

function parseFixtureState(value: string | string[] | undefined): LobbyState['id'] {
  return value === 'ready' ? 'ready' : 'waiting';
}

export function LobbyScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ code: string; fixture?: string; frame?: string; participants?: string }>();
  const maxParticipants = parseBoothParticipantCount(params.participants);
  const frameThemeId = parseFrameThemeId(params.frame);
  const fixture = getLobbyFixture(parseFixtureState(params.fixture), maxParticipants);
  const captureRounds = captureRoundsForParticipants(maxParticipants);
  const [copied, setCopied] = useState(false);
  const readyCount = fixture.participants.filter((participant) => participant.status === 'ready').length;
  const allReady = readyCount === fixture.participants.length;

  const copyCode = async () => {
    await Clipboard.setStringAsync(fixture.booth.code);
    setCopied(true);
  };

  const shareInvite = async () => {
    await Share.share({ message: `Join ${fixture.booth.name} on RemoteBooth. Use code ${fixture.booth.code}.` });
  };

  return (
    <Screen scroll>
      <View style={styles.codeHeader}>
        <View style={styles.codeGroup}>
          <Text selectable style={styles.code}>{fixture.booth.code}</Text>
          <IconButton
            accessibilityLabel={copied ? 'Booth code copied' : 'Copy booth code'}
            icon={<MaterialCommunityIcons color={copied ? colors.success : colors.textPrimary} name={copied ? 'check' : 'content-copy'} size={18} />}
            onPress={copyCode}
            variant="ghost"
          />
        </View>
        <IconButton
          accessibilityLabel="Leave waiting room"
          icon={<MaterialCommunityIcons color={colors.textPrimary} name="close" size={21} />}
          onPress={() => router.replace('/')}
          variant="ghost"
        />
      </View>

      <View style={styles.boothLine}>
        <Text accessibilityRole="header" numberOfLines={1} style={styles.boothName}>{fixture.booth.name} ✨</Text>
        <StatusBadge label="Host" variant="neutral" />
      </View>
      <Text style={styles.capturePlan}>
        {captureRounds} photo {captureRounds === 1 ? 'round' : 'rounds'} planned
      </Text>

      {fixture.booth.connection !== 'connected' ? <ConnectionStatus status={fixture.booth.connection} /> : null}

      <View style={styles.participantSection}>
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>{fixture.participants.length} of {maxParticipants} people joined</Text>
          <Text style={styles.readyCount}>{readyCount} ready</Text>
        </View>
        <View style={styles.participantList}>
          {fixture.participants.map((participant) => (
            <ParticipantRow key={participant.id} participant={participant} />
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          accessibilityHint={allReady ? 'Opens the fixture camera screen' : 'Available when every participant is ready'}
          disabled={!allReady}
          icon={<MaterialCommunityIcons color={colors.accentText} name="play" size={18} />}
          label="Start Countdown"
          onPress={() => router.push({
            pathname: '/booth/[code]/camera',
            params: {
              code: fixture.booth.code,
              frame: frameThemeId,
              participants: String(maxParticipants),
              round: '1',
            },
          })}
        />
        <SecondaryButton
          icon={<MaterialCommunityIcons color={colors.textPrimary} name="account-multiple-plus-outline" size={19} />}
          label="Invite More"
          onPress={shareInvite}
        />
        <Text accessibilityLiveRegion="polite" style={[styles.helper, allReady && styles.helperReady]}>
          {allReady ? 'Everyone is ready.' : `${fixture.participants.at(-1)?.displayName ?? 'A friend'} is still getting ready.`}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  codeHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 52,
  },
  codeGroup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[1],
  },
  code: {
    ...typography.code,
    color: colors.textPrimary,
    fontSize: 28,
  },
  boothLine: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[2],
  },
  boothName: {
    ...typography.secondaryBody,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  capturePlan: { ...typography.caption, color: colors.textTertiary },
  participantSection: {
    gap: spacing[3],
    paddingTop: spacing[6],
  },
  sectionHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
  },
  readyCount: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  participantList: {
    gap: spacing[2],
  },
  actions: {
    gap: spacing[2],
    paddingBottom: spacing[3],
    paddingTop: spacing[5],
  },
  helper: {
    ...typography.caption,
    color: colors.warning,
    textAlign: 'center',
  },
  helperReady: {
    color: colors.success,
  },
});
