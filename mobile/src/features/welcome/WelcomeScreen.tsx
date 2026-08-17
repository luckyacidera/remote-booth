import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BrandMark, PrimaryButton, Screen, SecondaryButton } from '@/components';
import { colors, radii, spacing, typography } from '@/theme';

export function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen contentContainerStyle={styles.screen}>
      <View style={styles.hero}>
        <BrandMark />
        <Text style={styles.tagline}>Take photos together, even from far away.</Text>
      </View>

      <Image
        accessibilityLabel="Four friends joining one remote photobooth from different places"
        contentFit="contain"
        source={require('../../../assets/remote-booth/welcome-friends.jpg')}
        style={styles.illustration}
      />

      <View style={styles.actions}>
        <PrimaryButton label="Create Booth" onPress={() => router.push('/create')} />
        <SecondaryButton label="Join with Code" onPress={() => router.push('/join')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'space-between',
    paddingTop: spacing[6],
  },
  hero: {
    alignItems: 'center',
    gap: spacing[4],
  },
  tagline: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
    maxWidth: 280,
    textAlign: 'center',
  },
  illustration: {
    alignSelf: 'center',
    aspectRatio: 4 / 3,
    borderRadius: radii.media,
    maxHeight: 330,
    width: '100%',
  },
  actions: {
    gap: spacing[3],
    paddingTop: spacing[5],
  },
});

