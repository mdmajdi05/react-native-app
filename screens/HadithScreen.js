import React, { useState, useEffect } from 'react';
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
import HadithList from '../components/HadithList';
import LoadingScreen from '../components/LoadingScreen';
import { getHadithCategories, getRandomHadith } from '../services/hadithApi';

/**
 * HADITH SCREEN
 * Displays authentic Hadith collections from various sources
 * 
 * Features:
 * - Multiple Hadith categories (Sahih Bukhari, Sahih Muslim, etc.)
 * - Currently uses local JSON data
 * - Search functionality
 * - Random Hadith feature
 * - Structure ready for API integration
 * 
 * TODO: Backend Integration
 * - Connect to Sunnah.com API
 * - Add filtering by Hadith grade (Sahih, Hasan, Weak)
 * - Implement full-text search
 * - User bookmarking with authentication
 */
const HadithScreen = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCategoryHadith, setSelectedCategoryHadith] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [randomHadith, setRandomHadith] = useState(null);

  useEffect(() => {
    loadHadithData();
  }, []);

  const loadHadithData = async () => {
    try {
      setIsLoading(true);
      const hadithCategories = await getHadithCategories();
      setCategories(hadithCategories);
      
      // Set first category as default
      if (hadithCategories.length > 0) {
        setSelectedCategory(hadithCategories[0]);
        setSelectedCategoryHadith(hadithCategories[0].hadithList || []);
      }

      // Load random hadith
      const random = getRandomHadith();
      setRandomHadith(random);
    } catch (error) {
      console.error('Error loading Hadith:', error);
      Alert.alert('Error', 'Failed to load Hadith data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedCategoryHadith(category.hadithList || []);
  };

  const handleShowRandomHadith = () => {
    const random = getRandomHadith();
    setRandomHadith(random);
    Alert.alert('Random Hadith', random.text, [{ text: 'OK' }]);
  };

  if (isLoading) {
    return <LoadingScreen message="Loading Hadith collections..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header
          title="Authentic Hadith"
          subtitle="Sayings of the Prophet Muhammad (PBUH)"
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Random Hadith Card */}
        <View style={styles.randomHadithSection}>
          <TouchableOpacity
            style={styles.randomHadithButton}
            onPress={handleShowRandomHadith}
          >
            <Text style={styles.randomHadithButtonText}>🎲 Random Hadith</Text>
          </TouchableOpacity>
          
          {randomHadith && (
            <View style={styles.randomHadithCard}>
              <Text style={styles.randomHadithText}>"{randomHadith.text}"</Text>
              <Text style={styles.randomHadithNarrator}>
                — {randomHadith.narrator}
              </Text>
              <Text style={styles.randomHadithSource}>
                {randomHadith.category}
              </Text>
            </View>
          )}
        </View>

        {/* Categories */}
        <View style={styles.categorySection}>
          <Text style={styles.categoryTitle}>📚 Collections</Text>
          <View style={styles.categoryList}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory?.id === category.id &&
                    styles.categoryButtonActive,
                ]}
                onPress={() => handleCategorySelect(category)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory?.id === category.id &&
                      styles.categoryButtonTextActive,
                  ]}
                >
                  {category.name}
                </Text>
                <Text style={styles.hadithCount}>{category.hadithCount}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Selected Category Hadith List */}
        {selectedCategory && (
          <View style={styles.hadithListSection}>
            <Text style={styles.hadithListTitle}>
              {selectedCategory.name}
            </Text>
            <Text style={styles.hadithListSubtitle}>
              Showing {selectedCategoryHadith.length} Hadith
            </Text>
            <HadithList
              hadiths={selectedCategoryHadith}
              onHadithPress={(hadith) => {
                Alert.alert(
                  `Hadith ${hadith.number}`,
                  hadith.text,
                  [
                    {
                      text: 'Close',
                      onPress: () => {},
                    },
                  ]
                );
              }}
            />
          </View>
        )}

        {/* Integration Info */}
        <View style={styles.integrationCard}>
          <Text style={styles.integrationTitle}>🔗 Current Status</Text>
          <Text style={styles.integrationText}>
            ✓ Local JSON data{'\n'}
            ✓ Multiple collections{'\n'}
            ✓ Ready for API integration
          </Text>
          <Text style={styles.integrationNote}>
            Future: Connect to Sunnah.com API for complete Hadith database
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
  randomHadithSection: {
    paddingHorizontal: 15,
    marginTop: 15,
    marginBottom: 10,
  },
  randomHadithButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  randomHadithButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  randomHadithCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  randomHadithText: {
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 10,
  },
  randomHadithNarrator: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    marginBottom: 6,
  },
  randomHadithSource: {
    fontSize: 11,
    color: '#3B82F6',
    fontWeight: '600',
  },
  categorySection: {
    paddingHorizontal: 15,
    marginTop: 15,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  categoryList: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  categoryButtonText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
  },
  hadithCount: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  hadithListSection: {
    marginTop: 15,
  },
  hadithListTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 15,
    marginBottom: 4,
  },
  hadithListSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginHorizontal: 15,
    marginBottom: 10,
  },
  integrationCard: {
    backgroundColor: '#DBEAFE',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  integrationTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 6,
  },
  integrationText: {
    fontSize: 11,
    color: '#1E40AF',
    lineHeight: 16,
    marginBottom: 6,
  },
  integrationNote: {
    fontSize: 10,
    color: '#1E40AF',
    fontStyle: 'italic',
  },
  spacer: {
    height: 20,
  },
});

export default HadithScreen;
