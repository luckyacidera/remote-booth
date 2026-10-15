import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  BoothCodeCard,
  FrameThemeOption,
  Input,
  PrimaryButton,
  Screen,
  ScreenHeader,
  ThemeOption,
} from '@/components';
import {
  boothCapacityFixtures,
  boothFixture,
  captureRoundsForParticipants,
  frameThemeFixtures,
  themeFixtures,
} from '@/fixtures';
import { colors, radii, spacing, typography } from '@/theme';
import type { BoothParticipantCount, FrameThemeId, ThemeId } from '@/types/booth';

import { useCreateBoothFixture } from '../hooks/useCreateBoothFixture';

export function CreateBoothScreen() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('Lucky');
  const [boothName, setBoothName] = useState('Besties Night');
  const [themeId, setThemeId] = useState<ThemeId>('classic');
  const [frameThemeId, setFrameThemeId] = useState<FrameThemeId>('classic');
  const [maxParticipants, setMaxParticipants] = useState<BoothParticipantCount>(4);
  const { created, create, errors } = useCreateBoothFixture();
  const captureRounds = captureRoundsForParticipants(maxParticipants);
  const selectedFrame = frameThemeFixtures.find((theme) => theme.id === frameThemeId) ?? frameThemeFixtures[0];

  const enterLobby = () => {
    router.replace({
      pathname: '/booth/[code]/lobby',
      params: {
        code: boothFixture.code,
        fixture: 'ready',
        frame: frameThemeId,
        participants: String(maxParticipants),
      },
    });
  };

  return (
    <Screen scroll>
      <ScreenHeader onBack={() => router.back()} title="Create Booth" />

      {created ? (
        <View style={styles.successContent}>
          <View style={styles.successHeading}>
            <Text accessibilityRole="header" style={styles.title}>Your booth is ready</Text>
            <Text style={styles.subtitle}>Invite your friends, then enter the lobby.</Text>
            <Text style={styles.successDetails}>
              {maxParticipants} people, {captureRounds} photo {captureRounds === 1 ? 'round' : 'rounds'}, {selectedFrame.name} frame
            </Text>
          </View>
          <BoothCodeCard code={boothFixture.code} boothName={boothName.trim()} />
          <PrimaryButton
            accessibilityHint="Opens the all-ready fixture lobby"
            label="Enter Lobby"
            onPress={enterLobby}
          />
        </View>
      ) : (
        <View style={styles.form}>
          <Input
            autoCapitalize="words"
            error={errors.boothName}
            label="Booth Title"
            onChangeText={setBoothName}
            placeholder="Besties Night"
            returnKeyType="next"
            value={boothName}
          />
          <Input
            autoCapitalize="words"
            autoComplete="name"
            error={errors.displayName}
            label="Display Name"
            onChangeText={setDisplayName}
            placeholder="Your name"
            value={displayName}
          />

          <View style={styles.choiceGroup}>
            <Text style={styles.label}>Maximum participants</Text>
            <View accessibilityRole="radiogroup" style={styles.capacityOptions}>
              {boothCapacityFixtures.map((option) => {
                const selected = option.participantCount === maxParticipants;
                return (
                  <Pressable
                    accessibilityLabel={`${option.participantCount} participants, ${option.captureRounds} photo ${option.captureRounds === 1 ? 'round' : 'rounds'}`}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    key={option.participantCount}
                    onPress={() => setMaxParticipants(option.participantCount)}
                    style={({ pressed }) => [
                      styles.capacityOption,
                      selected && styles.capacityOptionSelected,
                      pressed && styles.capacityOptionPressed,
                    ]}>
                    <Text style={[styles.capacityNumber, selected && styles.capacityNumberSelected]}>
                      {option.participantCount}
                    </Text>
                    <Text style={[styles.capacityLabel, selected && styles.capacityLabelSelected]}>
                      people
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text accessibilityLiveRegion="polite" style={styles.choiceHelper}>
              {maxParticipants === 2 ? 'Two people take two photo rounds.' : `${maxParticipants} people take one photo round.`}
            </Text>
          </View>

          <View accessibilityRole="radiogroup" style={styles.themeGroup}>
            <Text style={styles.label}>Photo style</Text>
            <ScrollView
              contentContainerStyle={styles.themeOptions}
              horizontal
              showsHorizontalScrollIndicator={false}>
              {themeFixtures.map((theme) => (
                <ThemeOption
                  key={theme.id}
                  onPress={() => setThemeId(theme.id)}
                  selected={theme.id === themeId}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>

          <View accessibilityRole="radiogroup" style={styles.themeGroup}>
            <Text style={styles.label}>Frame style</Text>
            <ScrollView
              contentContainerStyle={styles.themeOptions}
              horizontal
              showsHorizontalScrollIndicator={false}>
              {frameThemeFixtures.map((theme) => (
                <FrameThemeOption
                  key={theme.id}
                  onPress={() => setFrameThemeId(theme.id)}
                  selected={theme.id === frameThemeId}
                  theme={theme}
                />
              ))}
            </ScrollView>
          </View>

          <PrimaryButton
            label="Create Booth"
            onPress={() => create({ boothName, displayName, frameThemeId, maxParticipants, themeId })}
          />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[4],
    paddingBottom: spacing[6],
    paddingTop: spacing[3],
  },
  successContent: {
    gap: spacing[6],
    paddingBottom: spacing[6],
  },
  successHeading: {
    alignItems: 'center',
    gap: spacing[2],
    paddingTop: spacing[5],
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  successDetails: {
    ...typography.caption,
    color: colors.accent,
    textAlign: 'center',
  },
  label: {
    ...typography.secondaryBody,
    color: colors.textPrimary,
  },
  themeGroup: {
    gap: spacing[3],
  },
  choiceGroup: { gap: spacing[2] },
  capacityOptions: { flexDirection: 'row', gap: spacing[2] },
  capacityOption: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.control,
    borderWidth: 1,
    flex: 1,
    minHeight: 58,
    justifyContent: 'center',
  },
  capacityOptionSelected: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  capacityOptionPressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  capacityNumber: { ...typography.sectionTitle, color: colors.textPrimary },
  capacityNumberSelected: { color: colors.accent },
  capacityLabel: { ...typography.caption, color: colors.textSecondary },
  capacityLabelSelected: { color: colors.accent },
  choiceHelper: { ...typography.caption, color: colors.textSecondary },
  themeOptions: {
    gap: spacing[3],
    paddingRight: spacing[5],
  },
});
