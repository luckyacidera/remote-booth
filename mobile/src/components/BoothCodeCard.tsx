import * as Clipboard from 'expo-clipboard';
import { Check, Copy, ShareNetwork } from 'phosphor-react-native';
import { useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows, spacing, typography } from '@/theme';

import { SecondaryButton } from './Button';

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
      <Text style={styles.eyebrow}>Your booth code</Text>
      <Text selectable style={styles.code}>
        {code}
      </Text>
      <Text style={styles.helper}>Share this code with your friends.</Text>
      <View style={styles.actions}>
        <View style={styles.action}>
          <SecondaryButton
            icon={copied ? <Check color={colors.success} size={18} weight="bold" /> : <Copy color={colors.textPrimary} size={18} />}
            label={copied ? 'Copied' : 'Copy'}
            onPress={copyCode}
          />
        </View>
        <View style={styles.action}>
          <SecondaryButton
            icon={<ShareNetwork color={colors.textPrimary} size={18} />}
            label="Share"
            onPress={shareCode}
          />
        </View>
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
  helper: {
    ...typography.secondaryBody,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing[3],
    marginTop: spacing[3],
    width: '100%',
  },
  action: {
    flex: 1,
  },
});

