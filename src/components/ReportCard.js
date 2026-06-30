// src/components/ReportCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';

export const ReportCard = ({ 
  report, 
  onPress, 
  onDelete 
}) => {
  const { idea, industry, date, overallScore } = report;
  
  // Format Date (e.g., "Jun 30, 2026")
  const formatDate = (dateStr) => {
    try {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  // Determine Badge Color for Overall Score
  const getScoreColor = (score) => {
    if (score >= 85) return COLORS.success;
    if (score >= 65) return COLORS.primary;
    return COLORS.warning;
  };

  const scoreColor = getScoreColor(overallScore);

  // Industry Icons Map
  const getIndustryIcon = (ind) => {
    switch (ind?.toLowerCase()) {
      case 'education': return 'school-outline';
      case 'healthcare': return 'heart-outline';
      case 'finance': return 'cash-outline';
      case 'ai': return 'hardware-chip-outline';
      case 'saas': return 'cloud-outline';
      case 'ecommerce': return 'cart-outline';
      case 'social media': return 'people-outline';
      case 'productivity': return 'checkbox-outline';
      case 'transportation': return 'car-outline';
      default: return 'bulb-outline';
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.card, SHADOWS.soft]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.leftContent}>
        <View style={[styles.iconBg, { backgroundColor: `${scoreColor}10` }]}>
          <Ionicons name={getIndustryIcon(industry)} size={22} color={scoreColor} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.ideaText} numberOfLines={2}>{idea}</Text>
          <View style={styles.metaContainer}>
            <View style={styles.industryBadge}>
              <Text style={styles.industryText}>{industry || 'Other'}</Text>
            </View>
            <Text style={styles.dateText}>{formatDate(date)}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.rightContent}>
        <View style={[styles.scoreBadge, { borderColor: scoreColor }]}>
          <Text style={[styles.scoreText, { color: scoreColor }]}>{overallScore}</Text>
        </View>
        
        {onDelete && (
          <TouchableOpacity 
            style={styles.deleteButton} 
            onPress={(e) => {
              e.stopPropagation(); // prevent card press
              onDelete();
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  textContainer: {
    flex: 1,
  },
  ideaText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 6,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  industryBadge: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.small,
    marginRight: SPACING.sm,
  },
  industryText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  dateText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  rightContent: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreBadge: {
    width: 42,
    height: 42,
    borderRadius: BORDER_RADIUS.round,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 15,
    fontWeight: '700',
  },
  deleteButton: {
    padding: SPACING.sm,
    marginLeft: SPACING.sm,
  },
});

export default ReportCard;
