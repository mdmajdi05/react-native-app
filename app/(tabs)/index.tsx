import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

// Services Component
const ServiceCard = ({ service, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.serviceCard, { borderLeftColor: service.color }]}
    activeOpacity={0.7}>
    <View style={styles.serviceIconContainer}>
      <Text style={styles.serviceIcon}>{service.icon}</Text>
    </View>
    <View style={styles.serviceContent}>
      <Text style={styles.serviceName}>{service.name}</Text>
      <Text style={styles.serviceDescription}>{service.description}</Text>
    </View>
    <Text style={styles.arrow}>→</Text>
  </TouchableOpacity>
);

export default function HomeScreen() {
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = () => {
    try {
      setIsLoading(true);
      setTimeout(() => {
        const servicesData = [
          {
            id: '1',
            name: 'قرآن',
            icon: '📖',
            description: 'Read & Listen to Quran',
            route: 'quran',
            color: '#10B981',
          },
          {
            id: '2',
            name: 'حدیث',
            icon: '📜',
            description: 'Authentic Hadith Collections',
            route: 'hadith',
            color: '#3B82F6',
          },
          {
            id: '3',
            name: 'Islamic Calendar',
            icon: '📅',
            description: 'Hijri Dates & Islamic Events',
            route: 'calendar',
            color: '#EF4444',
          },
          {
            id: '4',
            name: 'تلاوت',
            icon: '🎵',
            description: 'Audio & Video Recitations',
            route: 'shorts',
            color: '#F59E0B',
          },
          {
            id: '5',
            name: 'دعا',
            icon: '🤲',
            description: 'Islamic Supplications',
            route: 'dua',
            color: '#8B5CF6',
          },
          {
            id: '6',
            name: 'تسبیح',
            icon: '📿',
            description: 'Islamic Counter & Tasbeeh',
            route: 'tasbeeh',
            color: '#EC4899',
          },
        ];
        setServices(servicesData);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading services:', error);
      setIsLoading(false);
    }
  };

  const handleServicePress = (service: any) => {
    if (service.route === 'quran') {
      router.push('/(tabs)/quran');
    } else if (service.route === 'shorts') {
      router.push('/(tabs)/shorts');
    }
    // Other routes can be added as needed
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Loading Islamic Services...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Islamic Services</Text>
          <Text style={styles.headerSubtitle}>
            Your complete Islamic companion
          </Text>
        </View>

        {/* Greeting Card */}
        <View style={styles.greetingCard}>
          <Text style={styles.greetingText}>السلام عليكم 👋</Text>
          <Text style={styles.greetingSubtext}>
            Explore Islamic wisdom and knowledge
          </Text>
        </View>

        {/* Services List */}
        <View style={styles.servicesContainer}>
          <Text style={styles.sectionTitle}>Available Services</Text>
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onPress={() => handleServicePress(service)}
            />
          ))}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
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
  headerContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  greetingCard: {
    backgroundColor: '#10B981',
    borderRadius: 15,
    marginHorizontal: 15,
    marginTop: 20,
    padding: 20,
  },
  greetingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  greetingSubtext: {
    fontSize: 14,
    color: '#D1FAE5',
  },
  servicesContainer: {
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 15,
    marginBottom: 12,
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginRight: 12,
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceContent: {
    flex: 1,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  arrow: {
    fontSize: 18,
    color: '#10B981',
    fontWeight: '600',
  },
  spacer: {
    height: 30,
  },
});
