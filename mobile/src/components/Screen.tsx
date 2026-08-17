import type { PropsWithChildren } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  type StyleProp,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, layout, spacing } from '@/theme';

interface ScreenProps extends PropsWithChildren {
  dark?: boolean;
  scroll?: boolean;
  padded?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export function Screen({
  children,
  dark = false,
  scroll = false,
  padded = true,
  contentContainerStyle,
}: ScreenProps) {
  const backgroundStyle = dark ? styles.dark : styles.light;
  const contentStyles = [styles.content, padded && styles.padded, contentContainerStyle];

  return (
    <SafeAreaView style={[styles.safeArea, backgroundStyle]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoiding}>
        {scroll ? (
          <ScrollView
            alwaysBounceVertical={false}
            contentContainerStyle={contentStyles}
            keyboardDismissMode="interactive"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : (
          <View style={contentStyles}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  light: {
    backgroundColor: colors.background,
  },
  dark: {
    backgroundColor: colors.cameraBackground,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    flexGrow: 1,
    maxWidth: layout.maxContentWidth,
    width: '100%',
  },
  padded: {
    paddingBottom: spacing[5],
    paddingHorizontal: layout.screenHorizontal,
  },
});

