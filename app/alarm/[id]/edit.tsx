import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { useAlarmStore } from '@/store/alarmStore';
import { usePreferencesStore } from '@/store/preferencesStore';
import { formatRepeatPattern } from '@/utils/alarm';
import { Alarm, TaskType, TaskDifficulty } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scheduleAlarmNotification, cancelAlarmNotification } from '@/lib/notifications';
import { parse } from 'date-fns';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TASKS = [
  { type: TaskType.MATH, label: 'Math Challenge', icon: 'calculator', description: 'Solve arithmetic problems' },
  { type: TaskType.PUZZLE, label: 'Puzzle', icon: 'grid', description: 'Solve a sliding tile puzzle' },
  { type: TaskType.SHAKE, label: 'Shake to Wake', icon: 'fitness', description: 'Shake your device' },
];

export default function EditAlarmScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { alarms, updateAlarm, deleteAlarm } = useAlarmStore();
  const { preferences } = usePreferencesStore();
  
  const alarm = alarms.find((a) => a.id === id);
  
  const [time, setTime] = useState<Date>(() => {
    if (alarm) {
      const [hours, minutes] = alarm.time.split(':').map(Number);
      const date = new Date();
      date.setHours(hours, minutes, 0, 0);
      return date;
    }
    return new Date();
  });
  const [repeatDays, setRepeatDays] = useState<number[]>(alarm?.repeatPattern || []);
  const [selectedTask, setSelectedTask] = useState<TaskType | null>(alarm?.taskType || null);
  const [difficulty, setDifficulty] = useState<TaskDifficulty>(alarm?.difficulty || TaskDifficulty.MEDIUM);
  const [label, setLabel] = useState(alarm?.label || '');
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    if (!alarm) {
      router.back();
    }
  }, [alarm]);

  if (!alarm) {
    return null;
  }

  const toggleDay = (day: number) => {
    setRepeatDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    if (!selectedTask || repeatDays.length === 0) return;

    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const alarmTime = `${hours}:${minutes}`;

    const updatedAlarm: Alarm = {
      ...alarm,
      time: alarmTime,
      repeatPattern: repeatDays.sort(),
      taskType: selectedTask,
      difficulty: difficulty,
      label: label || `Alarm ${alarmTime}`,
      updatedAt: Date.now(),
    };

    try {
      await cancelAlarmNotification(alarm.id);
      await updateAlarm(updatedAlarm);
      if (updatedAlarm.enabled) {
        await scheduleAlarmNotification(updatedAlarm);
      }
      router.back();
    } catch (error) {
      console.error('Error updating alarm:', error);
    }
  };

  const handleDelete = async () => {
    await cancelAlarmNotification(alarm.id);
    await deleteAlarm(alarm.id);
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <View className="flex-row items-center justify-between px-screen-padding py-4 border-b border-surface-elevated">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-heading-1 text-text-primary font-bold">
          Edit Alarm
        </Text>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={24} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-screen-padding">
        <View className="py-8">
          {/* Time */}
          <View className="mb-8">
            <Text className="text-body-main text-text-secondary mb-4">Time</Text>
            <TouchableOpacity
              onPress={() => setShowTimePicker(true)}
              className="bg-surface-elevated rounded-card p-8 items-center"
            >
              <Text className="text-display-huge text-text-primary font-medium">
                {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
              </Text>
            </TouchableOpacity>
            {showTimePicker && (
              <DateTimePicker
                value={time}
                mode="time"
                is24Hour={false}
                onChange={(event, selectedTime) => {
                  setShowTimePicker(Platform.OS === 'ios');
                  if (selectedTime) {
                    setTime(selectedTime);
                  }
                }}
                display="spinner"
              />
            )}
          </View>

          {/* Repeat */}
          <View className="mb-8">
            <Text className="text-body-main text-text-secondary mb-4">Repeat</Text>
            <View className="flex-row flex-wrap">
              {WEEKDAYS.map((day, index) => {
                const isSelected = repeatDays.includes(index);
                return (
                  <TouchableOpacity
                    key={day}
                    onPress={() => toggleDay(index)}
                    className={`
                      w-16 h-16 rounded-full items-center justify-center m-2
                      ${isSelected ? 'bg-action-red' : 'bg-surface-elevated'}
                    `}
                    activeOpacity={0.7}
                  >
                    <Text className={`text-body-main font-semibold ${isSelected ? 'text-white' : 'text-text-primary'}`}>
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Task */}
          <View className="mb-8">
            <Text className="text-body-main text-text-secondary mb-4">Task</Text>
            {TASKS.map((task) => {
              const isSelected = selectedTask === task.type;
              return (
                <TouchableOpacity
                  key={task.type}
                  onPress={() => setSelectedTask(task.type)}
                  className={`
                    mb-4 rounded-card p-card-padding
                    ${isSelected ? 'bg-action-red border-2 border-action-red' : 'bg-surface-elevated border-2 border-transparent'}
                  `}
                  activeOpacity={0.7}
                >
                  <View className="flex-row items-center">
                    <Ionicons
                      name={task.icon as any}
                      size={32}
                      color={isSelected ? '#FFFFFF' : '#FF2D35'}
                    />
                    <View className="ml-4 flex-1">
                      <Text className={`text-heading-2 font-semibold ${isSelected ? 'text-white' : 'text-text-primary'}`}>
                        {task.label}
                      </Text>
                      <Text className={`text-body-main ${isSelected ? 'text-white opacity-80' : 'text-text-secondary'}`}>
                        {task.description}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Difficulty */}
          {selectedTask && (
            <View className="mb-8">
              <Text className="text-body-main text-text-secondary mb-4">Difficulty</Text>
              <View className="flex-row gap-3">
                {Object.values(TaskDifficulty).map((diff) => (
                  <TouchableOpacity
                    key={diff}
                    onPress={() => setDifficulty(diff)}
                    className={`
                      flex-1 py-3 rounded-input items-center
                      ${difficulty === diff ? 'bg-action-red' : 'bg-surface-elevated'}
                    `}
                    activeOpacity={0.7}
                  >
                    <Text className={`text-body-main font-semibold ${difficulty === diff ? 'text-white' : 'text-text-primary'}`}>
                      {diff.charAt(0).toUpperCase() + diff.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <Button
            title="Save Changes"
            variant="primary"
            onPress={handleSave}
            disabled={!selectedTask || repeatDays.length === 0}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

