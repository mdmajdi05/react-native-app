import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

export default function QuranScreen() {
  const [surahs, setSurahs] = useState<any[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSurahs();
  }, []);

  const fetchSurahs = async () => {
    try {
      setIsLoading(true);
      // Fetch from Quranic API
      const response = await fetch('https://api.alquran.cloud/v1/surah');
      const data = await response.json();
      
      if (data.data) {
        setSurahs(data.data);
        setFilteredSurahs(data.data);
      }
    } catch (err) {
      console.error('Error fetching Surahs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text === '') {
      setFilteredSurahs(surahs);
    } else {
      const filtered = surahs.filter(
        (surah: any) =>
          surah.name.toLowerCase().includes(text.toLowerCase()) ||
          surah.englishName.toLowerCase().includes(text.toLowerCase()) ||
          surah.number.toString().includes(text)
      );
      setFilteredSurahs(filtered);
    }
  };

  const renderSurahCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.surahCard}
      activeOpacity={0.7}
      onPress={() => router.push(`/quran-detail?surah=${item.number}`)}>
      <View style={styles.surahNumberCircle}>
        <Text style={styles.surahNumber}>{item.number}</Text>
      </View>

      <View style={styles.surahInfo}>
        <Text style={styles.surahNameArabic}>{item.name}</Text>
        <Text style={styles.surahNameEnglish}>{item.englishName}</Text>
        <Text style={styles.surahMeaningTranslation}>
          {item.englishNameTranslation}
        </Text>
      </View>

      <View style={styles.surahMetadata}>
        <Text style={styles.ayahCount}>📖 {item.numberOfAyahs}</Text>
        <Text style={styles.revelationType}>
          {item.revelationType === 'Meccan' ? '🕌' : '🌙'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Loading Surahs...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>قرآن الكريم</Text>
        <Text style={styles.headerSubtitle}>Holy Quran - 114 Surahs</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Surah..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {/* Surahs List */}
      <FlatList
        data={filteredSurahs}
        renderItem={renderSurahCard}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerContainer: {
    backgroundColor: '#10B981',
    paddingHorizontal: 15,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#D1FAE5',
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#6B7280',
  },
  surahCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 3,
    marginVertical: 6,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 5,
    borderLeftColor: '#10B981',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  surahNumberCircle: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#EBF5FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#10B981',
  },
  surahNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10B981',
  },
  surahInfo: {
    flex: 1,
  },
  surahNameArabic: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  surahNameEnglish: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 2,
  },
  surahMeaningTranslation: {
    fontSize: 11,
    color: '#6B7280',
  },
  surahMetadata: {
    alignItems: 'center',
  },
  ayahCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  revelationType: {
    fontSize: 14,
  },
});
