import { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet } from 'react-native';

import { ThemeToggle } from '@/components/theme-toggle';
import { ThemedText } from '@/components/themed-text';
import { useAppTheme } from '@/context/theme-context';

export default function HomeScreen() {
  const { isDark } = useAppTheme();
  const backgroundProgress = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(backgroundProgress, {
      toValue: isDark ? 1 : 0,
      duration: 520,
      useNativeDriver: false,
    }).start();
  }, [backgroundProgress, isDark]);

  const backgroundColor = backgroundProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['#AEAEB2', '#1C1C1E'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor },
      ]}
    >
      <ThemedText type="title" style={styles.title}>
        SwiftUI × Expo
      </ThemedText>

      <ThemedText style={styles.subtitle}>Liquid Glass Theme Toggle</ThemedText>

      {Platform.OS === 'ios' ? (
        <ThemeToggle />
      ) : (
        <ThemedText style={styles.iosNote}>SwiftUI components are iOS-only</ThemedText>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
    marginTop: -20,
  },
  iosNote: {
    opacity: 0.5,
    fontStyle: 'italic',
  },
  footer: {
    fontSize: 13,
    opacity: 0.4,
    fontFamily: 'ui-monospace',
    marginTop: 8,
  },
});
