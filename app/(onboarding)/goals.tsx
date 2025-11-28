import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Button } from '@/components/ui/Button';
import { usePreferencesStore } from '@/store/preferencesStore';
import { Ionicons } from '@expo/vector-icons';

const GOALS = [
  { id: 'stop-snoozing', label: 'Stop Snoozing', icon: 'alarm-outline' },
  { id: 'wake-early', label: 'Wake Up Earlier', icon: 'sunny-outline' },
  { id: 'consistency', label: 'Build Consistency', icon: 'calendar-outline' },
  { id: 'productivity', label: 'Improve Productivity', icon: 'flash-outline' },
];

export default function GoalsScreen() {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const { updateOnboarding } = usePreferencesStore();

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((id) => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleContinue = async () => {
    if (selectedGoals.length === 0) {
      return;
    }

    await updateOnboarding({
      completed: true,
      goals: selectedGoals,
    });

    router.replace('/(tabs)');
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
              Why do you want to{'\n'}wake up on time?
            </Text>
            <Text className="text-body-main text-text-secondary text-center">
              Select one or more goals to personalize your experience.
            </Text>
          </MotiView>

          <View className="mb-8">
            {GOALS.map((goal, index) => {
              const isSelected = selectedGoals.includes(goal.id);
              return (
                <MotiView
                  key={goal.id}
                  from={{ opacity: 0, translateX: -20 }}
                  animate={{ opacity: 1, translateX: 0 }}
                  transition={{ type: 'timing', duration: 300, delay: index * 100 }}
                >
                  <TouchableOpacity
                    onPress={() => toggleGoal(goal.id)}
                    className={`
                      bg-surface-elevated rounded-card p-card-padding mb-3
                      flex-row items-center justify-between
                      ${isSelected ? 'border-2 border-action-red' : 'border-2 border-transparent'}
                    `}
                    activeOpacity={0.7}
                  >
                    <View className="flex-row items-center flex-1">
                      <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${isSelected ? 'bg-action-red' : 'bg-surface-card'}`}>
                        <Ionicons
                          name={goal.icon as any}
                          size={24}
                          color={isSelected ? '#FFFFFF' : '#8E8E93'}
                        />
                      </View>
                      <Text className="text-heading-2 text-text-primary">
                        {goal.label}
                      </Text>
                    </View>
                    {isSelected && (
                      <MotiView
                        from={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', damping: 15 }}
                      >
                        <Ionicons name="checkmark-circle" size={24} color="#FF2D35" />
                      </MotiView>
                    )}
                  </TouchableOpacity>
                </MotiView>
              );
            })}
          </View>

          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 500 }}
          >
            <Button
              title="Continue"
              variant="primary"
              onPress={handleContinue}
              disabled={selectedGoals.length === 0}
            />
          </MotiView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

