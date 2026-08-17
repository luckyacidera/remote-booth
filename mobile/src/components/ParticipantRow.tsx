import { CrownSimple } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '@/theme';
import type { Participant } from '@/types/booth';

import { Avatar } from './Avatar';
import { StatusBadge } from './StatusBadge';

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
        size={52}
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
              <CrownSimple color={colors.accent} size={14} weight="fill" />
              <Text style={styles.hostText}>Host</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.subtitle}>Using their own camera</Text>
      </View>
      <StatusBadge
        label={statusLabel}
        variant={participant.status === 'ready' ? 'ready' : participant.status === 'waiting' ? 'waiting' : 'offline'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.card,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing[3],
    minHeight: 76,
    padding: spacing[3],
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
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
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
});

