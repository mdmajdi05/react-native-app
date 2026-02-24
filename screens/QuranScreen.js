import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import ErrorScreen from '../components/ErrorScreen';
import { getAllSurahs } from '../services/quranApi';

/**
 * QURAN SCREEN
 * Displays list of all Surahs (Chapters) from the Quran
 * 
 * Features:
 * - Fetches Surah list from free API: https://api.alquran.cloud/v1/surah
 * - Search functionality
 * - Click to view Ayahs with audio support
 * - Modern card-based UI with loading states
 * 
 * TODO: Premium API integration
 * - Quran.com API for better audio quality
 * - Multiple reciter options
 * - User preferences storage
 */
const QuranScreen = ({ navigation }) => {
  const [surahs, setSurahs] = useState([]);
  const [filteredSurahs, setFilteredSurahs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSurahs();
  }, []);

  const fetchSurahs = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getAllSurahs();
      setSurahs(data);
      setFilteredSurahs(data);
    } catch (err) {
      console.error('Error fetching Surahs:', err);
      setError('Failed to fetch Surahs. Please check your internet connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text === '') {
      setFilteredSurahs(surahs);
    } else {
      const filtered = surahs.filter(
        (surah) =>
          surah.name.toLowerCase().includes(text.toLowerCase()) ||
          surah.englishName.toLowerCase().includes(text.toLowerCase()) ||
          surah.number.toString().includes(text)
      );
      setFilteredSurahs(filtered);
    }
  };

  const handleSurahPress = (surah) => {
    navigation.navigate('QuranDetail', { surah });
  };

  const renderSurahCard = ({ item }) => (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => handleSurahPress(item)}
      activeOpacity={0.7}
    >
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
        <Text style={styles.ayahCount}>📖 {item.numberOfAyahs} Ayahs</Text>
        {item.revelationType === 'Meccan' ? (
          <Text style={styles.revelationType}>🕌 Meccan</Text>
        ) : (
          <Text style={styles.revelationType}>🌙 Madinan</Text>
        )}
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  if (isLoading) {
    return <LoadingScreen message="Fetching Surahs from Quran API..." />;
  }

  if (error) {
    return <ErrorScreen message={error} onRetry={fetchSurahs} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header
          title="The Holy Quran"
          subtitle="114 Chapters • 6231 Verses"
        />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Surah by name or number..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery !== '' && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => handleSearch('')}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Results Info */}
      <View style={styles.resultInfo}>
        <Text style={styles.resultText}>
          {filteredSurahs.length} Surahs found
        </Text>
      </View>

      {/* Surahs List */}
      <FlatList
        data={filteredSurahs}
        renderItem={renderSurahCard}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* API Info */}
      <View style={styles.apiInfo}>
        <Text style={styles.apiInfoText}>
          📡 Data from: alquran.cloud/api/v1/surah
        </Text>
      </View>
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
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F2937',
  },
  clearButton: {
    marginLeft: 8,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  clearButtonText: {
    fontSize: 18,
    color: '#6B7280',
  },
  resultInfo: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  resultText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  surahCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 8,
    padding: 12,
    alignItems: 'center',
    borderLeftWidth: 5,
    borderLeftColor: '#10B981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  surahNumberCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  surahNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#059669',
  },
  surahInfo: {
    flex: 1,
  },
  surahNameArabic: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  surahNameEnglish: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 2,
  },
  surahMeaningTranslation: {
    fontSize: 11,
    color: '#6B7280',
  },
  surahMetadata: {
    marginRight: 8,
  },
  ayahCount: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
    marginBottom: 4,
  },
  revelationType: {
    fontSize: 11,
    color: '#6B7280',
  },
  arrow: {
    fontSize: 20,
    color: '#D1D5DB',
    marginLeft: 8,
  },
  apiInfo: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#BFDBFE',
  },
  apiInfoText: {
    fontSize: 11,
    color: '#1E40AF',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default QuranScreen;
