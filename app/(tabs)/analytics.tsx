import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/components/animated/ProgressRing';
import { getStreaksByDateRange } from '@/lib/database';
import { Streak } from '@/types';
import { calculateCurrentStreak, calculateLongestStreak, calculateCompletionRate } from '@/utils/streak';
import { format, subDays, startOfDay } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

export default function AnalyticsScreen() {
  const [streaks, setStreaks] = useState<Streak[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStreaks();
  }, []);

  const loadStreaks = async () => {
    setIsLoading(true);
    try {
      const endDate = format(new Date(), 'yyyy-MM-dd');
      const startDate = format(subDays(new Date(), 30), 'yyyy-MM-dd');
      const data = await getStreaksByDateRange(startDate, endDate);
      setStreaks(data);
    } catch (error) {
      console.error('Error loading streaks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStreak = calculateCurrentStreak(streaks);
  const longestStreak = calculateLongestStreak(streaks);
  const completionRate = calculateCompletionRate(streaks);

  const getMotivationalMessage = () => {
    if (currentStreak === 0) {
      return "Start your streak today!";
    } else if (currentStreak < 7) {
      return "Keep it up!";
    } else if (currentStreak < 30) {
      return "You're on fire!";
    } else {
      return "Incredible consistency!";
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-app-bg">
        <View className="flex-1 items-center justify-center">
          <Text className="text-body-main text-text-secondary">Loading analytics...</Text>
        </View>
      </SafeAreaView>
    );
  }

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
              Analytics
            </Text>
          </MotiView>

          {/* Current Streak */}
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 100 }}
          >
            <Card variant="elevated" style={{ marginBottom: 16, alignItems: 'center' }}>
              <ProgressRing
                progress={Math.min((currentStreak / 30) * 100, 100)}
                size={150}
                strokeWidth={10}
                color="#FF2D35"
                backgroundColor="#39393D"
                showLabel
                label={currentStreak.toString()}
              />
              <Text className="text-heading-2 text-text-primary mt-4 mb-2">
                Current Streak
              </Text>
              <Text className="text-body-main text-text-secondary text-center">
                {getMotivationalMessage()}
              </Text>
            </Card>
          </MotiView>

          {/* Stats Grid */}
          <View className="flex-row gap-3 mb-4">
            <MotiView
              from={{ opacity: 0, translateX: -20 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 400, delay: 200 }}
              style={{ flex: 1 }}
            >
              <Card variant="elevated">
                <View className="items-center">
                  <Ionicons name="trophy" size={32} color="#FFD700" />
                  <Text className="text-display-huge text-text-primary font-medium mt-2">
                    {longestStreak}
                  </Text>
                  <Text className="text-caption text-text-secondary mt-1">
                    LONGEST STREAK
                  </Text>
                </View>
              </Card>
            </MotiView>

            <MotiView
              from={{ opacity: 0, translateX: 20 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 400, delay: 300 }}
              style={{ flex: 1 }}
            >
              <Card variant="elevated">
                <View className="items-center">
                  <Ionicons name="checkmark-circle" size={32} color="#00C853" />
                  <Text className="text-display-huge text-text-primary font-medium mt-2">
                    {completionRate}%
                  </Text>
                  <Text className="text-caption text-text-secondary mt-1">
                    COMPLETION RATE
                  </Text>
                </View>
              </Card>
            </MotiView>
          </View>

          {/* Recent Activity */}
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 400 }}
          >
            <Card variant="elevated">
              <Text className="text-heading-2 text-text-primary mb-4">
                Recent Activity
              </Text>
              {streaks.slice(0, 7).map((streak, index) => (
                <View
                  key={streak.id}
                  className="flex-row items-center justify-between py-2 border-b border-surface-card last:border-0"
                >
                  <View className="flex-row items-center">
                    <Ionicons
                      name={streak.completed ? 'checkmark-circle' : 'close-circle'}
                      size={20}
                      color={streak.completed ? '#00C853' : '#FF3B30'}
                    />
                    <Text className="text-body-main text-text-primary ml-3">
                      {format(new Date(streak.date), 'MMM d')}
                    </Text>
                  </View>
                  <Text className="text-body-main text-text-secondary">
                    {streak.completed ? 'Completed' : 'Missed'}
                  </Text>
                </View>
              ))}
              {streaks.length === 0 && (
                <Text className="text-body-main text-text-secondary text-center py-4">
                  No activity yet. Complete your first alarm to start tracking!
                </Text>
              )}
            </Card>
          </MotiView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

