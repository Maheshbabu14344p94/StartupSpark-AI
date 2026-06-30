// src/screens/ComparisonScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList, 
  StatusBar,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import { getReports } from '../storage/reportStorage';
import AppHeader from '../components/AppHeader';
import EmptyState from '../components/EmptyState';

export const ComparisonScreen = ({ navigation }) => {
  const [reports, setReports] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [compareMode, setCompareMode] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const fetchedReports = await getReports();
    setReports(fetchedReports);
  };

  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(item => item !== id));
    } else {
      if (selectedIds.length >= 3) {
        Alert.alert('Limit Reached', 'You can compare a maximum of 3 ideas at a time.');
        return;
      }
      setSelectedIds(prev => [...prev, id]);
    }
  };

  const selectedReports = reports.filter(r => selectedIds.includes(r.id));

  // Determine which report is the "winner" (highest overallScore)
  const getWinnerId = () => {
    if (selectedReports.length < 2) return null;
    let highest = -1;
    let winnerId = null;
    selectedReports.forEach(r => {
      if (r.overallScore > highest) {
        highest = r.overallScore;
        winnerId = r.id;
      }
    });
    return winnerId;
  };

  const winnerId = getWinnerId();

  // Score comparison meter renderer
  const renderCompareMeter = (score, color, isReversed = false) => {
    // For reversed metrics like Competition, lower score is better
    let ratingColor = color;
    if (isReversed) {
      ratingColor = score >= 70 ? COLORS.danger : score >= 40 ? COLORS.warning : COLORS.success;
    } else {
      ratingColor = score >= 75 ? COLORS.success : score >= 50 ? COLORS.warning : COLORS.danger;
    }

    return (
      <View style={styles.meterContainer}>
        <Text style={[styles.meterValue, { color: ratingColor }]}>{score}/100</Text>
        <View style={styles.meterBg}>
          <View style={[styles.meterFill, { width: `${score}%`, backgroundColor: ratingColor }]} />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader 
        title="Compare Ideas" 
        showBackButton={true}
        onBackPress={() => {
          if (compareMode) {
            setCompareMode(false);
          } else {
            navigation.goBack();
          }
        }}
      />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {reports.length < 2 ? (
        <EmptyState
          title="Not Enough Reports"
          description="You need at least 2 saved startup evaluations to use the comparison dashboard."
          iconName="git-compare-outline"
          actionTitle="Validate Idea Now"
          onAction={() => navigation.navigate('Submission')}
        />
      ) : !compareMode ? (
        // Selection Mode
        <View style={{ flex: 1 }}>
          <View style={styles.selectionHeader}>
            <Text style={styles.selectionTitle}>Select Ideas to Compare</Text>
            <Text style={styles.selectionSubtitle}>
              Select 2 or 3 startup ideas from the list below to compare metrics side-by-side.
            </Text>
          </View>
          
          <FlatList
            style={styles.flatList}
            data={reports}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <TouchableOpacity 
                  style={[
                    styles.selectionCard, 
                    isSelected && styles.selectionCardActive,
                    SHADOWS.soft
                  ]}
                  onPress={() => handleToggleSelect(item.id)}
                  activeOpacity={0.8}
                >
                  <View style={styles.selectionCardHeader}>
                    <View style={[
                      styles.selectionCheckbox,
                      isSelected && styles.selectionCheckboxActive
                    ]}>
                      {isSelected && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
                    </View>
                    <Text style={styles.ideaText} numberOfLines={2}>{item.idea}</Text>
                  </View>
                  <View style={styles.selectionCardMeta}>
                    <View style={styles.metaBadge}>
                      <Text style={styles.metaBadgeText}>{item.industry}</Text>
                    </View>
                    <Text style={styles.scoreText}>Overall Score: <Text style={{ fontWeight: '700', color: COLORS.primary }}>{item.overallScore}</Text></Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />

          <View style={styles.selectionFooter}>
            <TouchableOpacity 
              style={[
                styles.compareBtn,
                selectedIds.length < 2 && styles.compareBtnDisabled
              ]}
              disabled={selectedIds.length < 2}
              onPress={() => setCompareMode(true)}
            >
              <Ionicons name="git-compare" size={20} color={COLORS.white} style={{ marginRight: 8 }} />
              <Text style={styles.compareBtnText}>
                Compare Selected ({selectedIds.length})
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // Comparison Matrix Mode
        <ScrollView style={styles.matrixContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.matrixHeaderRow}>
            <Text style={styles.matrixTitle}>Comparison Matrix</Text>
            <TouchableOpacity style={styles.resetBtn} onPress={() => setCompareMode(false)}>
              <Text style={styles.resetBtnText}>Change Selection</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} contentContainerStyle={styles.horizontalScroll}>
            <View style={styles.table}>
              {/* Row 1: Header/Name */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]} />
                {selectedReports.map(item => {
                  const isWinner = winnerId === item.id;
                  return (
                    <View key={item.id} style={[styles.tableCell, styles.dataCol, isWinner && styles.winnerCol]}>
                      {isWinner && (
                        <View style={styles.winnerBadge}>
                          <Ionicons name="trophy" size={10} color={COLORS.white} style={{ marginRight: 2 }} />
                          <Text style={styles.winnerBadgeText}>Top Choice</Text>
                        </View>
                      )}
                      <Text style={styles.tableIdeaHeader} numberOfLines={3}>"{item.idea}"</Text>
                    </View>
                  );
                })}
              </View>

              {/* Row 2: Overall Score */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Overall Score</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    <Text style={styles.tableScoreLarge}>{item.overallScore}</Text>
                    <Text style={styles.tableScoreMax}>/100</Text>
                  </View>
                ))}
              </View>

              {/* Row 3: Success Probability */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Success Probability</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    <Text style={[styles.tableValueBold, { color: COLORS.success }]}>
                      {item.analysis?.successProbability}%
                    </Text>
                  </View>
                ))}
              </View>

              {/* Row 4: Market Demand */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Market Demand</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    {renderCompareMeter(item.analysis?.marketDemandScore, COLORS.success)}
                  </View>
                ))}
              </View>

              {/* Row 5: Competition Threat */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Competition Level</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    {renderCompareMeter(item.analysis?.competitionScore, COLORS.danger, true)}
                  </View>
                ))}
              </View>

              {/* Row 6: Revenue Potential */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Revenue Potential</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    {renderCompareMeter(item.analysis?.revenueScore, COLORS.success)}
                  </View>
                ))}
              </View>

              {/* Row 7: Scalability */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Scalability</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    {renderCompareMeter(item.analysis?.scalabilityScore, COLORS.success)}
                  </View>
                ))}
              </View>

              {/* Row 8: Business Model */}
              <View style={styles.tableRow}>
                <View style={[styles.tableCell, styles.firstCol]}>
                  <Text style={styles.rowHeaderLabel}>Business Model</Text>
                </View>
                {selectedReports.map(item => (
                  <View key={item.id} style={[styles.tableCell, styles.dataCol, winnerId === item.id && styles.winnerCol]}>
                    <Text style={styles.tableModelText} numberOfLines={2}>
                      {item.analysis?.recommendedBusinessModel?.strategy || 'N/A'}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
          
          <View style={styles.matrixFooter}>
            <Text style={styles.footerNote}>
              🏆 **Top Choice Recommendation**: We recommend pursuing **"{reports.find(r => r.id === winnerId)?.idea}"** first, as it possesses the strongest validation rating and business fundamentals.
            </Text>
          </View>
        </ScrollView>
      )}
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
  flatList: {
    flex: 1,
    ...Platform.select({
      web: {
        overflowY: 'auto',
      },
    }),
  },
  selectionHeader: {
    padding: SPACING.lg,
  },
  selectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  selectionSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  selectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.lightGray,
    marginBottom: SPACING.md,
  },
  selectionCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  selectionCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  selectionCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    backgroundColor: COLORS.white,
  },
  selectionCheckboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  ideaText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  selectionCardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 40, // align with idea text
  },
  metaBadge: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.small,
  },
  metaBadgeText: {
    fontSize: 10,
    fontWeight: '750',
    color: COLORS.textSecondary,
  },
  scoreText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  selectionFooter: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  compareBtn: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: BORDER_RADIUS.large,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compareBtnDisabled: {
    backgroundColor: COLORS.textMuted,
  },
  compareBtnText: {
    color: COLORS.white,
    fontWeight: '650',
    fontSize: 16,
  },
  
  // Matrix Styles
  matrixContainer: {
    flex: 1,
    ...Platform.select({
      web: {
        overflowY: 'auto',
      },
    }),
  },
  matrixHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  matrixTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  resetBtn: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.medium,
  },
  resetBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  horizontalScroll: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  table: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  tableCell: {
    padding: SPACING.md,
    justifyContent: 'center',
  },
  firstCol: {
    width: 140,
    backgroundColor: COLORS.lightGray,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  dataCol: {
    width: 160,
    alignItems: 'center',
    borderRightWidth: 0.5,
    borderRightColor: COLORS.lightGray,
  },
  winnerCol: {
    backgroundColor: 'rgba(79, 70, 229, 0.03)',
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  rowHeaderLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  tableIdeaHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 18,
  },
  winnerBadge: {
    backgroundColor: '#F59E0B', // Amber
    borderRadius: BORDER_RADIUS.small,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 4,
    alignSelf: 'center',
  },
  winnerBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.white,
  },
  tableScoreLarge: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  tableScoreMax: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  tableValueBold: {
    fontSize: 16,
    fontWeight: '700',
  },
  tableModelText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  meterContainer: {
    width: '100%',
    alignItems: 'center',
  },
  meterValue: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  meterBg: {
    width: '80%',
    height: 4,
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.round,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.round,
  },
  matrixFooter: {
    padding: SPACING.lg,
    marginHorizontal: SPACING.lg,
    backgroundColor: 'rgba(79, 70, 229, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(79, 70, 229, 0.1)',
    borderRadius: BORDER_RADIUS.large,
    marginBottom: SPACING.xxl,
  },
  footerNote: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});

export default ComparisonScreen;
