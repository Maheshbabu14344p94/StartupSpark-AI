// src/components/SwotMatrix.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';

export const SwotMatrix = ({ strengths = [], weaknesses = [], opportunities = [], risks = [] }) => {
  const [selected, setSelected] = useState('strengths');
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Animate transition when switching quadrants
  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [selected]);

  const getQuadrantItems = () => {
    switch (selected) {
      case 'strengths':
        return { items: strengths, color: COLORS.success, icon: 'checkmark-circle-outline', title: 'Strengths', bgColor: '#ECFDF5' };
      case 'weaknesses':
        return { items: weaknesses, color: COLORS.warning, icon: 'alert-circle-outline', title: 'Weaknesses', bgColor: '#FFFBEB' };
      case 'opportunities':
        return { items: opportunities, color: COLORS.secondary, icon: 'rocket-outline', title: 'Opportunities', bgColor: '#F5F3FF' };
      case 'risks':
        return { items: risks, color: COLORS.danger, icon: 'flame-outline', title: 'Threats & Risks', bgColor: '#FEF2F2' };
      default:
        return { items: [], color: COLORS.textSecondary, icon: 'help-circle-outline', title: '', bgColor: COLORS.lightGray };
    }
  };

  const current = getQuadrantItems();

  return (
    <View style={styles.container}>
      {/* 2x2 Grid */}
      <View style={styles.grid}>
        <View style={styles.row}>
          {/* Strengths */}
          <TouchableOpacity 
            style={[
              styles.cell, 
              styles.cellTL,
              selected === 'strengths' && { borderColor: COLORS.success, borderWidth: 2 }
            ]}
            onPress={() => setSelected('strengths')}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle" size={28} color={COLORS.success} />
            <Text style={[styles.cellLabel, { color: COLORS.success }]}>STRENGTHS</Text>
            <Text style={styles.cellCount}>{strengths.length} items</Text>
          </TouchableOpacity>

          {/* Weaknesses */}
          <TouchableOpacity 
            style={[
              styles.cell, 
              styles.cellTR,
              selected === 'weaknesses' && { borderColor: COLORS.warning, borderWidth: 2 }
            ]}
            onPress={() => setSelected('weaknesses')}
            activeOpacity={0.8}
          >
            <Ionicons name="close-circle" size={28} color={COLORS.warning} />
            <Text style={[styles.cellLabel, { color: COLORS.warning }]}>WEAKNESSES</Text>
            <Text style={styles.cellCount}>{weaknesses.length} items</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          {/* Opportunities */}
          <TouchableOpacity 
            style={[
              styles.cell, 
              styles.cellBL,
              selected === 'opportunities' && { borderColor: COLORS.secondary, borderWidth: 2 }
            ]}
            onPress={() => setSelected('opportunities')}
            activeOpacity={0.8}
          >
            <Ionicons name="rocket" size={28} color={COLORS.secondary} />
            <Text style={[styles.cellLabel, { color: COLORS.secondary }]}>OPPORTUNITIES</Text>
            <Text style={styles.cellCount}>{opportunities.length} items</Text>
          </TouchableOpacity>

          {/* Risks / Threats */}
          <TouchableOpacity 
            style={[
              styles.cell, 
              styles.cellBR,
              selected === 'risks' && { borderColor: COLORS.danger, borderWidth: 2 }
            ]}
            onPress={() => setSelected('risks')}
            activeOpacity={0.8}
          >
            <Ionicons name="flame" size={28} color={COLORS.danger} />
            <Text style={[styles.cellLabel, { color: COLORS.danger }]}>THREATS / RISKS</Text>
            <Text style={styles.cellCount}>{risks.length} items</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Expanded Quadrant Details */}
      <Animated.View style={[
        styles.detailsContainer, 
        SHADOWS.soft, 
        { 
          opacity: fadeAnim, 
          backgroundColor: current.bgColor,
          borderColor: current.color
        }
      ]}>
        <View style={styles.detailsHeader}>
          <Ionicons name={current.icon} size={22} color={current.color} style={{ marginRight: SPACING.sm }} />
          <Text style={[styles.detailsTitle, { color: current.color }]}>{current.title}</Text>
        </View>
        
        {current.items.length > 0 ? (
          current.items.map((item, idx) => (
            <View key={idx} style={styles.detailItem}>
              <View style={[styles.bullet, { backgroundColor: current.color }]} />
              <Text style={styles.detailText}>{item}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No data available for this quadrant.</Text>
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.sm,
  },
  grid: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    height: 110,
  },
  cell: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  cellTL: {
    borderTopLeftRadius: BORDER_RADIUS.large,
  },
  cellTR: {
    borderTopRightRadius: BORDER_RADIUS.large,
  },
  cellBL: {
    borderBottomLeftRadius: BORDER_RADIUS.large,
  },
  cellBR: {
    borderBottomRightRadius: BORDER_RADIUS.large,
  },
  cellLabel: {
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
    letterSpacing: 0.5,
  },
  cellCount: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  detailsContainer: {
    borderWidth: 1.5,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
    paddingRight: SPACING.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: SPACING.sm,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    flex: 1,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
});

export default SwotMatrix;
