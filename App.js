import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootStackNavigator } from './navigation/RootNavigator';

/**
 * ISLAMIC SERVICES APP - MAIN ENTRY POINT
 * 
 * A comprehensive React Native (Expo) application featuring Islamic services:
 * - Quran with audio recitations
 * - Authentic Hadith collections
 * - Islamic Calendar (Hijri)
 * - Tilawat (Audio & Video)
 * - Islamic Shorts
 * - Notifications
 * - Profile & Settings
 * - Dua Collection
 * - Tasbeeh Counter
 * 
 * Technology Stack:
 * ✓ React Native (Expo)
 * ✓ React Navigation (Bottom Tab + Stack)
 * ✓ Axios (API calls)
 * ✓ Expo AV (Audio playback)
 * ✓ React Native WebView (YouTube embeds)
 * ✓ Moment-Hijri (Islamic calendar)
 * 
 * Architecture:
 * - /screens - All app screens
 * - /components - Reusable UI components
 * - /services - API calls and business logic
 * - /data - Static JSON data
 * - /navigation - Navigation structure
 * 
 * Features:
 * ✓ Dynamic service loading from JSON
 * ✓ Scalable structure for new services
 * ✓ Free API integration (Quran Cloud)
 * ✓ Beautiful modern UI with proper styling
 * ✓ Loading states and error handling
 * ✓ Documented code with TODO comments for future integrations
 * 
 * Future Integrations Ready:
 * • Firebase Authentication
 * • Firebase Cloud Messaging (FCM)
 * • Backend API integration
 * • Premium features
 * • User analytics
 */

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStackNavigator />
        <StatusBar barStyle="dark-content" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
