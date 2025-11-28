import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Button } from '@/components/ui/Button';
import { requestNotificationPermissions } from '@/lib/notifications';
import { usePreferencesStore } from '@/store/preferencesStore';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export default function PermissionsScreen() {
  const [notificationsGranted, setNotificationsGranted] = useState(false);
  const [sensorsGranted, setSensorsGranted] = useState(true); // Usually available by default
  const { updateOnboarding } = usePreferencesStore();

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    const Notifications = await import('expo-notifications');
    const { status } = await Notifications.getPermissionsAsync();
    setNotificationsGranted(status === 'granted');
  };

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermissions();
    setNotificationsGranted(granted);
    
    if (granted) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await updateOnboarding({
        permissionsGranted: {
          notifications: true,
          sensors: sensorsGranted,
          camera: false,
        },
      });
    } else {
      Alert.alert(
        'Permission Required',
        'Notifications are required for alarms to work. Please enable them in Settings.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleContinue = () => {
    if (!notificationsGranted) {
      Alert.alert(
        'Permission Required',
        'Please enable notifications to continue.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    router.push('/(onboarding)/goals');
  };

  const handleMaybeLater = () => {
    Alert.alert(
      'Permission Required',
      'Notifications are essential for WakeForge to work. You can enable them later in Settings.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <ScrollView className="flex-1 px-screen-padding">
        <View className="flex-1 justify-center py-12">
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400 }}
            className="mb-8"
          >
            <Text className="text-heading-1 text-text-primary font-bold text-center mb-4">
              To wake you up reliably,{'\n'}we need permission.
            </Text>
            <Text className="text-body-main text-text-secondary text-center">
              WakeForge needs notification permissions to trigger alarms even when the app is closed.
            </Text>
          </MotiView>

          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 100 }}
            className="mb-6"
          >
            <View className="bg-surface-elevated rounded-card p-card-padding mb-4">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-heading-2 text-text-primary">
                  Notifications
                </Text>
                <View className={`w-3 h-3 rounded-full ${notificationsGranted ? 'bg-success' : 'bg-error'}`} />
              </View>
              <Text className="text-body-main text-text-secondary">
                {notificationsGranted
                  ? 'Notifications enabled'
                  : 'Required for alarm functionality'}
              </Text>
            </View>

            <View className="bg-surface-elevated rounded-card p-card-padding">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-heading-2 text-text-primary">
                  Motion Sensors
                </Text>
                <View className={`w-3 h-3 rounded-full ${sensorsGranted ? 'bg-success' : 'bg-error'}`} />
              </View>
              <Text className="text-body-main text-text-secondary">
                {sensorsGranted
                  ? 'Available for shake tasks'
                  : 'Required for shake-to-wake tasks'}
              </Text>
            </View>
          </MotiView>

          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 200 }}
            className="mt-8"
          >
            {!notificationsGranted ? (
              <Button
                title="Enable Notifications"
                variant="primary"
                onPress={handleEnableNotifications}
                style={{ marginBottom: 12 }}
              />
            ) : (
              <Button
                title="Continue"
                variant="primary"
                onPress={handleContinue}
                style={{ marginBottom: 12 }}
              />
            )}
            <Button
              title="Maybe Later"
              variant="secondary"
              onPress={handleMaybeLater}
            />
          </MotiView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

