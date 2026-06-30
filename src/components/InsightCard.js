// src/components/InsightCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';

export const InsightCard = ({ 
  type = 'strength', // 'strength', 'risk', 'opportunity', 'improvement', 'weakness'
  content 
}) => {
  const getConfiguration = () => {
    switch (type) {
      case 'strength':
        return {
          icon: 'checkmark-circle',
          color: COLORS.success,
          bgColor: '#F0FDF4', // Emerald 50
          borderColor: '#DCFCE7', // Emerald 100
        };
      case 'risk':
        return {
          icon: 'warning',
          color: COLORS.danger,
          bgColor: '#FEF2F2', // Red 50
          borderColor: '#FEE2E2', // Red 100
        };
      case 'opportunity':
        return {
          icon: 'rocket',
          color: COLORS.secondary,
          bgColor: '#F5F3FF', // Purple 50
          borderColor: '#E9D5FF', // Purple 200
        };
      case 'improvement':
        return {
          icon: 'bulb',
          color: COLORS.primary,
          bgColor: '#F0F9FF', // Sky 50
          borderColor: '#E0F2FE', // Sky 100
        };
      case 'weakness':
        return {
          icon: 'close-circle',
          color: COLORS.warning,
          bgColor: '#FFFBEB', // Amber 50
          borderColor: '#FEF3C7', // Amber 100
        };
      default:
        return {
          icon: 'information-circle',
          color: COLORS.textSecondary,
          bgColor: COLORS.lightGray,
          borderColor: COLORS.border,
        };
    }
  };

  const config = getConfiguration();

  return (
    <View style={[styles.card, { backgroundColor: config.bgColor, borderColor: config.borderColor }]}>
      <View style={styles.iconContainer}>
        <Ionicons name={config.icon} size={20} color={config.color} />
      </View>
      <Text style={styles.text}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
  },
  iconContainer: {
    marginRight: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
    flex: 1,
    lineHeight: 20,
  },
});

export default InsightCard;
