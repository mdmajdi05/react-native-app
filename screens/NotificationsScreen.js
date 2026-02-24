import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import Header from '../components/Header';
import LoadingScreen from '../components/LoadingScreen';
import notificationsData from '../data/notifications.json';

/**
 * NOTIFICATIONS SCREEN
 * Displays user notifications about prayers, Islamic events, etc.
 * 
 * Features:
 * - Notification list from JSON
 * - Mark as read functionality
 * - Dummy notifications for demonstration
 * - Ready for Firebase integration
 * 
 * TODO: Firebase Integration
 * - Set up Firebase Cloud Messaging (FCM)
 * - Real-time notifications for prayer times
 * - Push notifications for Islamic events
 * - User subscription management
 */
const NotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    try {
      setIsLoading(true);
      setTimeout(() => {
        if (notificationsData.notifications) {
          // Sort by unread first
          const sorted = [...notificationsData.notifications].sort(
            (a, b) => {
              if (a.read === b.read) return 0;
              return a.read ? 1 : -1;
            }
          );
          setNotifications(sorted);
        }
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading notifications:', error);
      setIsLoading(false);
    }
  };

  const handleMarkAsRead = (id) => {
    setNotifications((prevNotifications) =>
      prevNotifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleDeleteNotification = (id) => {
    Alert.alert(
      'Delete Notification',
      'Are you sure you want to delete this notification?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: () => {
            setNotifications((prevNotifications) =>
              prevNotifications.filter((notif) => notif.id !== id)
            );
          },
          style: 'destructive',
        },
      ]
    );
  };

  const renderNotificationItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        !item.read && styles.notificationCardUnread,
      ]}
      onPress={() => handleMarkAsRead(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.notificationIcon}>
        <Text style={styles.icon}>{item.icon}</Text>
      </View>

      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.notificationMessage} numberOfLines={2}>
          {item.message}
        </Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteNotification(item.id)}
      >
        <Text style={styles.deleteIcon}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (isLoading) {
    return <LoadingScreen message="Loading Notifications..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header
          title="Notifications"
          subtitle={
            unreadCount > 0 ? `${unreadCount} new` : 'All caught up'
          }
        />
      </View>

      {/* Notification Settings Info */}
      <View style={styles.settingsInfo}>
        <Text style={styles.settingsText}>🔔 Currently showing local notifications</Text>
      </View>

      {/* Notifications List */}
      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          renderItem={renderNotificationItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔔</Text>
          <Text style={styles.emptyTitle}>No Notifications</Text>
          <Text style={styles.emptySubtext}>
            You're all caught up! Check back later for new updates.
          </Text>
        </View>
      )}

      {/* Firebase Integration Info */}
      <View style={styles.firebaseCard}>
        <Text style={styles.firebaseTitle}>🔗 Firebase Integration</Text>
        <Text style={styles.firebaseText}>
          TODO: Integrate Firebase Cloud Messaging (FCM) for:{'\n'}
          • Real-time prayer time notifications{'\n'}
          • Islamic event reminders{'\n'}
          • User-personalized notifications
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
  settingsInfo: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#BFDBFE',
  },
  settingsText: {
    fontSize: 11,
    color: '#1E40AF',
    fontWeight: '500',
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    paddingBottom: 80,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 6,
    padding: 12,
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#D1D5DB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  notificationCardUnread: {
    backgroundColor: '#F0F9FF',
    borderLeftColor: '#3B82F6',
  },
  notificationIcon: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    marginLeft: 8,
  },
  notificationMessage: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
    lineHeight: 16,
  },
  notificationTime: {
    fontSize: 10,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteIcon: {
    fontSize: 18,
    color: '#D1D5DB',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
  },
  firebaseCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  firebaseTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
    marginBottom: 6,
  },
  firebaseText: {
    fontSize: 10,
    color: '#78350F',
    lineHeight: 16,
  },
});

export default NotificationsScreen;
