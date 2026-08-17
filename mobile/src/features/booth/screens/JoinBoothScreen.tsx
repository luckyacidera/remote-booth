import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Input, PrimaryButton, Screen, ScreenHeader } from '@/components';
import { boothFixture } from '@/fixtures';
import { colors, spacing, typography } from '@/theme';

import { normalizeBoothCode, useJoinBoothFixture } from '../hooks/useJoinBoothFixture';

export function JoinBoothScreen() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('Ana');
  const [code, setCode] = useState(boothFixture.code);
  const { codeError, displayNameError, validate } = useJoinBoothFixture();

  const join = () => {
    if (validate(displayName, code)) {
      router.replace(`/booth/${code}/lobby?fixture=waiting`);
    }
  };

  return (
    <Screen scroll>
      <ScreenHeader onBack={() => router.back()} title="Join Booth" />
      <View style={styles.content}>
        <View style={styles.headingGroup}>
          <Text accessibilityRole="header" style={styles.title}>Join your friends.</Text>
          <Text style={styles.subtitle}>Enter the code they shared with you.</Text>
        </View>

        <Input
          autoCapitalize="words"
          autoComplete="name"
          error={displayNameError}
          label="Display name"
          onChangeText={setDisplayName}
          placeholder="Your name"
          returnKeyType="next"
          value={displayName}
        />
        <Input
          autoCapitalize="characters"
          autoCorrect={false}
          error={codeError}
          helperText="Six characters. Confusing letters and numbers are excluded."
          label="Booth code"
          maxLength={6}
          onChangeText={(value) => setCode(normalizeBoothCode(value))}
          placeholder="7K2M9Q"
          returnKeyType="go"
          style={styles.codeInput}
          value={code}
        />

        <PrimaryButton label="Join Booth" onPress={join} />
        <Text style={styles.fixtureNote}>This opens a local waiting-room fixture. No network request is made.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[5],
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
  codeInput: {
    ...typography.sectionTitle,
    letterSpacing: 3,
    textAlign: 'center',
  },
  fixtureNote: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
  },
});
