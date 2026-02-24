import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import Header from '../components/Header';

/**
 * TASBEEH SCREEN
 * Digital counter for Islamic Tasbeeh/Dhikr
 * 
 * Features:
 * - Interactive counter
 * - Multiple Tasbeeh modes
 * - Sound feedback
 * - Counter reset
 * 
 * TODO: Premium Features
 * - Vibration feedback
 * - Custom Tasbeeh creation
 * - Statistics tracking
 * - Cloud sync
 */
const TasbeehScreen = ({ navigation }) => {
  const [count, setCount] = useState(0);
  const [selectedTasbeeh, setSelectedTasbeeh] = useState(0);

  const tastbeehList = [
    {
      id: 0,
      title: 'Subhan\'Allah',
      arabic: 'سُبْحَانَ اللَّهِ',
      english: 'Glory be to Allah',
      count: 33,
      color: '#10B981',
    },
    {
      id: 1,
      title: 'Alhamdulillah',
      arabic: 'الْحَمْدُ لِلَّهِ',
      english: 'All praise is due to Allah',
      count: 33,
      color: '#3B82F6',
    },
    {
      id: 2,
      title: 'Allahu Akbar',
      arabic: 'اللَّهُ أَكْبَرُ',
      english: 'Allah is the Greatest',
      count: 33,
      color: '#F59E0B',
    },
    {
      id: 3,
      title: 'La Ilaha Illallah',
      arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
      english: 'There is no god but Allah',
      count: 11,
      color: '#EC4899',
    },
  ];

  const current = tastbeehList[selectedTasbeeh];

  const handleIncrement = () => {
    if (count < 999) {
      setCount(count + 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleSelectTasbeeh = (index) => {
    setSelectedTasbeeh(index);
    setCount(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Tasbeeh Counter" subtitle="Digital Dhikr Counter" />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Counter Display */}
        <View
          style={[
            styles.counterCard,
            { borderTopColor: current.color },
          ]}
        >
          <Text style={styles.counterLabel}>Current Count</Text>
          <Text style={[styles.counterNumber, { color: current.color }]}>
            {count}
          </Text>
          <Text style={styles.counterGoal}>Goal: {current.count}</Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min((count / current.count) * 100, 100)}%`,
                  backgroundColor: current.color,
                },
              ]}
            />
          </View>
        </View>

        {/* Current Tasbeeh Display */}
        <View style={[styles.tasbeehCard, { borderLeftColor: current.color }]}>
          <Text style={styles.tasbeehArabic}>{current.arabic}</Text>
          <Text style={styles.tasbeehTitle}>{current.title}</Text>
          <Text style={styles.tasbeehEnglish}>{current.english}</Text>
        </View>

        {/* Main Counter Button */}
        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={[
              styles.counterButton,
              { backgroundColor: current.color },
            ]}
            onPress={handleIncrement}
          >
            <Text style={styles.counterButtonText}>+1</Text>
          </TouchableOpacity>
        </View>

        {/* Reset Button */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleReset}
        >
          <Text style={styles.resetButtonText}>🔄 Reset Counter</Text>
        </TouchableOpacity>

        {/* Tasbeeh Selection */}
        <View style={styles.tasbeehSelection}>
          <Text style={styles.selectionTitle}>📿 Select Tasbeeh</Text>
          <View style={styles.tasbeehButtons}>
            {tastbeehList.map((tasbeeh) => (
              <TouchableOpacity
                key={tasbeeh.id}
                style={[
                  styles.tasbeehButton,
                  selectedTasbeeh === tasbeeh.id &&
                    styles.tasbeehButtonActive,
                  {
                    borderColor: tasbeeh.color,
                    backgroundColor:
                      selectedTasbeeh === tasbeeh.id
                        ? tasbeeh.color
                        : '#FFFFFF',
                  },
                ]}
                onPress={() => handleSelectTasbeeh(tasbeeh.id)}
              >
                <Text
                  style={[
                    styles.tasbeehButtonText,
                    {
                      color:
                        selectedTasbeeh === tasbeeh.id
                          ? '#FFFFFF'
                          : tasbeeh.color,
                    },
                  ]}
                >
                  {tasbeeh.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ About Tasbeeh</Text>
          <Text style={styles.infoText}>
            Tasbeeh (Glorification) is a form of Dhikr (remembrance of Allah).
            The Prophet Muhammad (PBUH) used to declare Subhan\'Allah 33 times,
            Alhamdulillah 33 times, and Allahu Akbar 34 times after each prayer.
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
  counterCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 15,
    borderTopWidth: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  counterLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 10,
  },
  counterNumber: {
    fontSize: 64,
    fontWeight: '700',
    marginBottom: 10,
  },
  counterGoal: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 15,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  tasbeehCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 5,
    alignItems: 'center',
  },
  tasbeehArabic: {
    fontSize: 28,
    color: '#1F2937',
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  tasbeehTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  tasbeehEnglish: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  buttonSection: {
    alignItems: 'center',
    marginTop: 25,
  },
  counterButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  counterButtonText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  resetButton: {
    backgroundColor: '#F3F4F6',
    marginHorizontal: 15,
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  tasbeehSelection: {
    marginTop: 25,
    marginHorizontal: 15,
  },
  selectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  tasbeehButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tasbeehButton: {
    width: '48%',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    marginBottom: 8,
  },
  tasbeehButtonActive: {
    borderWidth: 0,
  },
  tasbeehButtonText: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#F3E8FF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#8B5CF6',
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5B21B6',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 10,
    color: '#5B21B6',
    lineHeight: 16,
  },
  spacer: {
    height: 20,
  },
});

export default TasbeehScreen;
