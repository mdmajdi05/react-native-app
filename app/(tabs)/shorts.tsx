import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { WebView } from 'react-native-webview';

const { height: screenHeight } = Dimensions.get('window');

export default function ShortsScreen() {
  const [shorts, setShorts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    loadShorts();
  }, []);

  const loadShorts = () => {
    try {
      setIsLoading(true);
      const shortsData = [
        {
          id: '1',
          title: 'Islamic Knowledge',
          url: 'https://www.youtube.com/embed/video1?si=1',
          duration: '0:45',
          likes: 1200,
        },
        {
          id: '2',
          title: 'Quran Recitation',
          url: 'https://www.youtube.com/embed/video2?si=2',
          duration: '1:20',
          likes: 2500,
        },
        {
          id: '3',
          title: 'Islamic History',
          url: 'https://www.youtube.com/embed/video3?si=3',
          duration: '2:10',
          likes: 1800,
        },
      ];
      setShorts(shortsData);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading shorts:', error);
      setIsLoading(false);
    }
  };

  const renderShortItem = ({ item, index }: { item: any; index: number }) => (
    <View style={[styles.shortContainer, { height: screenHeight - 150 }]}>
      <WebView
        source={{ uri: item.url }}
        style={styles.webview}
        javaScriptEnabled={true}
      />

      {/* Overlay Controls */}
      <View style={styles.overlay}>
        <View style={styles.infoContainer}>
          <Text style={styles.shortTitle}>{item.title}</Text>
        </View>

        <View style={styles.stats}>
          <TouchableOpacity style={styles.likeBtnContainer}>
            <Text style={styles.likeBtn}>❤️ {item.likes}</Text>
          </TouchableOpacity>
          <Text style={styles.counter}>
            {index + 1}/{shorts.length}
          </Text>
        </View>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>Loading Shorts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={shorts}
        renderItem={renderShortItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToAlignment="center"
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const offsetY = e.nativeEvent.contentOffset.y;
          const index = Math.round(offsetY / (screenHeight - 150));
          setCurrentIndex(index);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#FFFFFF',
  },
  shortContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F2937',
  },
  webview: {
    flex: 1,
    width: '100%',
    backgroundColor: '#000000',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  infoContainer: {
    marginBottom: 12,
  },
  shortTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  likeBtnContainer: {
    flex: 1,
  },
  likeBtn: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  counter: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
});
