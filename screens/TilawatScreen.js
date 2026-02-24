import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import tilawatData from '../data/tilawat.json';

/**
 * TILAWAT SCREEN
 * Audio and video Quranic recitations
 * 
 * Features:
 * - Audio section with recitations list
 * - Video section with YouTube embeds and WebView
 * - Both loaded dynamically from JSON
 * - Structure ready for backend API integration
 * 
 * TODO: Backend Integration
 * - Connect to premium recitation APIs
 * - Multiple reciter options
 * - Streaming quality options
 * - User favorites/playlists
 */
const TilawatScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('audio');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAudio, setSelectedAudio] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    loadTilawatData();
  }, []);

  const loadTilawatData = () => {
    try {
      setIsLoading(true);
      // Simulate data loading
      setTimeout(() => {
        if (tilawatData.tilawat && tilawatData.tilawat.audio.length > 0) {
          setSelectedAudio(tilawatData.tilawat.audio[0]);
        }
        if (tilawatData.tilawat && tilawatData.tilawat.video.length > 0) {
          setSelectedVideo(tilawatData.tilawat.video[0]);
        }
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading Tilawat:', error);
      setIsLoading(false);
    }
  };

  const renderAudioItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.audioCard,
        selectedAudio?.id === item.id && styles.audioCardActive,
      ]}
      onPress={() => setSelectedAudio(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.audioIcon}>🎙️</Text>
      <View style={styles.audioInfo}>
        <Text style={styles.audioTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.audioReciter}>{item.reciter}</Text>
        <Text style={styles.audioDuration}>⏱ {item.duration}</Text>
      </View>
      {selectedAudio?.id === item.id && (
        <Text style={styles.audioSelected}>✓</Text>
      )}
    </TouchableOpacity>
  );

  const renderVideoItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.videoCard,
        selectedVideo?.id === item.id && styles.videoCardActive,
      ]}
      onPress={() => setSelectedVideo(item)}
      activeOpacity={0.7}
    >
      <View style={styles.videoThumbnail}>
        <Text style={styles.videoIcon}>▶️</Text>
      </View>
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.videoMetadata}>
          ⏱ {item.duration} • 👁 {item.views}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return <LoadingScreen message="Loading Tilawat..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Tilawat" subtitle="Audio & Video Recitations" />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'audio' && styles.tabActive,
          ]}
          onPress={() => setActiveTab('audio')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'audio' && styles.tabTextActive,
            ]}
          >
            🎙️ Audio
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'video' && styles.tabActive,
          ]}
          onPress={() => setActiveTab('video')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'video' && styles.tabTextActive,
            ]}
          >
            📹 Video
          </Text>
        </TouchableOpacity>
      </View>

      {/* Audio Tab */}
      {activeTab === 'audio' && (
        <View style={styles.contentContainer}>
          {/* Audio Player */}
          {selectedAudio && (
            <View style={styles.audioPlayerCard}>
              <Text style={styles.playerTitle}>Now Playing</Text>
              <View style={styles.playerContent}>
                <Text style={styles.playerIcon}>🎧</Text>
                <View style={styles.playerInfo}>
                  <Text style={styles.playerAudioTitle}>
                    {selectedAudio.title}
                  </Text>
                  <Text style={styles.playerReciter}>
                    {selectedAudio.reciter}
                  </Text>
                </View>
              </View>
              <View style={styles.playerControls}>
                <TouchableOpacity style={styles.playerButton}>
                  <Text style={styles.playerButtonText}>⏮ Previous</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.playerButton, styles.playerPlayButton]}
                >
                  <Text style={styles.playerButtonText}>▶ Play</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.playerButton}>
                  <Text style={styles.playerButtonText}>Next ⏭</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.audioNote}>
                💡 Audio playback features available with Expo Audio integration
              </Text>
            </View>
          )}

          {/* Audio List */}
          <Text style={styles.listTitle}>Available Recitations</Text>
          <FlatList
            data={tilawatData.tilawat.audio}
            renderItem={renderAudioItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.audioListContent}
          />
        </View>
      )}

      {/* Video Tab */}
      {activeTab === 'video' && (
        <ScrollView style={styles.contentContainer}>
          {/* Video Player */}
          {selectedVideo && (
            <View style={styles.videoPlayerContainer}>
              <WebView
                source={{ uri: selectedVideo.url }}
                style={styles.webView}
                allowsFullscreenVideo={true}
              />
              <View style={styles.videoDetails}>
                <Text style={styles.videoPlayerTitle}>
                  {selectedVideo.title}
                </Text>
                <Text style={styles.videoPlayerMeta}>
                  ⏱ {selectedVideo.duration} • 👁 {selectedVideo.views}
                </Text>
              </View>
            </View>
          )}

          {/* Video List */}
          <Text style={styles.listTitle}>More Videos</Text>
          <FlatList
            data={tilawatData.tilawat.video}
            renderItem={renderVideoItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.videoListContent}
          />
        </ScrollView>
      )}

      {/* Footer Info */}
      <View style={styles.footerInfo}>
        <Text style={styles.footerTitle}>🔗 Content Sources</Text>
        <Text style={styles.footerText}>
          Audio: Islamic recitation databases{'\n'}
          Video: YouTube Embedded Player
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
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#F59E0B',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  tabTextActive: {
    color: '#F59E0B',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 0,
  },
  audioPlayerCard: {
    backgroundColor: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    backgroundColor: '#F59E0B',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
  },
  playerTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 10,
  },
  playerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  playerIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  playerInfo: {
    flex: 1,
  },
  playerAudioTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  playerReciter: {
    fontSize: 12,
    color: '#FEF3C7',
  },
  playerControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  playerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  playerPlayButton: {
    backgroundColor: '#DC2626',
  },
  playerButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  audioNote: {
    fontSize: 10,
    color: '#78350F',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  listTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 15,
    marginTop: 15,
    marginBottom: 10,
  },
  audioListContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  audioCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  audioCardActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#FEF3C7',
  },
  audioIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  audioInfo: {
    flex: 1,
  },
  audioTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  audioReciter: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 2,
  },
  audioDuration: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  audioSelected: {
    fontSize: 18,
    color: '#F59E0B',
    marginLeft: 8,
  },
  videoPlayerContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  webView: {
    width: '100%',
    height: 260,
  },
  videoDetails: {
    padding: 12,
  },
  videoPlayerTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  videoPlayerMeta: {
    fontSize: 11,
    color: '#6B7280',
  },
  videoListContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  videoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  videoCardActive: {
    borderColor: '#F59E0B',
    backgroundColor: '#FEF3C7',
  },
  videoThumbnail: {
    width: 80,
    height: 60,
    backgroundColor: '#000000',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  videoIcon: {
    fontSize: 24,
  },
  videoInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  videoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  videoMetadata: {
    fontSize: 10,
    color: '#6B7280',
  },
  footerInfo: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  footerText: {
    fontSize: 10,
    color: '#6B7280',
    lineHeight: 14,
  },
});

export default TilawatScreen;
