import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Card } from '@/components/ui/Card';
import { Toggle } from '@/components/ui/Toggle';
import { usePreferencesStore } from '@/store/preferencesStore';
import { Ionicons } from '@expo/vector-icons';
import { TaskDifficulty } from '@/types';

export default function SettingsScreen() {
  const { preferences, updatePreferences } = usePreferencesStore();

  const handlePremiumPress = () => {
    router.push('/premium');
  };

  const handleDifficultyChange = (difficulty: TaskDifficulty) => {
    updatePreferences({ defaultDifficulty: difficulty });
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <ScrollView className="flex-1 px-screen-padding">
        <View className="py-4">
          <MotiView
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400 }}
          >
            <Text className="text-heading-1 text-text-primary font-bold mb-6">
              Settings
            </Text>
          </MotiView>

          {/* Premium Section */}
          {!preferences.premium && (
            <MotiView
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'timing', duration: 400, delay: 100 }}
            >
              <Card variant="elevated" style={{ marginBottom: 16 }}>
                <TouchableOpacity
                  onPress={handlePremiumPress}
                  className="flex-row items-center justify-between"
                  activeOpacity={0.7}
                >
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={24} color="#FFD700" />
                    <Text className="text-heading-2 text-text-primary ml-3">
                      Upgrade to Premium
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#8E8E93" />
                </TouchableOpacity>
              </Card>
            </MotiView>
          )}

          {/* Alarm Behavior */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 200 }}
          >
            <Card variant="elevated" style={{ marginBottom: 16 }}>
              <Text className="text-caption text-text-secondary mb-4">ALARM BEHAVIOR</Text>
              
              <View className="mb-4">
                <Text className="text-body-main text-text-secondary mb-2">
                  Default Difficulty
                </Text>
                <View className="flex-row gap-2">
                  {Object.values(TaskDifficulty).map((diff) => (
                    <TouchableOpacity
                      key={diff}
                      onPress={() => handleDifficultyChange(diff)}
                      className={`
                        flex-1 py-2 rounded-input items-center
                        ${preferences.defaultDifficulty === diff ? 'bg-action-red' : 'bg-surface-card'}
                      `}
                      activeOpacity={0.7}
                    >
                      <Text className={`text-body-main font-semibold ${preferences.defaultDifficulty === diff ? 'text-white' : 'text-text-primary'}`}>
                        {diff.charAt(0).toUpperCase() + diff.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View className="flex-row items-center justify-between py-2">
                <Text className="text-body-main text-text-primary">
                  Snooze Enabled
                </Text>
                <Toggle
                  value={preferences.snoozeEnabled}
                  onValueChange={(value) => updatePreferences({ snoozeEnabled: value })}
                />
              </View>

              <View className="flex-row items-center justify-between py-2">
                <Text className="text-body-main text-text-primary">
                  Vibration
                </Text>
                <Toggle
                  value={preferences.vibrationEnabled}
                  onValueChange={(value) => updatePreferences({ vibrationEnabled: value })}
                />
              </View>
            </Card>
          </MotiView>

          {/* About */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 300 }}
          >
            <Card variant="elevated">
              <Text className="text-caption text-text-secondary mb-4">ABOUT</Text>
              <Text className="text-body-main text-text-primary mb-2">
                WakeForge v1.0.0
              </Text>
              <Text className="text-body-main text-text-secondary">
                Wake up on time, every time.
              </Text>
            </Card>
          </MotiView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

