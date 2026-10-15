import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors, motion, radii, typography } from '@/theme';

interface CountdownValueProps {
  label: string;
}

export function CountdownValue({ label }: CountdownValueProps) {
  const reduceMotion = useReducedMotion();
  const [scale] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (reduceMotion) {
      scale.setValue(1);
      return;
    }

    scale.setValue(0.92);
    const animation = Animated.timing(scale, {
      duration: motion.standard,
      toValue: 1,
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();

    return () => animation.stop();
  }, [label, reduceMotion, scale]);

  const captured = label === 'Capture';

  return (
    <View style={styles.stage}>
      <View style={[styles.particle, styles.particleOne]} />
      <View style={[styles.particle, styles.particleTwo]} />
      <View style={[styles.particle, styles.particleThree]} />
      <View style={[styles.particle, styles.particleFour]} />
      <Animated.View style={[styles.ring, { transform: [{ scale }] }]}>
        <View style={styles.innerRing}>
          <Text
            accessibilityLiveRegion="polite"
            accessibilityRole="timer"
            maxFontSizeMultiplier={1.15}
            style={[styles.value, captured && styles.captureValue]}>
            {label}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    alignItems: 'center',
    height: 270,
    justifyContent: 'center',
    width: 290,
  },
  ring: {
    alignItems: 'center',
    borderColor: colors.accentPink,
    borderRadius: radii.round,
    borderWidth: 5,
    height: 228,
    justifyContent: 'center',
    width: 228,
  },
  innerRing: {
    alignItems: 'center',
    borderColor: colors.cameraBorder,
    borderRadius: radii.round,
    borderWidth: 1,
    height: 198,
    justifyContent: 'center',
    width: 198,
  },
  value: {
    ...typography.countdown,
    color: colors.cameraText,
    textAlign: 'center',
  },
  captureValue: {
    ...typography.title,
    color: colors.cameraText,
  },
  particle: {
    backgroundColor: colors.accent,
    borderRadius: 2,
    height: 5,
    position: 'absolute',
    transform: [{ rotate: '25deg' }],
    width: 12,
  },
  particleOne: { left: 10, top: 78 },
  particleTwo: { backgroundColor: colors.accentBlue, right: 8, top: 96, transform: [{ rotate: '-20deg' }] },
  particleThree: { backgroundColor: colors.accentPink, bottom: 54, left: 28, transform: [{ rotate: '-38deg' }] },
  particleFour: { bottom: 38, right: 28 },
});
