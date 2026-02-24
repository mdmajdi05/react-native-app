import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Text,
  Dimensions,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import shortsData from '../data/shorts.json';

/**
 * SHORTS SCREEN
 * Vertical scroll layout for short Islamic videos (YouTube Shorts)
 * 
 * Features:
 * - YouTube Shorts vertical scroll layout
 * - WebView for embedded videos
 * - Dynamic loading from JSON
 * - Like counter
 * 
 * TODO: Backend Integration
 * - Connect to YouTube API for trending Islamic shorts
 * - User engagement tracking
 * - Personal recommendations
 * - Share functionality
 */
const ShortsScreen = ({ navigation }) => {
  const [shorts, setShorts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    loadShorts();
  }, []);

  const loadShorts = () => {
    try {
      setIsLoading(true);
      setTimeout(() => {
        if (shortsData.shorts) {
          setShorts(shortsData.shorts);
        }
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading Shorts:', error);
      setIsLoading(false);
    }
  };

  const renderShortItem = ({ item, index }) => {
    const screenHeight = Dimensions.get('window').height;
    const videoHeight = screenHeight - 100; // Account for tab bar and header

    return (
      <View style={[styles.shortContainer, { height: videoHeight }]}>
        {/* Video Player */}
        <WebView
          source={{ uri: item.url }}
          style={styles.webView}
          allowsFullscreenVideo={true}
        />

        {/* Overlay Controls */}
        <View style={styles.controlsOverlay}>
          {/* Top Info */}
          <View style={styles.topInfo}>
            <Text style={styles.shortTitle}>{item.title}</Text>
          </View>

          {/* Bottom Interactions */}
          <View style={styles.bottomInteractions}>
            <View style={styles.likeButton}>
              <Text style={styles.likeIcon}>❤️</Text>
              <Text style={styles.likeCount}>{item.likes}</Text>
            </View>

            <View style={styles.shortInfo}>
              <Text style={styles.shortDuration}>⏱ {item.duration}</Text>
            </View>

            <View style={styles.moreOptions}>
              <Text style={styles.moreIcon}>⋮</Text>
            </View>
          </View>
        </View>

        {/* Current Index Indicator */}
        <View style={styles.indexIndicator}>
          <Text style={styles.indexText}>
            {index + 1}/{shorts.length}
          </Text>
        </View>
      </View>
    );
  };

  const handleScroll = (event) => {
    const contentOffsetY = event.nativeEvent.contentOffset.y;
    const screenHeight = Dimensions.get('window').height - 100;
    const newIndex = Math.round(contentOffsetY / screenHeight);
    setCurrentIndex(newIndex);
  };

  if (isLoading) {
    return <LoadingScreen message="Loading Islamic Shorts..." />;
  }

  if (shorts.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerContainer}>
          <Header title="Islamic Shorts" subtitle="Daily Islamic Content" />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No shorts available</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Islamic Shorts" subtitle="Daily Islamic Content" />
      </View>

      <FlatList
        data={shorts}
        renderItem={renderShortItem}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        snapToAlignment="start"
        snapToOffsets={shorts.map(
          (_, index) => index * (Dimensions.get('window').height - 100)
        )}
      />

      {/* Information Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          📡 Add your YouTube Shorts links in data/shorts.json
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  headerContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  shortContainer: {
    backgroundColor: '#000000',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webView: {
    width: '100%',
    height: '100%',
  },
  controlsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    pointerEvents: 'none',
  },
  topInfo: {
    paddingHorizontal: 15,
    paddingTop: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingBottom: 10,
  },
  shortTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomInteractions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  likeButton: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  likeIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  likeCount: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  shortInfo: {
    flex: 1,
    alignItems: 'center',
  },
  shortDuration: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  moreOptions: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  indexIndicator: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  indexText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  infoText: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default ShortsScreen;
