import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import Header from '../components/Header';

/**
 * PROFILE SCREEN
 * User profile with basic information and settings
 * 
 * Features:
 * - User profile display
 * - Settings options
 * - About app section
 * - Ready for authentication integration
 * 
 * TODO: Authentication Integration
 * - Firebase Authentication setup
 * - Google/Facebook login
 * - User profile sync
 * - Cloud preferences storage
 * - User statistics tracking
 */
const ProfileScreen = ({ navigation }) => {
  const [userStats] = useState({
    quranReadings: 156,
    hadithsRead: 89,
    prayersTracked: 420,
    daysStreak: 15,
  });

  const handleLogout = () => {
    Alert.alert(
      'Coming Soon',
      'Authentication feature will be added in the premium version',
      [{ text: 'OK' }]
    );
  };

  const handleSettings = (settingName) => {
    Alert.alert(
      'Settings',
      `${settingName} settings will be available soon`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Profile" subtitle="Your Islamic Companion Account" />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>👤</Text>
          </View>

          <View style={styles.userInfo}>
            {/* TODO: Replace with actual user data after authentication */}
            <Text style={styles.userName}>Islamic Services User</Text>
            <Text style={styles.userEmail}>user@islamicapp.com</Text>
            <Text style={styles.userStatus}>🟢 Active Member</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => handleSettings('Edit Profile')}
          >
            <Text style={styles.editButtonText}>✎</Text>
          </TouchableOpacity>
        </View>

        {/* Statistics Section */}
        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>📊 My Statistics</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📖</Text>
              <Text style={styles.statValue}>{userStats.quranReadings}</Text>
              <Text style={styles.statLabel}>Quran Readings</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📚</Text>
              <Text style={styles.statValue}>{userStats.hadithsRead}</Text>
              <Text style={styles.statLabel}>Hadith Read</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>🕌</Text>
              <Text style={styles.statValue}>{userStats.prayersTracked}</Text>
              <Text style={styles.statLabel}>Prayers Tracked</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>🔥</Text>
              <Text style={styles.statValue}>{userStats.daysStreak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.settingsTitle}>⚙️ Settings</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => handleSettings('Language')}
          >
            <Text style={styles.settingIcon}>🌐</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingName}>Language</Text>
              <Text style={styles.settingValue}>English</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => handleSettings('Notifications')}
          >
            <Text style={styles.settingIcon}>🔔</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingName}>Notifications</Text>
              <Text style={styles.settingValue}>Enabled</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => handleSettings('Appearance')}
          >
            <Text style={styles.settingIcon}>🎨</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingName}>Appearance</Text>
              <Text style={styles.settingValue}>Light Mode</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => handleSettings('Prayer Reminders')}
          >
            <Text style={styles.settingIcon}>🕐</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingName}>Prayer Reminders</Text>
              <Text style={styles.settingValue}>All Prayers</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>ℹ️ About</Text>

          <TouchableOpacity
            style={styles.aboutItem}
            onPress={() => handleSettings('About App')}
          >
            <Text style={styles.aboutLabel}>About Application</Text>
            <Text style={styles.aboutValue}>v1.0.0</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.aboutItem}
            onPress={() => handleSettings('Terms')}
          >
            <Text style={styles.aboutLabel}>Terms & Conditions</Text>
            <Text style={styles.aboutArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.aboutItem}
            onPress={() => handleSettings('Privacy')}
          >
            <Text style={styles.aboutLabel}>Privacy Policy</Text>
            <Text style={styles.aboutArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.aboutItem}
            onPress={() => handleSettings('Help')}
          >
            <Text style={styles.aboutLabel}>Help & Support</Text>
            <Text style={styles.aboutArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Authentication Card */}
        <View style={styles.authCard}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogout}
          >
            <Text style={styles.loginButtonText}>🔐 Login/Register</Text>
          </TouchableOpacity>
          <Text style={styles.authNote}>
            Secure login coming soon. Enable cloud sync and personalized features.
          </Text>
        </View>

        {/* Development Info */}
        <View style={styles.devCard}>
          <Text style={styles.devTitle}>🔧 Developer Notes</Text>
          <Text style={styles.devText}>
            TODO: Integrate Firebase Authentication:{'\n'}
            • Google Sign-In{'\n'}
            • Email/Password Auth{'\n'}
            • User Profile Sync{'\n'}
            • Cloud Data Storage
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  userCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatar: {
    fontSize: 32,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  userStatus: {
    fontSize: 11,
    color: '#059669',
    fontWeight: '600',
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 18,
    color: '#6B7280',
  },
  statsSection: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  statsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
  },
  settingsSection: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  settingsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  settingItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: '#10B981',
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  settingValue: {
    fontSize: 11,
    color: '#6B7280',
  },
  settingArrow: {
    fontSize: 18,
    color: '#D1D5DB',
  },
  aboutSection: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  aboutItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  aboutLabel: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '500',
  },
  aboutValue: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  aboutArrow: {
    fontSize: 16,
    color: '#D1D5DB',
  },
  authCard: {
    backgroundColor: '#DBEAFE',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  authNote: {
    fontSize: 10,
    color: '#1E40AF',
    textAlign: 'center',
    lineHeight: 14,
  },
  devCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  devTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 6,
  },
  devText: {
    fontSize: 10,
    color: '#78350F',
    lineHeight: 16,
  },
  spacer: {
    height: 20,
  },
});

export default ProfileScreen;
