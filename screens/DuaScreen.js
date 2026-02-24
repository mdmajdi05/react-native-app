import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Header from '../components/Header';

/**
 * DUA SCREEN
 * Collection of Islamic Duas (Supplications)
 * 
 * Features:
 * - Beautiful duas collection
 * - Search functionality
 * - Categorized duas
 * - Audio recitation support (future)
 * 
 * TODO: Backend Integration
 * - Connect to comprehensive Dua database
 * - Audio for Duas
 * - User favorites
 * - Share functionality
 */
const DuaScreen = ({ navigation }) => {
  const [duas] = useState([
    {
      id: 1,
      title: 'Dua for Guidance',
      arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      english: 'Our Lord, give us good in this world and good in the hereafter, and save us from the punishment of the Fire',
      category: 'Daily',
    },
    {
      id: 2,
      title: 'Dua for Forgiveness',
      arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ',
      english: 'Glory be to you, O Allah, and with your praise. I ask for your forgiveness and turn to you in repentance',
      category: 'Repentance',
    },
    {
      id: 3,
      title: 'Dua for Mercy',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ رَحْمَتَكَ',
      english: 'O Allah, I ask for your mercy',
      category: 'Mercy',
    },
  ]);

  const renderDuaCard = ({ item }) => (
    <TouchableOpacity style={styles.duaCard} activeOpacity={0.7}>
      <Text style={styles.duaTitle}>{item.title}</Text>
      <Text style={styles.duaArabic}>{item.arabic}</Text>
      <Text style={styles.duaEnglish}>"{item.english}"</Text>
      <Text style={styles.duaCategory}>📌 {item.category}</Text>
      <View style={styles.duaActions}>
        <TouchableOpacity style={styles.duaActionButton}>
          <Text style={styles.duaActionText}>🔊 Listen</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.duaActionButton}>
          <Text style={styles.duaActionText}>❤️ Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.duaActionButton}>
          <Text style={styles.duaActionText}>📤 Share</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Dua" subtitle="Islamic Supplications" />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.duasContainer}>
          <FlatList
            data={duas}
            renderItem={renderDuaCard}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Info Section */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ About Dua</Text>
          <Text style={styles.infoText}>
            Dua is an act of worship through which we communicate with Allah.
            The Prophet Muhammad (PBUH) said: "Dua is the essence of worship."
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
  duasContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  duaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#8B5CF6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  duaTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  duaArabic: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
    textAlign: 'right',
    lineHeight: 24,
    marginBottom: 10,
  },
  duaEnglish: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    lineHeight: 18,
    marginBottom: 8,
  },
  duaCategory: {
    fontSize: 11,
    color: '#8B5CF6',
    fontWeight: '600',
    marginBottom: 10,
  },
  duaActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  duaActionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
  },
  duaActionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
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
    fontSize: 11,
    color: '#5B21B6',
    lineHeight: 16,
  },
  spacer: {
    height: 20,
  },
});

export default DuaScreen;
