import { Image } from 'expo-image';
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
        <View style={styles.intro}>
          <Image
            accessibilityLabel="Three friends welcoming you to their booth"
            contentFit="contain"
            source={require('../../../../assets/remote-booth/join-friends.png')}
            style={styles.illustration}
          />
          <Text accessibilityRole="header" style={styles.title}>Join your friends</Text>
          <Text style={styles.subtitle}>Enter the 6-character booth code.</Text>
        </View>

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
        <Input
          autoCapitalize="words"
          autoComplete="name"
          error={displayNameError}
          label="Display Name"
          onChangeText={setDisplayName}
          placeholder="Your name"
          returnKeyType="done"
          value={displayName}
        />

        <PrimaryButton label="Join Booth" onPress={join} />
        <Text style={styles.helper}>Ask your friend for the code to join their booth.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
    paddingBottom: spacing[6],
  },
  intro: {
    alignItems: 'center',
    gap: spacing[2],
    paddingBottom: spacing[1],
  },
  illustration: {
    height: 166,
    width: '100%',
  },
  title: {
    ...typography.sectionTitle,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.secondaryBody,
    color: colors.textSecondary,
  },
  codeInput: {
    ...typography.code,
    letterSpacing: 4,
    textAlign: 'center',
  },
  helper: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
  },
});
