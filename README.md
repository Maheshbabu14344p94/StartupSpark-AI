# 🚀 StartupSpark AI

> **"Validate Startup Ideas Before You Build Them"**

StartupSpark AI is a premium, production-quality AI-powered startup idea validation platform built using React Native and Expo. It helps founders, entrepreneurs, and innovators evaluate their business ideas against key venture capital metrics before investing time and capital.

---

## Features

- **Dashboard Statistics**: Tracks ideas analyzed, average validation scores, highest scores, and investor-ready status.
- **Dynamic Submission Form**: Supports detailed descriptions, target markets, regions, and dropdown selections for Industry and Business Model.
- **AI Processing Screen**: Cycles through professional business validation steps with smooth, pulsing animations.
- **Gemini AI Evaluator**: Leverages the Google Gemini API to analyze:
  - Market Demand (0-100)
  - Competition Level (0-100)
  - Revenue Potential (0-100)
  - Scalability (0-100)
  - Risk Level (0-100)
  - Innovation Score (0-100)
- **Comprehensive Reports**: Provides overall scores, success probability circles, strengths, weaknesses, opportunities, recommended monetization models, and strategic advice.
- **AsyncStorage Persistence**: Save, load, search, and delete reports in a dedicated history tab.
- **Premium Styling**: Inspired by Linear, Apple, Notion, and Stripe, utilizing modern shadows, large border radii, and soft slate color palettes.

---

## Project Structure

```text
src/
  navigation/
    AppNavigator.js       # App stack navigator
  screens/
    SplashScreen.js       # Logo fade-in & auto navigation (2.5s)
    HomeScreen.js         # Dashboard statistics & recent reports
    SubmissionScreen.js   # Multiline form inputs & bottom-sheet modals
    ProcessingScreen.js   # Cycles status statements while fetching Gemini
    ReportScreen.js       # Dynamic VC report with validation scores
    HistoryScreen.js      # List, search, delete saved analyses
    DetailsScreen.js      # View past report detail sheets
  components/
    AppHeader.js          # Navigation bar with back & share buttons
    PrimaryButton.js      # Main action button with press-scaling
    SecondaryButton.js    # Outline action button with press-scaling
    ScoreCard.js          # Individual core metric score visualizer
    StatisticCard.js      # Dashboard stats panel
    InsightCard.js        # Bullet cards (Strengths, Risks, Opportunities)
    LoadingCard.js        # Skeleton placeholder with pulse animations
    EmptyState.js         # Informative placeholder when lists are empty
    SearchBar.js          # Search bar with input clearing
    ReportCard.js         # Individual list items for recent reports
  services/
    geminiService.js      # Gemini API requester with JSON schema enforcement
  storage/
    reportStorage.js      # AsyncStorage wrapper for CRUD actions
  constants/
    theme.js              # Central design tokens (Colors, Border Radius, Spacing)
```

---

## Installation & Setup

### 1. Prerequisites
Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) app installed on your physical iOS/Android device to test without local emulators.

### 2. Install Dependencies
Clone or navigate to the project directory and run:
```bash
npm install
```

### 3. Environment Variable Setup
1. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
2. Open the `.env` file and insert your Google Gemini API Key:
   ```env
   EXPO_PUBLIC_GEMINI_API_KEY=your_actual_gemini_api_key
   ```
   *Note: In Expo, environment variables prefixed with `EXPO_PUBLIC_` are automatically packaged and accessible inside the JS code.*

---

## Running the Application

Start the Expo development server:
```bash
npx expo start
```

This starts the Metro Bundler. From here, you can:
- **Scan the QR Code** displayed in the terminal using the camera app (iOS) or the Expo Go app (Android) to run it on your physical device.
- Press **`a`** to open the app on an Android Emulator.
- Press **`i`** to open the app on an iOS Simulator.
- Press **`w`** to open the web version in your browser.

---

## Building for Production

To compile static bundles for hosting or deployment:
```bash
npx expo export
```
This bundles your application into the `dist/` directory, optimized and ready for deployment.
