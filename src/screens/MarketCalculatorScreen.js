// src/screens/MarketCalculatorScreen.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import AppHeader from '../components/AppHeader';

const ContainerView = Platform.OS === 'web' ? View : KeyboardAvoidingView;

export const MarketCalculatorScreen = () => {
  const [audience, setAudience] = useState('100000'); // 100k default
  const [pricing, setPricing] = useState('120'); // $120/year default ($10/month)
  const [samPercent, setSamPercent] = useState(30); // 30% default
  const [somPercent, setSomPercent] = useState(5); // 5% default

  // Parse values safely
  const parseNum = (val) => {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? 0 : num;
  };

  const audienceNum = parseNum(audience);
  const pricingNum = parseNum(pricing);

  // Calculations
  const tam = audienceNum * pricingNum;
  const sam = Math.round(tam * (samPercent / 100));
  const som = Math.round(tam * (somPercent / 100));

  // Formatter
  const formatCurrency = (value) => {
    if (value >= 1.0e9) return `$${(value / 1.0e9).toFixed(1)}B`;
    if (value >= 1.0e6) return `$${(value / 1.0e6).toFixed(1)}M`;
    if (value >= 1.0e3) return `$${(value / 1.0e3).toFixed(0)}K`;
    return `$${value}`;
  };

  const handleAudiencePreset = (val) => setAudience(val.toString());
  const handlePricingPreset = (val) => setPricing(val.toString());

  return (
    <ContainerView 
      style={styles.container}
      {...(Platform.OS !== 'web' ? {
        behavior: Platform.OS === 'ios' ? 'padding' : 'height'
      } : {})}
    >
      <AppHeader title="Market Size Calculator" showBackButton={true} />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionHeading}>TAM / SAM / SOM Modeler</Text>
        <Text style={styles.sectionSubtitle}>
          Estimate your Total, Serviceable, and Obtainable market sizes. Investors love to see these metrics quantified.
        </Text>

        {/* Dynamic Visual Graph Bar */}
        <View style={[styles.graphCard, SHADOWS.soft]}>
          <Text style={styles.graphCardTitle}>Visualizing Market Share</Text>
          <View style={styles.stackedBar}>
            <View style={[styles.barSegment, { flex: 1, backgroundColor: COLORS.primary }]}>
              <Text style={styles.segmentText}>TAM</Text>
            </View>
            <View style={[styles.barSegment, { flex: samPercent / 100, backgroundColor: COLORS.secondary }]}>
              <Text style={styles.segmentText}>SAM</Text>
            </View>
            <View style={[styles.barSegment, { flex: somPercent / 100, backgroundColor: COLORS.success }]}>
              <Text style={styles.segmentText}>SOM</Text>
            </View>
          </View>
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: COLORS.primary }]} />
              <Text style={styles.legendText}>TAM: {formatCurrency(tam)}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: COLORS.secondary }]} />
              <Text style={styles.legendText}>SAM: {formatCurrency(sam)} ({samPercent}%)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: COLORS.success }]} />
              <Text style={styles.legendText}>SOM: {formatCurrency(som)} ({somPercent}%)</Text>
            </View>
          </View>
        </View>

        {/* Inputs */}
        <View style={styles.inputsSection}>
          {/* Target Audience Size */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Target Audience Size</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={audienceNum.toLocaleString()}
              onChangeText={(text) => setAudience(text.replace(/[^0-9]/g, ''))}
            />
            {/* Presets */}
            <View style={styles.presetsRow}>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handleAudiencePreset(50000)}>
                <Text style={styles.presetBtnText}>50K</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handleAudiencePreset(250000)}>
                <Text style={styles.presetBtnText}>250K</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handleAudiencePreset(1000000)}>
                <Text style={styles.presetBtnText}>1M</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handleAudiencePreset(5000000)}>
                <Text style={styles.presetBtnText}>5M</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Pricing per User per Year */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Annual Pricing per User (ACV) ($)</Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={pricing}
              onChangeText={(text) => setPricing(text.replace(/[^0-9]/g, ''))}
            />
            {/* Presets */}
            <View style={styles.presetsRow}>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handlePricingPreset(12)}>
                <Text style={styles.presetBtnText}>$12/yr</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handlePricingPreset(60)}>
                <Text style={styles.presetBtnText}>$60/yr</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handlePricingPreset(120)}>
                <Text style={styles.presetBtnText}>$120/yr</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.presetBtn} onPress={() => handlePricingPreset(500)}>
                <Text style={styles.presetBtnText}>$500/yr</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Adjustment Toggles for SAM/SOM percents */}
          <View style={styles.adjustGrid}>
            <View style={styles.adjustCol}>
              <Text style={styles.adjustLabel}>SAM Share ({samPercent}%)</Text>
              <View style={styles.adjustButtons}>
                <TouchableOpacity 
                  style={styles.adjustBtn} 
                  onPress={() => setSamPercent(prev => Math.max(5, prev - 5))}
                >
                  <Ionicons name="remove" size={16} color={COLORS.text} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.adjustBtn} 
                  onPress={() => setSamPercent(prev => Math.min(95, prev + 5))}
                >
                  <Ionicons name="add" size={16} color={COLORS.text} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.adjustCol}>
              <Text style={styles.adjustLabel}>SOM Share ({somPercent}%)</Text>
              <View style={styles.adjustButtons}>
                <TouchableOpacity 
                  style={styles.adjustBtn} 
                  onPress={() => setSomPercent(prev => Math.max(1, prev - 1))}
                >
                  <Ionicons name="remove" size={16} color={COLORS.text} />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.adjustBtn} 
                  onPress={() => setSomPercent(prev => Math.min(25, prev + 1))}
                >
                  <Ionicons name="add" size={16} color={COLORS.text} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Display Outputs */}
        <Text style={styles.resultsHeading}>Calculated Market Value</Text>
        
        {/* TAM Card */}
        <View style={[styles.marketCard, { borderLeftColor: COLORS.primary }]}>
          <View style={styles.marketCardHeader}>
            <Text style={styles.marketCardTitle}>Total Addressable Market (TAM)</Text>
            <Text style={[styles.marketValue, { color: COLORS.primary }]}>{formatCurrency(tam)}</Text>
          </View>
          <Text style={styles.marketCardDesc}>
            The overall revenue opportunity available if your startup achieves 100% market share.
          </Text>
        </View>

        {/* SAM Card */}
        <View style={[styles.marketCard, { borderLeftColor: COLORS.secondary }]}>
          <View style={styles.marketCardHeader}>
            <Text style={styles.marketCardTitle}>Serviceable Addressable Market (SAM)</Text>
            <Text style={[styles.marketValue, { color: COLORS.secondary }]}>{formatCurrency(sam)}</Text>
          </View>
          <Text style={styles.marketCardDesc}>
            The segment of the TAM targeted by your products that is within your geographical and operational reach.
          </Text>
        </View>

        {/* SOM Card */}
        <View style={[styles.marketCard, { borderLeftColor: COLORS.success }]}>
          <View style={styles.marketCardHeader}>
            <Text style={styles.marketCardTitle}>Serviceable Obtainable Market (SOM)</Text>
            <Text style={[styles.marketValue, { color: COLORS.success }]}>{formatCurrency(som)}</Text>
          </View>
          <Text style={styles.marketCardDesc}>
            The portion of your SAM that you can realistically capture in the short term (your initial target market share).
          </Text>
        </View>
      </ScrollView>
    </ContainerView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    ...Platform.select({
      web: {
        height: '100vh',
        maxHeight: '100vh',
      },
    }),
  },
  scrollView: {
    flex: 1,
    ...Platform.select({
      web: {
        overflowY: 'auto',
      },
    }),
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  sectionHeading: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  graphCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    marginBottom: SPACING.lg,
  },
  graphCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  stackedBar: {
    height: 36,
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.medium,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  barSegment: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  segmentText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  legendContainer: {
    marginTop: SPACING.xs,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 3,
    marginRight: SPACING.sm,
  },
  legendText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  inputsSection: {
    marginBottom: SPACING.lg,
  },
  formGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.md,
    height: 52,
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  presetsRow: {
    flexDirection: 'row',
    marginTop: SPACING.sm,
    justifyContent: 'space-between',
  },
  presetBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.small,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 2,
  },
  presetBtnText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  adjustGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
  },
  adjustCol: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.sm,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  adjustLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  adjustButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  adjustBtn: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.small,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  resultsHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  marketCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderLeftWidth: 6,
    marginBottom: SPACING.md,
  },
  marketCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  marketCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    flex: 1,
    marginRight: SPACING.xs,
  },
  marketValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  marketCardDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});

export default MarketCalculatorScreen;
