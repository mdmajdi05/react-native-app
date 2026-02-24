import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

/**
 * HadithList Component
 * Displays hadith items in a scrollable list
 * Shows hadith number, text, and narrator
 * 
 * @param {Object} props
 * @param {Array} props.hadiths - Array of hadith objects
 * @param {Function} props.onHadithPress - Callback when hadith is selected
 */
const HadithList = ({ hadiths = [], onHadithPress }) => {
  const renderHadith = ({ item, index }) => (
    <TouchableOpacity
      style={styles.hadithCard}
      onPress={() => onHadithPress && onHadithPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.hadithNumber}>
        <Text style={styles.hadithNumberText}>{index + 1}</Text>
      </View>

      <View style={styles.hadithContent}>
        <Text style={styles.hadithText} numberOfLines={2}>
          {item.text}
        </Text>
        <Text style={styles.hadithNarrator}>📖 {item.narrator}</Text>
        <Text style={styles.hadithCollection}>{item.collection}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  if (hadiths.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No Hadith found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={hadiths}
      renderItem={renderHadith}
      keyExtractor={(item, index) => index.toString()}
      scrollEnabled={false}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  hadithCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginVertical: 8,
    padding: 15,
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  hadithNumber: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  hadithNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
  },
  hadithContent: {
    flex: 1,
  },
  hadithText: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 6,
  },
  hadithNarrator: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },
  hadithCollection: {
    fontSize: 10,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  arrow: {
    fontSize: 20,
    color: '#D1D5DB',
    marginLeft: 8,
    marginTop: 2,
  },
  emptyContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export default HadithList;
