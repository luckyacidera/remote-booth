import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { avatarColors, colors, radii, typography } from '@/theme';
import type { AvatarTone, ParticipantStatus, PortraitIndex } from '@/types/booth';

import { FixturePortrait } from './FixturePortrait';

interface AvatarProps {
  name: string;
  tone: AvatarTone;
  size?: 32 | 40 | 52 | 72;
  source?: React.ComponentProps<typeof Image>['source'];
  status?: ParticipantStatus;
  portraitIndex?: PortraitIndex;
}

export function Avatar({ name, tone, size = 52, source, status, portraitIndex }: AvatarProps) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const palette = avatarColors[tone];

  return (
    <View
      accessibilityLabel={`${name}${status ? `, ${status}` : ''}`}
      accessibilityRole="image"
      style={[
        styles.frame,
        { height: size, width: size },
        status === 'ready' && styles.readyFrame,
        status === 'waiting' && styles.waitingFrame,
      ]}>
      {source ? (
        <Image contentFit="cover" source={source} style={[styles.image, { height: size - 4, width: size - 4 }]} />
      ) : portraitIndex !== undefined ? (
        <FixturePortrait
          accessibilityLabel={`${name} fixture portrait`}
          index={portraitIndex}
          style={{ borderRadius: radii.round, height: size - 4, width: size - 4 }}
        />
      ) : (
        <View
          style={[
            styles.initials,
            { backgroundColor: palette.background, height: size - 4, width: size - 4 },
          ]}>
          <Text
            maxFontSizeMultiplier={1.2}
            style={[
              styles.initialsText,
              { color: palette.foreground, fontSize: Math.max(12, size * 0.32) },
            ]}>
            {initials}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: radii.round,
    borderWidth: 2,
    justifyContent: 'center',
  },
  readyFrame: {
    borderColor: colors.success,
  },
  waitingFrame: {
    borderColor: colors.warning,
  },
  image: {
    borderRadius: radii.round,
  },
  initials: {
    alignItems: 'center',
    borderRadius: radii.round,
    justifyContent: 'center',
  },
  initialsText: {
    ...typography.bodyStrong,
  },
});
