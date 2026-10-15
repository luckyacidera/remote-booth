import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';
import type { Participant } from '@/types/booth';

import { Avatar } from './Avatar';

interface ParticipantRowProps {
  participant: Participant;
}

export function ParticipantRow({ participant }: ParticipantRowProps) {
  const statusLabel = participant.status === 'ready' ? 'Ready' : participant.status === 'waiting' ? 'Waiting' : 'Offline';

  return (
    <View
      accessibilityLabel={`${participant.displayName}${participant.isHost ? ', host' : ''}, ${statusLabel}`}
      style={styles.container}>
      <Avatar
        name={participant.displayName}
        portraitIndex={participant.portraitIndex}
        size={40}
        source={participant.avatarSource}
        status={participant.status}
        tone={participant.avatarTone}
      />
      <View style={styles.details}>
        <View style={styles.nameLine}>
          <Text numberOfLines={1} style={styles.name}>
            {participant.displayName}
          </Text>
          {participant.isHost ? (
            <View style={styles.hostLabel}>
              <MaterialCommunityIcons color={colors.accent} name="crown" size={14} />
              <Text style={styles.hostText}>Host</Text>
            </View>
          ) : null}
        </View>
        <Text style={[styles.statusText, participant.status === 'ready' ? styles.readyText : styles.waitingText]}>
          {statusLabel}
        </Text>
      </View>
      <View
        accessibilityLabel={`${statusLabel} status`}
        style={[
          styles.statusDot,
          participant.status === 'ready' && styles.readyDot,
          participant.status === 'waiting' && styles.waitingDot,
          participant.status === 'disconnected' && styles.offlineDot,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.control,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing[3],
    minHeight: 64,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
  },
  details: {
    flex: 1,
    gap: spacing[1],
  },
  nameLine: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[2],
  },
  name: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  statusText: {
    ...typography.caption,
  },
  readyText: {
    color: colors.success,
  },
  waitingText: {
    color: colors.warning,
  },
  hostLabel: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[1],
  },
  hostText: {
    ...typography.caption,
    color: colors.accent,
  },
  statusDot: {
    borderRadius: radii.round,
    height: 8,
    width: 8,
  },
  readyDot: {
    backgroundColor: colors.success,
  },
  waitingDot: {
    backgroundColor: colors.warning,
  },
  offlineDot: {
    backgroundColor: colors.error,
  },
});
