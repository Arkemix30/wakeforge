import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Alarm } from '@/types';
import { getNextAlarmTime } from '@/utils/alarm';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Request notification permissions
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      return false;
    }
    
    // Configure notification channel for Android
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('alarms', {
        name: 'Alarms',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF2D35',
        sound: 'default',
        enableVibrate: true,
        showBadge: true,
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error requesting notification permissions:', error);
    return false;
  }
}

/**
 * Schedule alarm notification
 */
export async function scheduleAlarmNotification(alarm: Alarm): Promise<string | null> {
  try {
    const nextTime = getNextAlarmTime(alarm);
    if (!nextTime) return null;
    
    // Cancel existing notification for this alarm
    await cancelAlarmNotification(alarm.id);
    
    const trigger = {
      date: nextTime,
      channelId: Platform.OS === 'android' ? 'alarms' : undefined,
    };
    
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: alarm.label || 'Wake Up!',
        body: `Complete your ${alarm.taskType} task to stop the alarm`,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.MAX,
        categoryIdentifier: 'alarm',
        data: {
          alarmId: alarm.id,
          type: 'alarm',
        },
      },
      trigger,
    });
    
    return notificationId;
  } catch (error) {
    console.error('Error scheduling alarm notification:', error);
    return null;
  }
}

/**
 * Cancel alarm notification
 */
export async function cancelAlarmNotification(alarmId: string): Promise<void> {
  try {
    const allNotifications = await Notifications.getAllScheduledNotificationsAsync();
    const alarmNotifications = allNotifications.filter(
      (n) => n.content.data?.alarmId === alarmId
    );
    
    for (const notification of alarmNotifications) {
      await Notifications.cancelScheduledNotificationAsync(notification.identifier);
    }
  } catch (error) {
    console.error('Error canceling alarm notification:', error);
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Error canceling all notifications:', error);
  }
}

/**
 * Reschedule all alarms (call after app start)
 */
export async function rescheduleAllAlarms(alarms: Alarm[]): Promise<void> {
  for (const alarm of alarms) {
    if (alarm.enabled) {
      await scheduleAlarmNotification(alarm);
    }
  }
}

/**
 * Setup notification listeners
 */
export function setupNotificationListeners(
  onNotificationReceived: (notification: Notifications.Notification) => void,
  onNotificationTapped: (response: Notifications.NotificationResponse) => void
): () => void {
  const receivedSubscription = Notifications.addNotificationReceivedListener(onNotificationReceived);
  const responseSubscription = Notifications.addNotificationResponseReceivedListener(onNotificationTapped);
  
  return () => {
    receivedSubscription.remove();
    responseSubscription.remove();
  };
}

