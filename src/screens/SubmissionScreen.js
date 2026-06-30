// src/screens/SubmissionScreen.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  Modal, 
  TouchableOpacity, 
  FlatList, 
  KeyboardAvoidingView, 
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';

const INDUSTRIES = [
  'Education',
  'Healthcare',
  'Finance',
  'AI',
  'SaaS',
  'Ecommerce',
  'Social Media',
  'Productivity',
  'Transportation',
  'Other'
];

const BUSINESS_MODELS = [
  'Subscription',
  'Freemium',
  'Marketplace',
  'Advertising',
  'One-Time Purchase',
  'Enterprise'
];

const ContainerView = Platform.OS === 'web' ? View : KeyboardAvoidingView;

export const SubmissionScreen = ({ navigation }) => {
  const [idea, setIdea] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [country, setCountry] = useState('');
  const [businessModel, setBusinessModel] = useState('');
  
  // Validation Error States
  const [ideaError, setIdeaError] = useState('');

  // Dropdown Modal States
  const [industryModalVisible, setIndustryModalVisible] = useState(false);
  const [modelModalVisible, setModelModalVisible] = useState(false);

  const validateForm = () => {
    let isValid = true;
    if (!idea.trim()) {
      setIdeaError('Startup idea description is required.');
      isValid = false;
    } else if (idea.trim().length < 20) {
      setIdeaError('Please describe your idea in at least 20 characters.');
      isValid = false;
    } else {
      setIdeaError('');
    }
    return isValid;
  };

  const handleAnalyze = () => {
    if (!validateForm()) return;
    
    // Pass parameters to the processing screen
    navigation.navigate('Processing', {
      ideaData: {
        idea: idea.trim(),
        industry: industry || 'Other',
        targetMarket: targetMarket.trim() || 'General/Unspecified',
        country: country.trim() || 'Global',
        businessModel: businessModel || 'General/Unspecified'
      }
    });
  };

  const renderDropdownModal = (visible, setVisible, data, selectedValue, onSelect, title) => {
    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{title}</Text>
                  <TouchableOpacity onPress={() => setVisible(false)} style={styles.modalCloseBtn}>
                    <Ionicons name="close" size={24} color={COLORS.text} />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={data}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity 
                      style={[
                        styles.modalItem,
                        item === selectedValue && styles.modalItemSelected
                      ]}
                      onPress={() => {
                        onSelect(item);
                        setVisible(false);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text style={[
                        styles.modalItemText,
                        item === selectedValue && styles.modalItemTextSelected
                      ]}>{item}</Text>
                      {item === selectedValue && (
                        <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                      )}
                    </TouchableOpacity>
                  )}
                  contentContainerStyle={styles.modalList}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    );
  };

  return (
    <ContainerView 
      style={styles.container} 
      {...(Platform.OS !== 'web' ? {
        behavior: Platform.OS === 'ios' ? 'padding' : 'height',
        keyboardVerticalOffset: Platform.OS === 'ios' ? 0 : 20
      } : {})}
    >
      <AppHeader title="New Validation" showBackButton={true} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionHeading}>Let's Validate Your Idea</Text>
        <Text style={styles.sectionSubtitle}>
          Provide as many details as possible to generate a precise validation report.
        </Text>

        {/* Startup Idea Input */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Startup Idea *</Text>
          <TextInput
            style={[styles.input, styles.multilineInput, ideaError ? styles.inputError : null]}
            placeholder='e.g., "AI-powered platform that helps students prepare for technical interviews by conducting mock sessions and giving live coding analysis."'
            placeholderTextColor={COLORS.textMuted}
            value={idea}
            onChangeText={(text) => {
              setIdea(text);
              if (text.trim().length >= 20) setIdeaError('');
            }}
            multiline={true}
            numberOfLines={5}
            textAlignVertical="top"
          />
          {ideaError ? <Text style={styles.errorText}>{ideaError}</Text> : null}
          <Text style={styles.charCount}>
            {idea.length} characters (min 20)
          </Text>
        </View>

        {/* Industry Dropdown */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Industry *</Text>
          <TouchableOpacity 
            style={styles.dropdownTrigger}
            onPress={() => setIndustryModalVisible(true)}
            activeOpacity={0.8}
          >
            <Text style={[styles.dropdownValue, !industry && styles.dropdownPlaceholder]}>
              {industry || 'Select Industry'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Business Model Dropdown */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Business Model *</Text>
          <TouchableOpacity 
            style={styles.dropdownTrigger}
            onPress={() => setModelModalVisible(true)}
            activeOpacity={0.8}
          >
            <Text style={[styles.dropdownValue, !businessModel && styles.dropdownPlaceholder]}>
              {businessModel || 'Select Business Model'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Target Market Input (Optional) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Target Market (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Computer science graduates, junior developers"
            placeholderTextColor={COLORS.textMuted}
            value={targetMarket}
            onChangeText={setTargetMarket}
          />
        </View>

        {/* Country/Region Input (Optional) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Target Country/Region (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., United States, India, Global"
            placeholderTextColor={COLORS.textMuted}
            value={country}
            onChangeText={setCountry}
          />
        </View>

        {/* Submit Button */}
        <PrimaryButton 
          title="Analyze Idea" 
          onPress={handleAnalyze} 
          style={styles.submitButton}
          icon={<Ionicons name="sparkles-outline" size={18} color={COLORS.white} />}
        />
      </ScrollView>

      {/* Industry Dropdown Modal */}
      {renderDropdownModal(
        industryModalVisible, 
        setIndustryModalVisible, 
        INDUSTRIES, 
        industry, 
        setIndustry, 
        "Select Industry"
      )}

      {/* Business Model Dropdown Modal */}
      {renderDropdownModal(
        modelModalVisible, 
        setModelModalVisible, 
        BUSINESS_MODELS, 
        businessModel, 
        setBusinessModel, 
        "Select Business Model"
      )}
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
    fontSize: 15,
    color: COLORS.text,
  },
  multilineInput: {
    height: 120,
    paddingTop: SPACING.md,
    lineHeight: 22,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  charCount: {
    alignSelf: 'flex-end',
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  dropdownTrigger: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.md,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownValue: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },
  dropdownPlaceholder: {
    color: COLORS.textMuted,
    fontWeight: '400',
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: BORDER_RADIUS.extraLarge,
    borderTopRightRadius: BORDER_RADIUS.extraLarge,
    maxHeight: '65%',
    minHeight: '40%',
    paddingTop: SPACING.md,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.text,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  modalCloseBtn: {
    padding: SPACING.xs,
  },
  modalList: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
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
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },
  modalItemTextSelected: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});

export default SubmissionScreen;
