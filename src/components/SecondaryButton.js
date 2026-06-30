// src/components/SecondaryButton.js
import React, { useRef } from 'react';
import { 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator, 
  Animated 
} from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';

export const SecondaryButton = ({ 
  title, 
  onPress, 
  loading = false, 
  disabled = false, 
  icon,
  style,
  textStyle 
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4
    }).start();
  };

  const isInteractionDisabled = disabled || loading;

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isInteractionDisabled}
        activeOpacity={0.8}
        style={[
          styles.button,
          isInteractionDisabled && styles.disabledButton,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.primary} size="small" />
        ) : (
          <>
            {icon && <Animated.View style={styles.iconContainer}>{icon}</Animated.View>}
            <Text style={[styles.text, textStyle]}>{title}</Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.white,
    height: 56,
    borderRadius: BORDER_RADIUS.large,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  disabledButton: {
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.lightGray,
  },
  text: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
});

export default SecondaryButton;
