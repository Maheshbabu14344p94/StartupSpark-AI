// src/screens/PitchGeneratorScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator, 
  Clipboard, 
  Modal, 
  FlatList,
  StatusBar,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import { getReports } from '../storage/reportStorage';
import { generateCopywritingPitches } from '../services/geminiService';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';
import EmptyState from '../components/EmptyState';

export const PitchGeneratorScreen = ({ route, navigation }) => {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [pitches, setPitches] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('oneliner'); // 'oneliner', 'elevator', 'email'
  
  // Clipboard copy indicators
  const [copiedOneLiner, setCopiedOneLiner] = useState(false);
  const [copiedElevator, setCopiedElevator] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Dropdown selector state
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
      handleGeneratePitches(rep.idea);
    } else if (fetchedReports.length > 0) {
      // Auto-select the most recent report
      setSelectedReport(fetchedReports[0]);
      handleGeneratePitches(fetchedReports[0].idea);
    }
  };

  const handleGeneratePitches = async (ideaText) => {
    setLoading(true);
    setPitches(null);
    try {
      const result = await generateCopywritingPitches(ideaText);
      setPitches(result);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to generate pitches.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectReport = (reportItem) => {
    setSelectedReport(reportItem);
    setSelectorVisible(false);
    handleGeneratePitches(reportItem.idea);
  };

  const copyToClipboard = (text, type) => {
    Clipboard.setString(text);
    if (type === 'oneliner') {
      setCopiedOneLiner(true);
      setTimeout(() => setCopiedOneLiner(false), 2000);
    } else if (type === 'elevator') {
      setCopiedElevator(true);
      setTimeout(() => setCopiedElevator(false), 2000);
    } else if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="AI Pitch Copywriter" showBackButton={true} />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {reports.length === 0 ? (
        <EmptyState
          title="No Startup Ideas Yet"
          description="You need to validate a startup idea first to generate pitch copywriting materials."
          iconName="sparkles-outline"
          actionTitle="Validate Idea Now"
          onAction={() => navigation.navigate('Submission')}
        />
      ) : (
        <View style={styles.content}>
          {/* Report Selector Header */}
          <TouchableOpacity 
            style={styles.selectorBar} 
            onPress={() => setSelectorVisible(true)}
            activeOpacity={0.8}
          >
            <View style={styles.selectorLeft}>
              <Ionicons name="bulb-outline" size={20} color={COLORS.primary} style={{ marginRight: SPACING.sm }} />
              <Text style={styles.selectorLabel} numberOfLines={1}>
                {selectedReport ? selectedReport.idea : 'Select startup idea...'}
              </Text>
            </View>
            <Ionicons name="chevron-down" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.loadingText}>Drafting high-conversion pitches...</Text>
            </View>
          ) : pitches ? (
            <View style={{ flex: 1 }}>
              {/* Tab Bar */}
              <View style={styles.tabBar}>
                <TouchableOpacity 
                  style={[styles.tab, activeTab === 'oneliner' && styles.activeTab]}
                  onPress={() => setActiveTab('oneliner')}
                >
                  <Text style={[styles.tabText, activeTab === 'oneliner' && styles.activeTabText]}>One-Liner</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.tab, activeTab === 'elevator' && styles.activeTab]}
                  onPress={() => setActiveTab('elevator')}
                >
                  <Text style={[styles.tabText, activeTab === 'elevator' && styles.activeTabText]}>Elevator Pitch</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.tab, activeTab === 'email' && styles.activeTab]}
                  onPress={() => setActiveTab('email')}
                >
                  <Text style={[styles.tabText, activeTab === 'email' && styles.activeTabText]}>Cold Email</Text>
                </TouchableOpacity>
              </View>

              <ScrollView 
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
              >
                {/* Tab 1: One-Liner */}
                {activeTab === 'oneliner' && (
                  <View style={styles.tabContent}>
                    <View style={[styles.quoteCard, SHADOWS.soft]}>
                      <Ionicons name="quote" size={32} color={COLORS.primaryLight} style={styles.quoteIcon} />
                      <Text style={styles.oneLinerText}>{pitches.oneLiner}</Text>
                      <TouchableOpacity 
                        style={[styles.copyBtn, copiedOneLiner && styles.copyBtnSuccess]}
                        onPress={() => copyToClipboard(pitches.oneLiner, 'oneliner')}
                      >
                        <Ionicons 
                          name={copiedOneLiner ? "checkmark-circle-outline" : "copy-outline"} 
                          size={18} 
                          color={COLORS.white} 
                          style={{ marginRight: 6 }} 
                        />
                        <Text style={styles.copyBtnText}>{copiedOneLiner ? "Copied!" : "Copy One-Liner"}</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.tipText}>
                      💡 **Usage Tip**: Use this one-liner for your social media bios (LinkedIn, Twitter/X), product landing page hero text, or during quick networking introductions.
                    </Text>
                  </View>
                )}

                {/* Tab 2: Elevator Pitch */}
                {activeTab === 'elevator' && (
                  <View style={styles.tabContent}>
                    <View style={[styles.card, SHADOWS.soft]}>
                      <Text style={styles.pitchBody}>{pitches.elevatorPitch}</Text>
                      <TouchableOpacity 
                        style={[styles.copyBtn, copiedElevator && styles.copyBtnSuccess, { marginTop: SPACING.md }]}
                        onPress={() => copyToClipboard(pitches.elevatorPitch, 'elevator')}
                      >
                        <Ionicons 
                          name={copiedElevator ? "checkmark-circle-outline" : "copy-outline"} 
                          size={18} 
                          color={COLORS.white} 
                          style={{ marginRight: 6 }} 
                        />
                        <Text style={styles.copyBtnText}>{copiedElevator ? "Copied!" : "Copy Pitch"}</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.tipText}>
                      💡 **Usage Tip**: This 30-second speech is structured to capture interest instantly. Practice reading it aloud, maintaining a confident, steady pace.
                    </Text>
                  </View>
                )}

                {/* Tab 3: Cold Email */}
                {activeTab === 'email' && (
                  <View style={styles.tabContent}>
                    {/* Mail Composer UI mockup */}
                    <View style={[styles.emailComposer, SHADOWS.medium]}>
                      <View style={styles.emailHeaderRow}>
                        <Text style={styles.emailHeaderLabel}>To:</Text>
                        <Text style={styles.emailHeaderValue}>early-investors@venturefund.com</Text>
                      </View>
                      <View style={styles.emailHeaderRow}>
                        <Text style={styles.emailHeaderLabel}>Subject:</Text>
                        <Text style={styles.emailSubjectValue}>{pitches.coldEmail?.subject}</Text>
                      </View>
                      <ScrollView style={styles.emailBodyScroll}>
                        <Text style={styles.emailBodyText}>{pitches.coldEmail?.body}</Text>
                      </ScrollView>
                      
                      <TouchableOpacity 
                        style={[styles.copyBtn, copiedEmail && styles.copyBtnSuccess, { margin: SPACING.md }]}
                        onPress={() => copyToClipboard(`Subject: ${pitches.coldEmail?.subject}\n\n${pitches.coldEmail?.body}`, 'email')}
                      >
                        <Ionicons 
                          name={copiedEmail ? "checkmark-circle-outline" : "copy-outline"} 
                          size={18} 
                          color={COLORS.white} 
                          style={{ marginRight: 6 }} 
                        />
                        <Text style={styles.copyBtnText}>{copiedEmail ? "Copied Email Text!" : "Copy Full Email"}</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.tipText}>
                      💡 **Usage Tip**: Customize the bracketed placeholders `[Investor]` or `[Founder]` before sending. Keep it short and always end with a clear call to action (e.g. "Are you free for a 10 min call next Tuesday?").
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          ) : (
            <View style={styles.emptyView}>
              <Text style={styles.emptyViewText}>Select a startup idea from the bar above to write pitches.</Text>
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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  scrollContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  tabContent: {
    alignItems: 'stretch',
  },
  quoteCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    position: 'relative',
    marginBottom: SPACING.md,
  },
  quoteIcon: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    opacity: 0.15,
  },
  oneLinerText: {
    fontSize: 18,
    fontWeight: '750',
    color: COLORS.text,
    lineHeight: 28,
    textAlign: 'center',
    marginVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
  },
  copyBtn: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: BORDER_RADIUS.medium,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  copyBtnSuccess: {
    backgroundColor: COLORS.success,
  },
  copyBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginTop: SPACING.sm,
    backgroundColor: 'rgba(79, 70, 229, 0.04)',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 0.5,
    borderColor: 'rgba(79, 70, 229, 0.1)',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    marginBottom: SPACING.md,
  },
  pitchBody: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
  },
  emailComposer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.large,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    height: 380,
  },
  emailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  emailHeaderLabel: {
    width: 60,
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  emailHeaderValue: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  emailSubjectValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },
  emailBodyScroll: {
    flex: 1,
    padding: SPACING.md,
  },
  emailBodyText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 22,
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

export default PitchGeneratorScreen;
