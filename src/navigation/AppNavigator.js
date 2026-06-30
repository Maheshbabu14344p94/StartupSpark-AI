// src/navigation/AppNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import SubmissionScreen from '../screens/SubmissionScreen';
import ProcessingScreen from '../screens/ProcessingScreen';
import ReportScreen from '../screens/ReportScreen';
import HistoryScreen from '../screens/HistoryScreen';
import DetailsScreen from '../screens/DetailsScreen';
import MarketCalculatorScreen from '../screens/MarketCalculatorScreen';
import PitchGeneratorScreen from '../screens/PitchGeneratorScreen';
import PlaybookScreen from '../screens/PlaybookScreen';
import ComparisonScreen from '../screens/ComparisonScreen';

import { COLORS } from '../constants/theme';

const Stack = createStackNavigator();

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ gestureEnabled: false }} // Disable swipe back to splash
      />
      <Stack.Screen name="Submission" component={SubmissionScreen} />
      <Stack.Screen 
        name="Processing" 
        component={ProcessingScreen} 
        options={{ gestureEnabled: false }} // Disable swipe back during AI call
      />
      <Stack.Screen name="Report" component={ReportScreen} />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="MarketCalculator" component={MarketCalculatorScreen} />
      <Stack.Screen name="PitchGenerator" component={PitchGeneratorScreen} />
      <Stack.Screen name="Playbook" component={PlaybookScreen} />
      <Stack.Screen name="Comparison" component={ComparisonScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
