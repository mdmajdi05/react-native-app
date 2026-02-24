import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * ServiceCard Component
 * Displays a service card with icon, name, and description
 * Used on Home screen to show all available Islamic services
 * 
 * @param {Object} props
 * @param {Object} props.service - Service data object
 * @param {Function} props.onPress - Callback when card is pressed
 */
const ServiceCard = ({ service, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: service.color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{service.icon}</Text>
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{service.name}</Text>
        <Text style={styles.description}>{service.description}</Text>
        {service.isPremium && (
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>Premium</Text>
          </View>
        )}
      </View>
      
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    alignItems: 'center',
    borderLeftWidth: 5,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    fontSize: 28,
    textAlign: 'center',
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  premiumBadge: {
    backgroundColor: '#FCD34D',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  premiumText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#78350F',
  },
  arrow: {
    fontSize: 24,
    color: '#D1D5DB',
    marginLeft: 10,
  },
});

export default ServiceCard;
