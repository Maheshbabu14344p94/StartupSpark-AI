// src/components/ScoreCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';

export const ScoreCard = ({ 
  title, 
  score, 
  description, 
  iconName,
  reverse = false // if true, higher score is worse (like Risk/Competition)
}) => {
  // Determine color based on score and whether it's reversed
  const getColorScheme = () => {
    if (reverse) {
      if (score >= 70) return { main: COLORS.danger, light: '#FEE2E2' };
      if (score >= 40) return { main: COLORS.warning, light: '#FEF3C7' };
      return { main: COLORS.success, light: '#DCFCE7' };
    } else {
      if (score >= 75) return { main: COLORS.success, light: '#DCFCE7' };
      if (score >= 50) return { main: COLORS.warning, light: '#FEF3C7' };
      return { main: COLORS.danger, light: '#FEE2E2' };
    }
  };

  const scheme = getColorScheme();

  return (
    <View style={[styles.card, SHADOWS.soft]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: scheme.light }]}>
          <Ionicons name={iconName} size={20} color={scheme.main} />
        </View>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.scoreBadge, { backgroundColor: scheme.light }]}>
          <Text style={[styles.scoreText, { color: scheme.main }]}>{score}</Text>
        </View>
      </View>
      <View style={styles.divider} />
      <Text style={styles.description}>{description}</Text>
      
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarBg}>
          <View 
            style={[
              styles.progressBarFill, 
              { 
                width: `${score}%`, 
                backgroundColor: scheme.main 
              }
            ]} 
          />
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
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },
  scoreBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.medium,
    minWidth: 40,
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.sm,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  progressContainer: {
    marginTop: SPACING.xs,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.round,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.round,
  },
});

export default ScoreCard;
