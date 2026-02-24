import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import all screens
import HomeScreen from '../screens/HomeScreen';
import QuranScreen from '../screens/QuranScreen';
import QuranDetailScreen from '../screens/QuranDetailScreen';
import HadithScreen from '../screens/HadithScreen';
import IslamicCalendarScreen from '../screens/IslamicCalendarScreen';
import TilawatScreen from '../screens/TilawatScreen';
import ShortsScreen from '../screens/ShortsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DuaScreen from '../screens/DuaScreen';
import TasbeehScreen from '../screens/TasbeehScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Tab Icons Component
 * Custom tab icon with label and styling
 */
const TabIcon = ({ name, focused }) => (
  <View style={styles.tabIconContainer}>
    {focused && <View style={styles.indicator} />}
    <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.6 }]}>
      {name}
    </Text>
  </View>
);

/**
 * Home Stack Navigator
 * Handles Home screen and sub-screens
 */
const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Hadith" component={HadithScreen} />
      <Stack.Screen name="Calendar" component={IslamicCalendarScreen} />
      <Stack.Screen name="Tilawat" component={TilawatScreen} />
      <Stack.Screen name="Dua" component={DuaScreen} />
      <Stack.Screen name="Tasbeeh" component={TasbeehScreen} />
    </Stack.Navigator>
  );
};

/**
 * Quran Stack Navigator
 * Handles Quran screen and detail screen
 */
const QuranStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="QuranMain" component={QuranScreen} />
      <Stack.Screen 
        name="QuranDetail" 
        component={QuranDetailScreen}
        options={{
          cardStyle: { backgroundColor: '#FFFFFF' },
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Shorts Stack Navigator
 */
const ShortsStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="ShortsMain" component={ShortsScreen} />
    </Stack.Navigator>
  );
};

/**
 * Notifications Stack Navigator
 */
const NotificationsStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="NotificationsMain" component={NotificationsScreen} />
    </Stack.Navigator>
  );
};

/**
 * Profile Stack Navigator
 */
const ProfileStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    </Stack.Navigator>
  );
};

/**
 * Bottom Tab Navigator
 * Main navigation structure with 5 tabs
 */
const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        animationEnabled: true,
        // Optional: Add position: 'absolute' if you want floating tab bar
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="🏠" focused={focused} />,
        }}
      />
      
      <Tab.Screen
        name="Quran"
        component={QuranStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="📖" focused={focused} />,
        }}
      />
      
      <Tab.Screen
        name="Shorts"
        component={ShortsStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="🎬" focused={focused} />,
        }}
      />
      
      <Tab.Screen
        name="Notifications"
        component={NotificationsStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="🔔" focused={focused} />,
        }}
      />
      
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon name="👤" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

/**
 * Root Stack Navigator
 * Manages the root level navigation
 */
export const RootStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="MainApp" component={BottomTabNavigator} />
      {/* TODO: Add Auth Stack here when authentication is implemented */}
      {/* TODO: Modal screens can be added here */}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
  },
  tabIcon: {
    fontSize: 24,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 25,
    height: 3,
    backgroundColor: '#10B981',
    borderRadius: 1.5,
  },
});

export default BottomTabNavigator;
