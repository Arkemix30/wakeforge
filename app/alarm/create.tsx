import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { MotiView } from 'moti';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAlarmStore } from '@/store/alarmStore';
import { usePreferencesStore } from '@/store/preferencesStore';
import { generateAlarmId, formatRepeatPattern } from '@/utils/alarm';
import { Alarm, TaskType, TaskDifficulty } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scheduleAlarmNotification } from '@/lib/notifications';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TASKS = [
  { type: TaskType.MATH, label: 'Math Challenge', icon: 'calculator', description: 'Solve arithmetic problems' },
  { type: TaskType.PUZZLE, label: 'Puzzle', icon: 'grid', description: 'Solve a sliding tile puzzle' },
  { type: TaskType.SHAKE, label: 'Shake to Wake', icon: 'fitness', description: 'Shake your device' },
];

export default function CreateAlarmScreen() {
  const [step, setStep] = useState(1); // 1: time, 2: repeat, 3: task
  const [time, setTime] = useState(new Date());
  const [repeatDays, setRepeatDays] = useState<number[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskType | null>(null);
  const [difficulty, setDifficulty] = useState<TaskDifficulty>(TaskDifficulty.MEDIUM);
  const [label, setLabel] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  
  const { addAlarm } = useAlarmStore();
  const { preferences } = usePreferencesStore();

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

    const alarm: Alarm = {
      id: generateAlarmId(),
      time: alarmTime,
      repeatPattern: repeatDays.sort(),
      taskType: selectedTask,
      difficulty: difficulty,
      sound: preferences.defaultSound,
      label: label || `Alarm ${alarmTime}`,
      enabled: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    try {
      await addAlarm(alarm);
      await scheduleAlarmNotification(alarm);
      router.back();
    } catch (error) {
      console.error('Error creating alarm:', error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-app-bg">
      <View className="flex-row items-center justify-between px-screen-padding py-4 border-b border-surface-elevated">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-heading-1 text-text-primary font-bold">
          {step === 1 ? 'Set Time' : step === 2 ? 'Repeat' : 'Task'}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView className="flex-1 px-screen-padding">
        {step === 1 && (
          <View className="py-8">
            <MotiView
              from={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'timing', duration: 300 }}
              className="items-center mb-8"
            >
              <TouchableOpacity
                onPress={() => setShowTimePicker(true)}
                className="bg-surface-elevated rounded-card p-8"
              >
                <Text className="text-display-huge text-text-primary font-medium text-center">
                  {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                </Text>
              </TouchableOpacity>
            </MotiView>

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

            <Button
              title="Continue"
              variant="primary"
              onPress={() => setStep(2)}
            />
          </View>
        )}

        {step === 2 && (
          <View className="py-8">
            <Text className="text-body-main text-text-secondary mb-6 text-center">
              Select the days this alarm should ring
            </Text>
            
            <View className="flex-row flex-wrap justify-center mb-8">
              {WEEKDAYS.map((day, index) => {
                const isSelected = repeatDays.includes(index);
                return (
                  <MotiView
                    key={day}
                    from={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', delay: index * 50 }}
                  >
                    <TouchableOpacity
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
                  </MotiView>
                );
              })}
            </View>

            <View className="flex-row gap-3">
              <Button
                title="Back"
                variant="secondary"
                onPress={() => setStep(1)}
                style={{ flex: 1 }}
              />
              <Button
                title="Next"
                variant="primary"
                onPress={() => setStep(3)}
                disabled={repeatDays.length === 0}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}

        {step === 3 && (
          <View className="py-8">
            <Text className="text-body-main text-text-secondary mb-6 text-center">
              Choose a task to complete
            </Text>

            {TASKS.map((task, index) => {
              const isSelected = selectedTask === task.type;
              return (
                <MotiView
                  key={task.type}
                  from={{ opacity: 0, translateX: -20 }}
                  animate={{ opacity: 1, translateX: 0 }}
                  transition={{ type: 'timing', duration: 300, delay: index * 100 }}
                >
                  <TouchableOpacity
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
                </MotiView>
              );
            })}

            {selectedTask && (
              <View className="mt-6">
                <Text className="text-body-main text-text-secondary mb-4">
                  Difficulty: {difficulty}
                </Text>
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

            <View className="flex-row gap-3 mt-8">
              <Button
                title="Back"
                variant="secondary"
                onPress={() => setStep(2)}
                style={{ flex: 1 }}
              />
              <Button
                title="Save Alarm"
                variant="primary"
                onPress={handleSave}
                disabled={!selectedTask}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

