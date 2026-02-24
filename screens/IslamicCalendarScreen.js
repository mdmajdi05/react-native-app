import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
} from 'react-native';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import {
  getCurrentHijriDate,
  getHijriMonthCalendar,
  getImportantIslamicDates,
} from '../services/hijriCalendarApi';

/**
 * ISLAMIC CALENDAR SCREEN
 * Shows current Hijri date and Islamic calendar
 * 
 * Features:
 * - Current Hijri date display using moment-hijri
 * - Full month calendar view
 * - Important Islamic dates and events
 * - Prayer times placeholder
 * 
 * TODO: Premium Integration
 * - Connect to Aladhan API for prayer times
 * - Geolocation for accurate prayer times
 * - Add reminders for important dates
 * - Islamic holidays highlighting
 */
const IslamicCalendarScreen = ({ navigation }) => {
  const [hijriDate, setHijriDate] = useState(null);
  const [calendar, setCalendar] = useState([]);
  const [importantDates, setImportantDates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCalendarData();
  }, []);

  const loadCalendarData = () => {
    try {
      setIsLoading(true);

      // Get current Hijri date
      const currentDate = getCurrentHijriDate();
      setHijriDate(currentDate);

      // Get month calendar
      const monthCalendar = getHijriMonthCalendar(
        currentDate.month,
        currentDate.year
      );
      setCalendar(monthCalendar);

      // Get important dates for current month
      const important = getImportantIslamicDates(currentDate.month);
      setImportantDates(important);

      setIsLoading(false);
    } catch (error) {
      console.error('Error loading calendar:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Loading Islamic Calendar..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Islamic Calendar" subtitle="Hijri & Gregorian Dates" />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Current Date Card */}
        {hijriDate && (
          <View style={styles.currentDateCard}>
            <Text style={styles.todayLabel}>📅 Today</Text>
            
            <View style={styles.dateRow}>
              <View style={styles.dateBox}>
                <Text style={styles.dateValue}>{hijriDate.date}</Text>
                <Text style={styles.dateLabel}>Hijri Date</Text>
              </View>
              
              <View style={styles.dateBox}>
                <Text style={styles.gregorianValue}>
                  {hijriDate.formattedDate.split(' ')[0]}
                </Text>
                <Text style={styles.dateLabel}>Day of Month</Text>
              </View>
            </View>

            <View style={styles.dateInfo}>
              <Text style={styles.dateInfoText}>
                🌙 {hijriDate.formattedDate}
              </Text>
              <Text style={styles.dateInfoText}>
                📍 {hijriDate.gregorianDate}
              </Text>
              <Text style={styles.dateInfoText}>
                📆 {hijriDate.dayOfWeek}
              </Text>
            </View>
          </View>
        )}

        {/* Important Islamic Dates */}
        {importantDates.length > 0 && (
          <View style={styles.importantDatesSection}>
            <Text style={styles.sectionTitle}>📌 Important Islamic Dates</Text>
            {importantDates.map((date, index) => (
              <View key={index} style={styles.importantDateCard}>
                <View style={styles.importantDateDot} />
                <View style={styles.importantDateContent}>
                  <Text style={styles.importantDateDay}>
                    {date.name}
                  </Text>
                  <Text style={styles.importantDateEvent}>{date.event}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Prayer Times Placeholder */}
        <View style={styles.prayerTimesSection}>
          <Text style={styles.sectionTitle}>🕌 Prayer Times</Text>
          <View style={styles.prayerTimesPlaceholder}>
            <Text style={styles.placeholderText}>
              Enable location to see prayer times
            </Text>
            <Text style={styles.placeholderSubtext}>
              Integration with Aladhan API coming soon
            </Text>
          </View>
        </View>

        {/* Calendar Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ About Hijri Calendar</Text>
          <Text style={styles.infoText}>
            The Islamic calendar (Hijri calendar) is a purely lunar calendar.
            It contains 12 months that are based on the moon's phases, and
            because 12 lunar months is 12 x 29.53 = 354.36 days, the Islamic
            calendar is consistently shorter than a solar year, and therefore
            not synchronized with the seasons.
          </Text>
        </View>

        {/* Integration Info */}
        <View style={styles.integrationCard}>
          <Text style={styles.integrationTitle}>🔗 Current Status</Text>
          <Text style={styles.integrationText}>
            ✓ Hijri date calculation{'\n'}
            ✓ Current month calendar{'\n'}
            ✓ Important Islamic dates{'\n'}
            ◯ Prayer times (requires Aladhan API)
          </Text>
          <Text style={styles.integrationNote}>
            TODO: Add Aladhan API integration for accurate prayer times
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
    paddingBottom: 20,
  },
  currentDateCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#EF4444',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  todayLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EF4444',
    marginBottom: 12,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  dateBox: {
    alignItems: 'center',
    flex: 1,
  },
  dateValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  gregorianValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
  },
  dateLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  dateInfo: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  dateInfoText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
    marginBottom: 4,
  },
  importantDatesSection: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  importantDateCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    alignItems: 'center',
  },
  importantDateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F59E0B',
    marginRight: 12,
  },
  importantDateContent: {
    flex: 1,
  },
  importantDateDay: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  importantDateEvent: {
    fontSize: 11,
    color: '#6B7280',
  },
  prayerTimesSection: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  prayerTimesPlaceholder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F3F4F6',
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 6,
  },
  placeholderSubtext: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  infoCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#0EA5E9',
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0369A1',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 11,
    color: '#0369A1',
    lineHeight: 16,
  },
  integrationCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  integrationTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 6,
  },
  integrationText: {
    fontSize: 10,
    color: '#78350F',
    lineHeight: 16,
    marginBottom: 6,
  },
  integrationNote: {
    fontSize: 10,
    color: '#78350F',
    fontStyle: 'italic',
  },
  spacer: {
    height: 20,
  },
});

export default IslamicCalendarScreen;
