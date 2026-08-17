import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BoothCodeCard, Input, PrimaryButton, Screen, ScreenHeader, ThemeOption } from '@/components';
import { boothFixture, themeFixtures } from '@/fixtures';
import { colors, spacing, typography } from '@/theme';
import type { ThemeId } from '@/types/booth';

import { useCreateBoothFixture } from '../hooks/useCreateBoothFixture';

export function CreateBoothScreen() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('Lucky');
  const [boothName, setBoothName] = useState('Besties Night');
  const [themeId, setThemeId] = useState<ThemeId>('classic');
  const { created, create, errors } = useCreateBoothFixture();

  return (
    <Screen scroll>
      <ScreenHeader onBack={() => router.back()} title="Create Booth" />

      {created ? (
        <View style={styles.successContent}>
          <View style={styles.headingGroup}>
            <Text accessibilityRole="header" style={styles.title}>Your booth is ready.</Text>
            <Text style={styles.subtitle}>Invite your friends, then head to the lobby.</Text>
          </View>
          <BoothCodeCard code={boothFixture.code} boothName={boothName.trim()} />
          <PrimaryButton
            accessibilityHint="Opens the all-ready fixture lobby"
            label="Continue to Lobby"
            onPress={() => router.replace(`/booth/${boothFixture.code}/lobby?fixture=ready`)}
          />
        </View>
      ) : (
        <View style={styles.form}>
          <View style={styles.headingGroup}>
            <Text accessibilityRole="header" style={styles.title}>Bring everyone together.</Text>
            <Text style={styles.subtitle}>Choose a name and a look for this photo moment.</Text>
          </View>

          <Input
            autoCapitalize="words"
            autoComplete="name"
            error={errors.displayName}
            label="Display name"
            onChangeText={setDisplayName}
            placeholder="Your name"
            returnKeyType="next"
            value={displayName}
          />
          <Input
            autoCapitalize="words"
            error={errors.boothName}
            label="Booth name"
            onChangeText={setBoothName}
            placeholder="Besties Night"
            value={boothName}
          />

          <View accessibilityRole="radiogroup" style={styles.themeGroup}>
            <Text style={styles.label}>Choose a theme</Text>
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

          <PrimaryButton
            label="Create Booth"
            onPress={() => create({ boothName, displayName, themeId })}
          />
          <Text style={styles.fixtureNote}>This creates a local fixture only. No network request is made.</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[5],
    paddingBottom: spacing[6],
  },
  successContent: {
    gap: spacing[6],
    paddingBottom: spacing[6],
  },
  headingGroup: {
    gap: spacing[2],
    paddingBottom: spacing[2],
    paddingTop: spacing[3],
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  label: {
    ...typography.secondaryBody,
    color: colors.textPrimary,
  },
  themeGroup: {
    gap: spacing[3],
  },
  themeOptions: {
    gap: spacing[3],
    paddingRight: spacing[5],
  },
  fixtureNote: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
  },
});

