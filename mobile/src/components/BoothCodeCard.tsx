import * as Clipboard from 'expo-clipboard';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows, spacing, typography } from '@/theme';

import { IconButton } from './IconButton';
import { PrimaryButton } from './Button';

interface BoothCodeCardProps {
  code: string;
  boothName: string;
}

export function BoothCodeCard({ code, boothName }: BoothCodeCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
  };

  const shareCode = async () => {
    await Share.share({
      message: `Join my RemoteBooth, ${boothName}. Use code ${code}.`,
    });
  };

  return (
    <View accessibilityLabel={`Booth code ${code}`} style={styles.card}>
      <Text accessibilityElementsHidden style={[styles.confetti, styles.confettiLeft]}>✦</Text>
      <Text accessibilityElementsHidden style={[styles.confetti, styles.confettiRight]}>●</Text>
      <Text style={styles.eyebrow}>Your booth code</Text>
      <View style={styles.codeRow}>
        <Text selectable style={styles.code}>{code}</Text>
        <IconButton
          accessibilityLabel={copied ? 'Booth code copied' : 'Copy booth code'}
          icon={<MaterialCommunityIcons color={copied ? colors.success : colors.textPrimary} name={copied ? 'check' : 'content-copy'} size={18} />}
          onPress={copyCode}
          variant="ghost"
        />
      </View>
      <Text style={styles.helper}>Share this code with your friends.</Text>
      <View style={styles.actions}>
        <PrimaryButton
          icon={<MaterialCommunityIcons color={colors.accentText} name="share-variant-outline" size={18} />}
          label="Share"
          onPress={shareCode}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...shadows.card,
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: radii.card,
    gap: spacing[2],
    padding: spacing[5],
  },
  eyebrow: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  code: {
    ...typography.code,
    color: colors.textPrimary,
  },
  codeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing[1],
    marginLeft: 44,
  },
  helper: {
    ...typography.secondaryBody,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actions: {
    marginTop: spacing[3],
    width: '100%',
  },
  confetti: {
    color: colors.accentPink,
    fontSize: 16,
    position: 'absolute',
    top: spacing[4],
  },
  confettiLeft: {
    left: spacing[5],
  },
  confettiRight: {
    color: colors.accentBlue,
    right: spacing[5],
  },
});
