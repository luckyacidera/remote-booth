import { Image } from 'expo-image';
import { useState } from 'react';
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors } from '@/theme';
import type { PortraitIndex } from '@/types/booth';

interface FixturePortraitProps {
  index: PortraitIndex;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function FixturePortrait({ index, style, accessibilityLabel }: FixturePortraitProps) {
  const [frameSize, setFrameSize] = useState({ height: 0, width: 0 });
  const column = index % 2;
  const row = index > 1 ? 1 : 0;

  const handleLayout = (event: LayoutChangeEvent) => {
    const { height, width } = event.nativeEvent.layout;
    setFrameSize((current) => current.height === height && current.width === width ? current : { height, width });
  };

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="image"
      onLayout={handleLayout}
      style={[styles.frame, style]}>
      {frameSize.width > 0 && frameSize.height > 0 ? (
        <Image
          contentFit="fill"
          source={require('../../assets/remote-booth/fixture-portraits.png')}
          style={[
            styles.sheet,
            {
              height: frameSize.height * 2,
              left: -column * frameSize.width,
              top: -row * frameSize.height,
              width: frameSize.width * 2,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.surfaceSubtle,
    overflow: 'hidden',
  },
  sheet: {
    position: 'absolute',
  },
});
