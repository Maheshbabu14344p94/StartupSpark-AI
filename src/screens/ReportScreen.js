// src/screens/ReportScreen.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  Alert, 
  Share,
  Platform,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import { saveReport } from '../storage/reportStorage';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ScoreCard from '../components/ScoreCard';
import InsightCard from '../components/InsightCard';
import SwotMatrix from '../components/SwotMatrix';

export const ReportScreen = ({ route, navigation }) => {
  const { report, ideaData } = route.params;
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Destructure AI report fields
  const {
    overallScore,
    badge,
    marketDemandScore,
    marketDemandDesc,
    competitionScore,
    competitionDesc,
    revenueScore,
    revenueDesc,
    scalabilityScore,
    scalabilityDesc,
    riskScore,
    riskDesc,
    innovationScore,
    innovationDesc,
    executiveSummary,
    strengths = [],
    weaknesses = [],
    risks = [],
    opportunities = [],
    suggestedImprovements = [],
    recommendedBusinessModel = { strategy: '', reason: '' },
    successProbability
  } = report;

  // Determine badge styling based on overall score
  const getBadgeConfig = () => {
    switch (badge) {
      case 'Investor Ready':
        return { color: COLORS.success, bgColor: '#DCFCE7', icon: 'ribbon' };
      case 'Strong Potential Startup':
        return { color: COLORS.primary, bgColor: COLORS.primaryLight, icon: 'checkmark-circle' };
      case 'Needs Refinement':
      default:
        return { color: COLORS.danger, bgColor: '#FEE2E2', icon: 'alert-circle' };
    }
  };

  const badgeConfig = getBadgeConfig();

  // Save analysis locally
  const handleSaveReport = async () => {
    setSaving(true);
    const newReport = {
      id: Date.now().toString(),
      idea: ideaData.idea,
      industry: ideaData.industry,
      date: new Date().toISOString(),
      overallScore,
      analysis: report
    };

    const success = await saveReport(newReport);
    setSaving(false);
    
    if (success) {
      setIsSaved(true);
      Alert.alert(
        'Report Saved',
        'Your startup evaluation report has been saved to history.',
        [
          { text: 'View History', onPress: () => navigation.navigate('History') },
          { text: 'Go Home', onPress: () => navigation.navigate('Home') }
        ]
      );
    } else {
      Alert.alert('Error', 'Failed to save the report. Please try again.');
    }
  };

  // Share report details
  const handleShare = async () => {
    try {
      const shareContent = `StartupSpark AI Evaluation Report
Idea: "${ideaData.idea}"
Overall Score: ${overallScore}/100 - ${badge}
Success Probability: ${successProbability}%

Recommended Business Model: ${recommendedBusinessModel.strategy}
Summary: ${executiveSummary}`;

      await Share.share({
        message: shareContent,
        title: 'StartupSpark AI Report'
      });
    } catch (error) {
      console.error('Error sharing report:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <AppHeader 
        title="Analysis Report" 
        showBackButton={true}
        onBackPress={() => {
          if (!isSaved) {
            Alert.alert(
              'Unsaved Changes',
              'Are you sure you want to leave? This report will be lost.',
              [
                { text: 'Stay', style: 'cancel' },
                { text: 'Discard', style: 'destructive', onPress: () => navigation.navigate('Home') }
              ]
            );
          } else {
            navigation.navigate('Home');
          }
        }}
        rightComponent={
          <TouchableOpacity style={styles.shareBtn} onPress={handleShare} activeOpacity={0.7}>
            <Ionicons name="share-social-outline" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        }
      />

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Overall Score Section */}
        <View style={[styles.scoreContainer, SHADOWS.soft]}>
          <Text style={styles.scoreTitle}>Overall Startup Score</Text>
          <View style={styles.scoreRow}>
            <Text style={styles.overallScoreText}>{overallScore}</Text>
            <Text style={styles.scoreMaxText}>/100</Text>
          </View>
          
          <View style={[styles.badge, { backgroundColor: badgeConfig.bgColor }]}>
            <Ionicons name={badgeConfig.icon} size={16} color={badgeConfig.color} style={{ marginRight: 6 }} />
            <Text style={[styles.badgeText, { color: badgeConfig.color }]}>{badge}</Text>
          </View>
        </View>

        {/* Executive Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Executive Summary</Text>
          <View style={[styles.summaryCard, SHADOWS.soft]}>
            <Text style={styles.summaryText}>{executiveSummary}</Text>
          </View>
        </View>

        {/* Success Probability Circle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Success Probability</Text>
          <View style={[styles.probabilityCard, SHADOWS.soft]}>
            <View style={styles.circleOuter}>
              <View style={[styles.circleInner, { borderColor: successProbability >= 70 ? COLORS.success : successProbability >= 50 ? COLORS.warning : COLORS.danger }]}>
                <Text style={styles.probabilityPercentage}>{successProbability}%</Text>
                <Text style={styles.probabilityLabel}>Probability</Text>
              </View>
            </View>
            <Text style={styles.probabilityDesc}>
              Estimated likelihood of long-term viability based on current market dynamics and business model feasibility.
            </Text>
          </View>
        </View>

        {/* Score Cards Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Core Business Metrics</Text>
          <ScoreCard 
            title="Market Demand" 
            score={marketDemandScore} 
            description={marketDemandDesc} 
            iconName="people-outline" 
          />
          <ScoreCard 
            title="Competition Level" 
            score={competitionScore} 
            description={competitionDesc} 
            iconName="podium-outline" 
            reverse={true} 
          />
          <ScoreCard 
            title="Revenue Potential" 
            score={revenueScore} 
            description={revenueDesc} 
            iconName="cash-outline" 
          />
          <ScoreCard 
            title="Scalability" 
            score={scalabilityScore} 
            description={scalabilityDesc} 
            iconName="trending-up-outline" 
          />
          <ScoreCard 
            title="Innovation Score" 
            score={innovationScore} 
            description={innovationDesc} 
            iconName="bulb-outline" 
          />
          <ScoreCard 
            title="Risk Level" 
            score={riskScore} 
            description={riskDesc} 
            iconName="alert-circle-outline" 
            reverse={true} 
          />
        </View>

        {/* Interactive SWOT Matrix */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interactive SWOT Analysis</Text>
          <SwotMatrix 
            strengths={strengths}
            weaknesses={weaknesses}
            opportunities={opportunities}
            risks={risks}
          />
        </View>

        {/* Next Steps / Founder Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next Steps for Founder</Text>
          <View style={[styles.nextStepsCard, SHADOWS.soft]}>
            <Text style={styles.nextStepsDesc}>
              Use our AI-powered copywriting and product launch modules to start building your MVP immediately.
            </Text>
            <TouchableOpacity 
              style={styles.nextStepRow}
              onPress={() => navigation.navigate('PitchGenerator', { report: { idea: ideaData.idea, analysis: report } })}
              activeOpacity={0.8}
            >
              <View style={[styles.nextStepIconBg, { backgroundColor: '#F5F3FF' }]}>
                <Ionicons name="create" size={18} color={COLORS.secondary} />
              </View>
              <View style={styles.nextStepTexts}>
                <Text style={styles.nextStepTitle}>Generate Pitch Copy</Text>
                <Text style={styles.nextStepSubtitle}>Get one-liners, email drafts & elevator pitches.</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.nextStepRow, { marginTop: SPACING.md, borderBottomWidth: 0 }]}
              onPress={() => navigation.navigate('Playbook', { report: { idea: ideaData.idea, analysis: report } })}
              activeOpacity={0.8}
            >
              <View style={[styles.nextStepIconBg, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="compass" size={18} color="#D97706" />
              </View>
              <View style={styles.nextStepTexts}>
                <Text style={styles.nextStepTitle}>MVP Launch Playbook</Text>
                <Text style={styles.nextStepSubtitle}>Get step-by-step lean verification checklist.</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>


        {/* Business Model Recommendation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended Business Model</Text>
          <View style={[styles.monetizationCard, SHADOWS.soft]}>
            <View style={styles.modelHeader}>
              <Ionicons name="wallet-outline" size={24} color={COLORS.primary} />
              <Text style={styles.modelStrategy}>{recommendedBusinessModel.strategy}</Text>
            </View>
            <View style={styles.divider} />
            <Text style={styles.modelReason}>{recommendedBusinessModel.reason}</Text>
          </View>
        </View>

        {/* Suggested Improvements */}
        {suggestedImprovements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suggested Improvements</Text>
            {suggestedImprovements.map((imp, idx) => (
              <InsightCard key={`imp-${idx}`} type="improvement" content={imp} />
            ))}
          </View>
        )}

        {/* Actions Button */}
        {!isSaved ? (
          <View style={styles.buttonContainer}>
            <PrimaryButton 
              title="Save Report to History" 
              onPress={handleSaveReport}
              loading={saving}
              icon={<Ionicons name="bookmark-outline" size={18} color={COLORS.white} />}
            />
            <SecondaryButton 
              title="Go Back Home" 
              onPress={() => navigation.navigate('Home')}
              style={{ marginTop: SPACING.md }}
            />
          </View>
        ) : (
          <View style={styles.buttonContainer}>
            <SecondaryButton 
              title="Return to Dashboard" 
              onPress={() => navigation.navigate('Home')}
            />
          </View>
        )}
      </ScrollView>
    </View>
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
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  scoreContainer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.extraLarge,
    padding: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.lightGray,
    marginBottom: SPACING.lg,
  },
  scoreTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.md,
  },
  overallScoreText: {
    fontSize: 54,
    fontWeight: '800',
    color: COLORS.text,
  },
  scoreMaxText: {
    fontSize: 20,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.medium,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  summaryText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 22,
    fontWeight: '400',
  },
  probabilityCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  circleOuter: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  circleInner: {
    width: 114,
    height: 114,
    borderRadius: 57,
    backgroundColor: COLORS.white,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  probabilityPercentage: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
  },
  probabilityLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  probabilityDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  monetizationCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  modelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  modelStrategy: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: SPACING.sm,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.sm,
  },
  modelReason: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  buttonContainer: {
    marginTop: SPACING.lg,
  },
  nextStepsCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  nextStepsDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  nextStepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  nextStepIconBg: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  nextStepTexts: {
    flex: 1,
  },
  nextStepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  nextStepSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default ReportScreen;
