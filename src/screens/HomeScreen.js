// src/screens/HomeScreen.js
import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  RefreshControl, 
  TouchableOpacity,
  Platform
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { getReports } from '../storage/reportStorage';
import StatisticCard from '../components/StatisticCard';
import ReportCard from '../components/ReportCard';

export const HomeScreen = ({ navigation }) => {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    analyzed: 0,
    averageScore: 0,
    highestScore: 0,
    investorReady: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    const fetchedReports = await getReports();
    setReports(fetchedReports);
    
    // Calculate statistics
    if (fetchedReports.length > 0) {
      const analyzed = fetchedReports.length;
      const totalScore = fetchedReports.reduce((sum, r) => sum + r.overallScore, 0);
      const averageScore = Math.round(totalScore / analyzed);
      const highestScore = Math.max(...fetchedReports.map(r => r.overallScore));
      const investorReady = fetchedReports.filter(r => r.overallScore >= 85).length;

      setStats({
        analyzed,
        averageScore,
        highestScore,
        investorReady
      });
    } else {
      setStats({
        analyzed: 0,
        averageScore: 0,
        highestScore: 0,
        investorReady: 0
      });
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const recentReports = reports.slice(0, 3);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Premium Dashboard Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>StartupSpark AI</Text>
          <Text style={styles.headerSubtitle}>Validate and launch your opportunities.</Text>
        </View>
        <TouchableOpacity 
          style={styles.historyBtn} 
          onPress={() => navigation.navigate('History')}
          activeOpacity={0.7}
        >
          <Ionicons name="bookmark-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
      >
        {/* Statistics Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatisticCard 
              title="Ideas Analyzed" 
              value={stats.analyzed} 
              iconName="bulb-outline" 
              color={COLORS.primary} 
            />
            <StatisticCard 
              title="Average Score" 
              value={`${stats.averageScore}/100`} 
              iconName="analytics-outline" 
              color={COLORS.secondary} 
            />
          </View>
          <View style={styles.statsRow}>
            <StatisticCard 
              title="Highest Score" 
              value={`${stats.highestScore}/100`} 
              iconName="trending-up-outline" 
              color={COLORS.success} 
            />
            <StatisticCard 
              title="Investor Ready" 
              value={stats.investorReady} 
              iconName="ribbon-outline" 
              color={COLORS.warning} 
            />
          </View>
        </View>

        {/* Premium Founder's Toolkit Hub */}
        <View style={styles.toolkitSection}>
          <Text style={styles.sectionTitle}>Founder's Toolkit</Text>
          
          {/* Main Action Banner */}
          <TouchableOpacity 
            style={[styles.mainActionBanner, SHADOWS.medium]}
            onPress={() => navigation.navigate('Submission')}
            activeOpacity={0.9}
          >
            <View style={styles.mainActionContent}>
              <View style={styles.mainActionIcon}>
                <Ionicons name="sparkles" size={26} color={COLORS.white} />
              </View>
              <View style={styles.mainActionTexts}>
                <Text style={styles.mainActionTitle}>Validate Startup Idea</Text>
                <Text style={styles.mainActionDesc}>
                  Submit description to generate a VC-grade analysis report.
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="rgba(255, 255, 255, 0.8)" />
          </TouchableOpacity>

          {/* Grid for Toolkits */}
          <View style={styles.toolkitGrid}>
            <View style={styles.toolkitRow}>
              {/* Tool 1: Market Calculator */}
              <TouchableOpacity 
                style={[styles.toolCard, SHADOWS.soft]}
                onPress={() => navigation.navigate('MarketCalculator')}
                activeOpacity={0.8}
              >
                <View style={[styles.toolIconBg, { backgroundColor: '#E0F2FE' }]}>
                  <Ionicons name="calculator" size={20} color="#0284C7" />
                </View>
                <Text style={styles.toolTitle}>TAM Modeler</Text>
                <Text style={styles.toolSubtitle}>Calculate market size sizing values.</Text>
              </TouchableOpacity>

              {/* Tool 2: Copywriter */}
              <TouchableOpacity 
                style={[styles.toolCard, SHADOWS.soft]}
                onPress={() => navigation.navigate('PitchGenerator')}
                activeOpacity={0.8}
              >
                <View style={[styles.toolIconBg, { backgroundColor: '#F5F3FF' }]}>
                  <Ionicons name="create" size={20} color={COLORS.secondary} />
                </View>
                <Text style={styles.toolTitle}>AI Pitch Copywriter</Text>
                <Text style={styles.toolSubtitle}>Twitter, Elevator, and Cold Emails.</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.toolkitRow}>
              {/* Tool 3: Playbook */}
              <TouchableOpacity 
                style={[styles.toolCard, SHADOWS.soft]}
                onPress={() => navigation.navigate('Playbook')}
                activeOpacity={0.8}
              >
                <View style={[styles.toolIconBg, { backgroundColor: '#FEF3C7' }]}>
                  <Ionicons name="compass" size={20} color="#D97706" />
                </View>
                <Text style={styles.toolTitle}>MVP Checklist</Text>
                <Text style={styles.toolSubtitle}>Checklist task playbook launches.</Text>
              </TouchableOpacity>

              {/* Tool 4: Comparison */}
              <TouchableOpacity 
                style={[styles.toolCard, SHADOWS.soft]}
                onPress={() => navigation.navigate('Comparison')}
                activeOpacity={0.8}
              >
                <View style={[styles.toolIconBg, { backgroundColor: '#FEE2E2' }]}>
                  <Ionicons name="git-compare" size={20} color={COLORS.danger} />
                </View>
                <Text style={styles.toolTitle}>Compare Ideas</Text>
                <Text style={styles.toolSubtitle}>Side-by-side startup matrix charts.</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Reports Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Analyses</Text>
          {reports.length > 3 && (
            <TouchableOpacity onPress={() => navigation.navigate('History')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          )}
        </View>

        {recentReports.length > 0 ? (
          recentReports.map(report => (
            <ReportCard 
              key={report.id}
              report={report}
              onPress={() => navigation.navigate('Details', { report })}
            />
          ))
        ) : (
          <View style={styles.emptyRecent}>
            <Ionicons name="document-text-outline" size={36} color={COLORS.textMuted} />
            <Text style={styles.emptyRecentText}>No startup ideas analyzed yet.</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Submission')}>
              <Text style={styles.emptyRecentLink}>Validate your first idea</Text>
            </TouchableOpacity>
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
      ios: {
        paddingTop: 44,
      },
      android: {
        paddingTop: StatusBar.currentHeight || 24,
      },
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.8,
  },
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  historyBtn: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.medium,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  statsGrid: {
    marginVertical: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -SPACING.xs,
  },
  toolkitSection: {
    marginVertical: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  mainActionBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  mainActionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  mainActionIcon: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.medium,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  mainActionTexts: {
    flex: 1,
  },
  mainActionTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  mainActionDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    marginTop: 2,
    lineHeight: 16,
  },
  toolkitGrid: {
    marginTop: SPACING.xs,
  },
  toolkitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4,
    marginBottom: 8,
  },
  toolCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    alignItems: 'flex-start',
  },
  toolIconBg: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  toolTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  toolSubtitle: {
    fontSize: 10,
    color: COLORS.textSecondary,
    lineHeight: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  emptyRecent: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  emptyRecentText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    marginBottom: 4,
  },
  emptyRecentLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default HomeScreen;
