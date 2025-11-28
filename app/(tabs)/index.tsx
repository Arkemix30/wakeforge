import React, { useEffect } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useAlarmStore } from '@/store/alarmStore';
import { AnimatedCard } from '@/components/animated/AnimatedCard';
import { Toggle } from '@/components/ui/Toggle';
import { formatAlarmTime, formatRepeatPattern } from '@/utils/alarm';
import { TaskType } from '@/types';

const TASK_ICONS: Record<TaskType, string> = {
  [TaskType.MATH]: 'calculator',
  [TaskType.PUZZLE]: 'grid',
  [TaskType.SHAKE]: 'fitness',
};

export default function AlarmListScreen() {
  const { alarms, isLoading, fetchAlarms, toggleAlarm } = useAlarmStore();

  useEffect(() => {
    fetchAlarms();
  }, []);

  const handleCreateAlarm = () => {
    router.push('/alarm/create');
  };

  const handleEditAlarm = (alarmId: string) => {
    router.push(`/alarm/${alarmId}/edit`);
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-app-bg">
        <View className="flex-1 items-center justify-center">
          <Text className="text-body-main text-text-secondary">Loading alarms...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (alarms.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-app-bg">
        <View className="flex-1 items-center justify-center px-screen-padding">
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 400 }}
            className="items-center mb-8"
          >
            <Ionicons name="alarm-outline" size={80} color="#8E8E93" />
            <Text className="text-heading-1 text-text-primary text-center mt-6 mb-2">
              No Alarms Yet
            </Text>
            <Text className="text-body-main text-text-secondary text-center">
              Create your first alarm to start waking up on time.
            </Text>
          </MotiView>
          
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 200 }}
          >
            <TouchableOpacity
              onPress={handleCreateAlarm}
              className="bg-action-red rounded-button px-8 py-4"
              activeOpacity={0.8}
            >
              <Text className="text-body-main text-white font-semibold">
                Create Alarm
              </Text>
            </TouchableOpacity>
          </MotiView>
        </View>
        
        <TouchableOpacity
          onPress={handleCreateAlarm}
          className="absolute bottom-8 right-8 w-16 h-16 bg-action-red rounded-full items-center justify-center shadow-lg"
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>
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
              Alarms
            </Text>
          </MotiView>

          {alarms.map((alarm, index) => (
            <AnimatedCard
              key={alarm.id}
              variant="elevated"
              index={index}
              style={{ marginBottom: 12 }}
            >
              <TouchableOpacity
                onPress={() => handleEditAlarm(alarm.id)}
                activeOpacity={0.7}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <View className="flex-row items-center mb-2">
                      <Text className="text-display-huge text-text-primary font-medium mr-3">
                        {formatAlarmTime(alarm.time)}
                      </Text>
                      <Ionicons
                        name={TASK_ICONS[alarm.taskType] as any}
                        size={24}
                        color="#FF2D35"
                      />
                    </View>
                    {alarm.label && (
                      <Text className="text-heading-2 text-text-primary mb-1">
                        {alarm.label}
                      </Text>
                    )}
                    <Text className="text-body-main text-text-secondary">
                      {formatRepeatPattern(alarm.repeatPattern)}
                    </Text>
                  </View>
                  <Toggle
                    value={alarm.enabled}
                    onValueChange={() => toggleAlarm(alarm.id)}
                  />
                </View>
              </TouchableOpacity>
            </AnimatedCard>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={handleCreateAlarm}
        className="absolute bottom-8 right-8 w-16 h-16 bg-action-red rounded-full items-center justify-center shadow-lg"
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
