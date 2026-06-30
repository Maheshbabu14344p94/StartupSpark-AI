// src/screens/ProcessingScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated, 
  StatusBar, 
  ActivityIndicator,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';
import { analyzeStartupIdea } from '../services/geminiService';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

const LOADING_STEPS = [
  'Analyzing market demand...',
  'Evaluating competition...',
  'Calculating scalability...',
  'Assessing revenue potential...',
  'Generating investor report...'
];

export const ProcessingScreen = ({ route, navigation }) => {
  const { ideaData } = route.params;

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Animation refs
  const textFadeAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Cycle text messages
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      // Fade out
      Animated.timing(textFadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true
      }).start(() => {
        // Change text index
        setCurrentStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
        
        // Fade in
        Animated.timing(textFadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true
        }).start();
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [loading, textFadeAnim]);

  // Pulse animation for the central sparkles icon
  useEffect(() => {
    if (!loading) return;

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1200,
          useNativeDriver: true
        }),
        Animated.timing(pulseAnim, {
          toValue: 1.0,
          duration: 1200,
          useNativeDriver: true
        })
      ])
    );
    
    pulse.start();
    
    return () => pulse.stop();
  }, [loading, pulseAnim]);

  // Perform Gemini AI Analysis
  const performAnalysis = async () => {
    setLoading(true);
    setError('');
    try {
      const report = await analyzeStartupIdea(ideaData);
      setLoading(false);
      // Navigate to report screen
      navigation.replace('Report', { report, ideaData });
    } catch (err) {
      setLoading(false);
      setError(err.message || 'An unexpected error occurred during analysis.');
    }
  };

  useEffect(() => {
    performAnalysis();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {loading ? (
        <View style={styles.loadingContent}>
          {/* Animated Sparkles Container */}
          <Animated.View style={[styles.iconBg, { transform: [{ scale: pulseAnim }] }]}>
            <Ionicons name="sparkles" size={48} color={COLORS.primary} />
          </Animated.View>
          
          <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />
          
          {/* Cycling text message */}
          <Animated.View style={{ opacity: textFadeAnim }}>
            <Text style={styles.loadingText}>
              {LOADING_STEPS[currentStepIndex]}
            </Text>
          </Animated.View>
          
          <Text style={styles.subText}>
            Our AI strategist is validating your business idea...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.errorContent}>
          <View style={[styles.iconBgError]}>
            <Ionicons name="alert-circle-outline" size={48} color={COLORS.danger} />
          </View>
          
          <Text style={styles.errorTitle}>Analysis Failed</Text>
          <Text style={styles.errorText}>{error}</Text>
          
          <PrimaryButton 
            title="Retry Analysis" 
            onPress={performAnalysis} 
            style={styles.btn}
            icon={<Ionicons name="refresh-outline" size={18} color={COLORS.white} />}
          />
          
          <SecondaryButton 
            title="Edit Idea details" 
            onPress={() => navigation.goBack()} 
            style={[styles.btn, styles.secondaryBtn]}
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    ...Platform.select({
      web: {
        height: '100vh',
        maxHeight: '100vh',
      },
    }),
  },
  loadingContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBg: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  loader: {
    marginBottom: SPACING.lg,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    height: 24,
    marginBottom: SPACING.sm,
  },
  subText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.md,
  },
  
  // Error States
  errorContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  iconBgError: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: '#FEE2E2', // Red 100
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '850',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  errorText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.sm,
  },
  btn: {
    width: '100%',
    marginBottom: SPACING.sm,
  },
  secondaryBtn: {
    marginTop: SPACING.xs,
  }
});

export default ProcessingScreen;
