// src/components/LoadingCard.js
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';

export const LoadingCard = ({ style }) => {
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 0.8,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 0.3,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(pulse).start();
  }, [pulseAnim]);

  return (
    <View style={[styles.card, style]}>
      {/* Circle/Icon placeholder */}
      <View style={styles.header}>
        <Animated.View style={[styles.avatar, { opacity: pulseAnim }]} />
        <View style={styles.headerTexts}>
          <Animated.View style={[styles.lineShort, { opacity: pulseAnim }]} />
          <Animated.View style={[styles.lineMedium, { opacity: pulseAnim, marginTop: 8 }]} />
        </View>
      </View>
      <View style={styles.divider} />
      {/* Body placeholders */}
      <Animated.View style={[styles.lineLong, { opacity: pulseAnim }]} />
      <Animated.View style={[styles.lineLong, { opacity: pulseAnim, marginTop: 8 }]} />
      <Animated.View style={[styles.lineMedium, { opacity: pulseAnim, marginTop: 8 }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.medium,
    backgroundColor: COLORS.lightGray,
  },
  headerTexts: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  lineShort: {
    width: '40%',
    height: 14,
    borderRadius: 4,
    backgroundColor: COLORS.lightGray,
  },
  lineMedium: {
    width: '70%',
    height: 12,
    borderRadius: 4,
    backgroundColor: COLORS.lightGray,
  },
  lineLong: {
    width: '100%',
    height: 12,
    borderRadius: 4,
    backgroundColor: COLORS.lightGray,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.md,
  },
});

export default LoadingCard;
