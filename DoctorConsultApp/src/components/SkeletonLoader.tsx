import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../styles/theme';

interface SkeletonBlockProps {
  width?: number | string;
  height?: number | string;
  style?: object;
  borderRadius?: number;
}

function SkeletonBlock({ width, height, style, borderRadius = 12 }: SkeletonBlockProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: false,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width: width || '100%',
          height: height || 20,
          borderRadius,
          backgroundColor: COLORS.border,
          opacity,
        },
        style,
      ]}
    />
  );
}

export default function SkeletonLoader() {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((key) => (
        <View key={key} style={styles.card}>
          <View style={styles.headerRow}>
            <SkeletonBlock width={60} height={60} borderRadius={30} />
            <View style={styles.info}>
              <SkeletonBlock width="60%" height={20} />
              <SkeletonBlock width="40%" height={14} style={{ marginTop: 8 }} />
              <SkeletonBlock width="50%" height={14} style={{ marginTop: 8 }} />
            </View>
          </View>
          <SkeletonBlock width="90%" height={14} style={{ marginTop: 12 }} />
          <SkeletonBlock width="70%" height={14} style={{ marginTop: 6 }} />
          <SkeletonBlock width="100%" height={44} style={{ marginTop: 16, borderRadius: 12 }} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  info: {
    flex: 1,
    marginLeft: SPACING.md,
    paddingTop: 4,
  },
});