import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { initDatabase } from '@/lib/database';
import { usePreferencesStore } from '@/store/preferencesStore';
import { useAlarmStore } from '@/store/alarmStore';
import { setupNotificationListeners } from '@/lib/notifications';
import { router } from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const { onboarding, loadPreferences } = usePreferencesStore();
  const { fetchAlarms } = useAlarmStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      // Initialize database
      await initDatabase().catch(console.error);
      
      // Load preferences
      await loadPreferences();
      
      // Fetch alarms
      await fetchAlarms();
      
      setIsReady(true);
    };
    
    initialize();
    
    // Setup notification listeners
    const cleanup = setupNotificationListeners(
      (notification) => {
        console.log('Notification received:', notification);
      },
      (response) => {
        const alarmId = response.notification.request.content.data?.alarmId;
        if (alarmId) {
          router.push(`/alarm/active?alarmId=${alarmId}`);
        }
      }
    );
    
    return cleanup;
  }, []);

  // Check if onboarding is completed
  useEffect(() => {
    if (!isReady) return;
    
    if (onboarding.completed) {
      router.replace('/(tabs)');
    } else if (onboarding.completed === false) {
      router.replace('/(onboarding)/welcome');
    }
  }, [onboarding.completed, isReady]);

  return (
    <ThemeProvider value={DarkTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="alarm" options={{ headerShown: false }} />
        <Stack.Screen name="premium" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
