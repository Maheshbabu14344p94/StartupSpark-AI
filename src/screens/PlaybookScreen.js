// src/screens/PlaybookScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator, 
  Modal, 
  FlatList,
  StatusBar,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import { getReports } from '../storage/reportStorage';
import { generateLaunchPlaybook } from '../services/geminiService';
import AppHeader from '../components/AppHeader';
import EmptyState from '../components/EmptyState';

export const PlaybookScreen = ({ route, navigation }) => {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [playbook, setPlaybook] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Progress Checklist states: array of boolean values corresponding to steps
  const [checkedSteps, setCheckedSteps] = useState([false, false, false, false, false]);

  const [selectorVisible, setSelectorVisible] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const fetchedReports = await getReports();
    setReports(fetchedReports);

    // If navigation passed a report, auto select it
    if (route.params?.report) {
      const rep = route.params.report;
      setSelectedReport(rep);
      handleGeneratePlaybook(rep.idea, rep.analysis?.recommendedBusinessModel?.strategy || 'Other');
    } else if (fetchedReports.length > 0) {
      setSelectedReport(fetchedReports[0]);
      handleGeneratePlaybook(fetchedReports[0].idea, fetchedReports[0].analysis?.recommendedBusinessModel?.strategy || 'Other');
    }
  };

  const handleGeneratePlaybook = async (ideaText, bizModel) => {
    setLoading(true);
    setPlaybook(null);
    setCheckedSteps([false, false, false, false, false]); // reset checklist
    try {
      const result = await generateLaunchPlaybook(ideaText, bizModel);
      setPlaybook(result);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to generate launch playbook.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectReport = (reportItem) => {
    setSelectedReport(reportItem);
    setSelectorVisible(false);
    handleGeneratePlaybook(reportItem.idea, reportItem.analysis?.recommendedBusinessModel?.strategy || 'Other');
  };

  const toggleStep = (index) => {
    const updated = [...checkedSteps];
    updated[index] = !updated[index];
    setCheckedSteps(updated);
  };

  // Progress calculations
  const completedCount = checkedSteps.filter(Boolean).length;
  const progressPercent = playbook?.tasks ? Math.round((completedCount / playbook.tasks.length) * 100) : 0;

  return (
    <View style={styles.container}>
      <AppHeader title="MVP Launch Playbook" showBackButton={true} />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {reports.length === 0 ? (
        <EmptyState
          title="No Startup Ideas Yet"
          description="You need to validate a startup idea first to generate a customized launch playbook."
          iconName="sparkles-outline"
          actionTitle="Validate Idea Now"
          onAction={() => navigation.navigate('Submission')}
        />
      ) : (
        <View style={styles.content}>
          {/* Selector Header Bar */}
          <TouchableOpacity 
            style={styles.selectorBar} 
            onPress={() => setSelectorVisible(true)}
            activeOpacity={0.8}
          >
            <View style={styles.selectorLeft}>
              <Ionicons name="compass-outline" size={20} color={COLORS.primary} style={{ marginRight: SPACING.sm }} />
              <Text style={styles.selectorLabel} numberOfLines={1}>
                {selectedReport ? selectedReport.idea : 'Select startup idea...'}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.loadingText}>Building your lean MVP checklist...</Text>
            </View>
          ) : playbook?.tasks ? (
            <View style={{ flex: 1 }}>
              {/* Progress Banner */}
              <View style={styles.progressBanner}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressTitle}>Launch Progress</Text>
                  <Text style={styles.progressCount}>{completedCount} of {playbook.tasks.length} Steps</Text>
                </View>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
                </View>
                <Text style={styles.progressPercentText}>{progressPercent}% Complete</Text>
              </View>

              <ScrollView 
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
              >
                {playbook.tasks.map((task, idx) => {
                  const isChecked = checkedSteps[idx];
                  return (
                    <TouchableOpacity 
                      key={task.step}
                      style={[
                        styles.taskCard, 
                        isChecked && styles.taskCardChecked,
                        SHADOWS.soft
                      ]}
                      onPress={() => toggleStep(idx)}
                      activeOpacity={0.9}
                    >
                      <View style={styles.taskHeader}>
                        <View style={[
                          styles.checkbox,
                          isChecked && styles.checkboxChecked
                        ]}>
                          {isChecked && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
                        </View>
                        <Text style={[
                          styles.taskTitle,
                          isChecked && styles.taskTextChecked
                        ]}>
                          Step {task.step}: {task.title}
                        </Text>
                      </View>
                      
                      <View style={styles.taskBody}>
                        <Text style={[styles.taskDesc, isChecked && styles.taskTextChecked]}>
                          {task.description}
                        </Text>
                        <View style={styles.criteriaContainer}>
                          <Text style={styles.criteriaLabel}>SUCCESS CRITERIA</Text>
                          <Text style={styles.criteriaText}>{task.successCriteria}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          ) : (
            <View style={styles.emptyView}>
              <Text style={styles.emptyViewText}>Select a startup idea from the bar above to load playbook.</Text>
            </View>
          )}
        </View>
      )}

      {/* Report Selector Modal */}
      <Modal
        visible={selectorVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectorVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          onPress={() => setSelectorVisible(false)}
          activeOpacity={1}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Choose Startup Idea</Text>
              <TouchableOpacity onPress={() => setSelectorVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={reports}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={[
                    styles.modalItem,
                    selectedReport?.id === item.id && styles.modalItemSelected
                  ]}
                  onPress={() => handleSelectReport(item)}
                >
                  <Text style={[
                    styles.modalItemText,
                    selectedReport?.id === item.id && styles.modalItemTextSelected
                  ]} numberOfLines={2}>
                    {item.idea}
                  </Text>
                  {selectedReport?.id === item.id && (
                    <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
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
  content: {
    flex: 1,
  },
  selectorBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.md,
  },
  selectorLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  loadingText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: SPACING.md,
  },
  progressBanner: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  progressCount: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.round,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.round,
  },
  progressPercentText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'right',
  },
  scrollContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  taskCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    marginBottom: SPACING.md,
  },
  taskCardChecked: {
    backgroundColor: '#F8FAFC',
    borderColor: COLORS.border,
    opacity: 0.8,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  checkboxChecked: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  taskTextChecked: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  taskBody: {
    marginLeft: 36, // Align with title text starting point
    marginTop: SPACING.sm,
  },
  taskDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  criteriaContainer: {
    backgroundColor: COLORS.lightGray,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.medium,
  },
  criteriaLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1.0,
    marginBottom: 4,
  },
  criteriaText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
    lineHeight: 16,
  },
  emptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyViewText: {
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  
  // Modal Selector Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.extraLarge,
    borderTopRightRadius: BORDER_RADIUS.extraLarge,
    maxHeight: '55%',
    minHeight: '30%',
    padding: SPACING.md,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    marginBottom: SPACING.sm,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  modalItemSelected: {
    borderBottomColor: COLORS.primaryLight,
  },
  modalItemText: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
    marginRight: SPACING.sm,
  },
  modalItemTextSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});

export default PlaybookScreen;
