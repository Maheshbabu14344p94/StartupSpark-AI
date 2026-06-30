// src/components/StatisticCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';

export const StatisticCard = ({ 
  title, 
  value, 
  iconName, 
  color = COLORS.primary,
  iconBgColor 
}) => {
  const bg = iconBgColor || `${color}15`; // 15% opacity of main color

  return (
    <View style={[styles.card, SHADOWS.soft]}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: bg }]}>
          <Ionicons name={iconName} size={22} color={color} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    flex: 1,
    marginHorizontal: SPACING.xs,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    minWidth: 140,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 24,
  },
  title: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
});

export default StatisticCard;
