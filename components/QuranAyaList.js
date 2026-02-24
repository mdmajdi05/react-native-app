import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

/**
 * QuranAyaList Component
 * Displays list of Ayahs (verses) with proper formatting
 * Shows Ayah number, Arabic text, and translation
 * 
 * @param {Object} props
 * @param {Array} props.ayahs - Array of Ayah objects
 * @param {Function} props.onAyahPress - Callback when an Ayah is selected
 * @param {boolean} props.showTranslation - Toggle to show/hide translation
 */
const QuranAyaList = ({ ayahs, onAyahPress, showTranslation = true }) => {
  const renderAyah = ({ item }) => (
    <View style={styles.ayahContainer}>
      <View style={styles.ayahHeader}>
        <Text style={styles.ayahNumber}>📍 Verse {item.numberInSurah}</Text>
        <Text style={styles.ayahText}>{item.text}</Text>
      </View>

      {showTranslation && item.translation && (
        <Text style={styles.translation}>{item.translation}</Text>
      )}

      <View style={styles.ayahFooter}>
        <Text style={styles.ayahNumberInQuran}>{item.number}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={ayahs}
      renderItem={renderAyah}
      keyExtractor={(item) => item.number.toString()}
      contentContainerStyle={styles.container}
      scrollEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  ayahContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  ayahHeader: {
    marginBottom: 10,
  },
  ayahNumber: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 8,
  },
  ayahText: {
    fontSize: 18,
    color: '#1F2937',
    fontWeight: '500',
    textAlign: 'right',
    lineHeight: 28,
    fontFamily: 'System',
  },
  translation: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 10,
    lineHeight: 20,
  },
  ayahFooter: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  ayahNumberInQuran: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});

export default QuranAyaList;
