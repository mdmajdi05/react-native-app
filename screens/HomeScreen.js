import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import ServiceCard from '../components/ServiceCard';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import servicesData from '../data/services.json';

/**
 * HOME SCREEN
 * Displays all available Islamic Services
 * Users can navigate to any service from here
 * 
 * Features:
 * - Dynamic service loading from JSON
 * - Scalable architecture - add new services via JSON only
 * - Beautiful card-based UI
 * - Easy navigation integration
 */
const HomeScreen = ({ navigation }) => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load services from JSON data
    loadServices();
  }, []);

  const loadServices = () => {
    try {
      setIsLoading(true);
      // Simulate slight delay for better UX
      setTimeout(() => {
        if (servicesData.services) {
          setServices(servicesData.services);
        }
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading services:', error);
      setIsLoading(false);
    }
  };

  const handleServicePress = (service) => {
    // Route to different screens based on service
    navigation.navigate(service.route);
  };

  if (isLoading) {
    return <LoadingScreen message="Loading Islamic Services..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Islamic Services" subtitle="Welcome to your Islamic companion" />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Greeting Card */}
        <View style={styles.greetingCard}>
          <Text style={styles.greetingText}>Assalamu Alaikum! 👋</Text>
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

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>
            📌 This application fetches dynamic services from JSON files. To add new services:
          </Text>
          <Text style={styles.infoBullet}>
            • Edit data/services.json{'\n'}
            • Add new service object with properties{'\n'}
            • Create corresponding screen in /screens folder{'\n'}
            • Update navigation in RootNavigator.js
          </Text>
        </View>

        {/* TODO: Future Premium Features */}
        <View style={styles.premiumSection}>
          <Text style={styles.premiumTitle}>🌟 Coming Soon</Text>
          <Text style={styles.premiumText}>
            Premium Features: Advanced Analytics, Offline Download, Ad-free Experience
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
  greetingCard: {
    backgroundColor: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    borderRadius: 15,
    marginHorizontal: 15,
    marginTop: 20,
    padding: 20,
    // For solid color on both platforms
    backgroundColor: '#10B981',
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
  infoSection: {
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 20,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  infoText: {
    fontSize: 12,
    color: '#1E40AF',
    fontWeight: '500',
    marginBottom: 8,
  },
  infoBullet: {
    fontSize: 11,
    color: '#1E40AF',
    lineHeight: 18,
  },
  premiumSection: {
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  premiumTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 6,
  },
  premiumText: {
    fontSize: 12,
    color: '#78350F',
    lineHeight: 16,
  },
  spacer: {
    height: 30,
  },
});

export default HomeScreen;
