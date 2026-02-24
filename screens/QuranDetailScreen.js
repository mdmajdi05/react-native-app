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
import { Audio } from 'expo-av';
import Header from '../components/Header';
import QuranAyaList from '../components/QuranAyaList';
import LoadingScreen from '../components/LoadingScreen';
import ErrorScreen from '../components/ErrorScreen';
import { getSurahWithTranslation, getSurahAudio } from '../services/quranApi';

/**
 * QURAN DETAIL SCREEN
 * Shows all Ayahs of a specific Surah with translations
 * Features audio playback with expo-av
 * 
 * Features:
 * - Display Surah with all Ayahs
 * - English translation for each Ayah
 * - Audio recitation playback (Al-Afasy)
 * - Play/Pause controls
 * - Beautiful modern UI
 * 
 * TODO: Premium Features
 * - Multiple reciter options (need premium API)
 * - Download audio for offline
 * - Bookmark functionality
 * - User annotations on Ayahs
 */
const QuranDetailScreen = ({ route, navigation }) => {
  const surah = route.params?.surah;
  const [ayahs, setAyahs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    if (surah) {
      fetchSurahDetails();
      // Set up audio playback as default value
      requestAudioPlayback();
    }
    return () => {
      stopAudio();
    };
  }, []);

  const requestAudioPlayback = async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.error('Error setting audio mode:', error);
    }
  };

  const fetchSurahDetails = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch Ayahs with translation
      const ayahsData = await getSurahWithTranslation(surah.number);
      
      // Fetch audio URL
      const audioData = await getSurahAudio(surah.number);
      
      setAyahs(ayahsData.ayahs || []);
      if (audioData.ayahs && audioData.ayahs[0]) {
        setAudioUrl(audioData.ayahs[0].audio);
      }
    } catch (err) {
      console.error('Error fetching Surah details:', err);
      setError('Failed to fetch Surah details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = async () => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      if (audioUrl) {
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: audioUrl },
          { shouldPlay: true }
        );

        setSound(newSound);
        setIsPlaying(true);

        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            setIsPlaying(false);
          }
        });
      } else {
        Alert.alert('No Audio Available', 'Audio recitation is not available for this Surah yet.');
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      Alert.alert('Error', 'Could not play audio. Please try again.');
    }
  };

  const pauseAudio = async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  };

  const stopAudio = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
    }
  };

  if (!surah) {
    return (
      <ErrorScreen
        message="Surah not found"
        onRetry={() => navigation.goBack()}
      />
    );
  }

  if (isLoading) {
    return (
      <LoadingScreen message={`Loading ${surah.englishName}...`} />
    );
  }

  if (error) {
    return (
      <ErrorScreen message={error} onRetry={fetchSurahDetails} />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header
          title={surah.englishName}
          subtitle={`${surah.name} • ${surah.numberOfAyahs} Verses`}
          showBackButton={true}
          onBackPress={() => {
            stopAudio();
            navigation.goBack();
          }}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Surah Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.surahNameLarge}>{surah.name}</Text>
          <Text style={styles.surahInfo}>
            {surah.englishNameTranslation}
          </Text>
          <Text style={styles.revelationInfo}>
            {surah.revelationType === 'Meccan' ? '📍 Meccan' : '📍 Madinan'}
            {' • '}
            {surah.numberOfAyahs} Ayahs
          </Text>
        </View>

        {/* Audio Playback Controls */}
        {audioUrl && (
          <View style={styles.audioControlsContainer}>
            <Text style={styles.audioLabel}>🎙️ Listen to Recitation</Text>
            <View style={styles.audioControls}>
              <TouchableOpacity
                style={[
                  styles.audioButton,
                  { backgroundColor: isPlaying ? '#EF4444' : '#10B981' },
                ]}
                onPress={isPlaying ? pauseAudio : playAudio}
              >
                <Text style={styles.audioButtonText}>
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </Text>
              </TouchableOpacity>

              {isPlaying && (
                <TouchableOpacity
                  style={styles.stopButton}
                  onPress={stopAudio}
                >
                  <Text style={styles.stopButtonText}>⏹ Stop</Text>
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.reciterInfo}>Recitation by Al-Afasy</Text>
            <Text style={styles.audioNote}>
              💡 For multiple reciters, upgrade to premium version
            </Text>
          </View>
        )}

        {/* Ayahs List */}
        {ayahs.length > 0 && (
          <View style={styles.ayahsSection}>
            <Text style={styles.ayahsSectionTitle}>Verses</Text>
            <QuranAyaList
              ayahs={ayahs}
              showTranslation={true}
            />
          </View>
        )}

        {/* Development Notes */}
        <View style={styles.devNotesCard}>
          <Text style={styles.devNotesTitle}>🔧 Developer Notes</Text>
          <Text style={styles.devNotesText}>
            • Audio API: alquran.cloud (Al-Afasy){'\n'}
            • To add more reciters: Connect to Quranicaudio.com API{'\n'}
            • For offline support: Implement expo-file-system{'\n'}
            • Bookmark feature: Requires backend + authentication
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
  infoCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#10B981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  surahNameLarge: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  surahInfo: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  revelationInfo: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  audioControlsContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
    borderTopWidth: 2,
    borderTopColor: '#F59E0B',
  },
  audioLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  audioControls: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  audioButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  audioButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  stopButton: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#4B5563',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  reciterInfo: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginTop: 10,
  },
  audioNote: {
    fontSize: 11,
    color: '#F59E0B',
    fontStyle: 'italic',
    marginTop: 6,
  },
  ayahsSection: {
    marginTop: 20,
  },
  ayahsSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 15,
    marginBottom: 12,
  },
  devNotesCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  devNotesTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 8,
  },
  devNotesText: {
    fontSize: 10,
    color: '#78350F',
    lineHeight: 16,
  },
  spacer: {
    height: 20,
  },
});

export default QuranDetailScreen;
