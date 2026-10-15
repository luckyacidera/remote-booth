import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BrandMark, IconButton, PrimaryButton, Screen, SecondaryButton } from '@/components';
import { colors, spacing, typography } from '@/theme';

export function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen contentContainerStyle={styles.screen}>
      <View style={styles.topBar}>
        <View style={styles.topSpacer} />
        <IconButton
          accessibilityLabel="Open My Booths"
          icon={<MaterialCommunityIcons color={colors.textPrimary} name="image-multiple-outline" size={21} />}
          onPress={() => router.push('/gallery')}
          variant="ghost"
        />
      </View>

      <View style={styles.main}>
        <View style={styles.hero}>
          <BrandMark />
          <Text style={styles.tagline}>
            Take photos <Text style={styles.emphasis}>together</Text>,{`\n`}even from far away.
          </Text>
        </View>

        <Image
          accessibilityLabel="Two friends connected through one remote photobooth"
          contentFit="contain"
          source={require('../../../assets/remote-booth/welcome-connected.png')}
          style={styles.illustration}
        />
      </View>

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
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 46,
  },
  topSpacer: {
    height: 44,
    width: 44,
  },
  main: {
    alignItems: 'center',
    gap: spacing[5],
    marginTop: -spacing[5],
  },
  hero: {
    alignItems: 'center',
    gap: spacing[3],
  },
  tagline: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
    lineHeight: 22,
    maxWidth: 270,
    textAlign: 'center',
  },
  emphasis: {
    color: colors.accent,
  },
  illustration: {
    aspectRatio: 4 / 3,
    height: 218,
    maxWidth: 320,
    width: '100%',
  },
  actions: {
    gap: spacing[3],
    paddingBottom: spacing[1],
  },
});
