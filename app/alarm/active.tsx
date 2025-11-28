import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, BackHandler } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAlarmStore } from '@/store/alarmStore';
import { PulsingBackground } from '@/components/animated/PulsingBackground';
import { MathTask } from '@/components/tasks/MathTask';
import { PuzzleTask } from '@/components/tasks/PuzzleTask';
import { ShakeTask } from '@/components/tasks/ShakeTask';
import { TaskType } from '@/types';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import * as SystemUI from 'expo-system-ui';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { createStreak } from '@/lib/database';
import { generateAlarmId } from '@/utils/alarm';
import { format } from 'date-fns';

export default function ActiveAlarmScreen() {
  const { alarmId } = useLocalSearchParams<{ alarmId: string }>();
  const { alarms, setActiveAlarm } = useAlarmStore();
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const alarm = alarms.find((a) => a.id === alarmId);
  
  const shakeRotation = useSharedValue(0);

  useEffect(() => {
    if (!alarm) {
      router.replace('/(tabs)');
      return;
    }

    setActiveAlarm(alarm.id);
    
    // Set maximum brightness
    SystemUI.setBackgroundColorAsync('#000000');
    
    // Prevent back button
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      return true; // Prevent default behavior
    });

    // Start alarm sound and vibration
    startAlarm();

    return () => {
      backHandler.remove();
      stopAlarm();
      setActiveAlarm(null);
    };
  }, [alarm]);

  const startAlarm = async () => {
    try {
      // Continuous vibration
      const vibrate = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setTimeout(vibrate, 500);
      };
      vibrate();

      // Play alarm sound (using system sound for now)
      // In production, you'd load a custom sound file
      const { sound: alarmSound } = await Audio.Sound.createAsync(
        { uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
        { shouldPlay: true, isLooping: true }
      );
      setSound(alarmSound);
    } catch (error) {
      console.error('Error starting alarm:', error);
    }
  };

  const stopAlarm = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }
    } catch (error) {
      console.error('Error stopping alarm:', error);
    }
  };

  const handleTaskComplete = async () => {
    await stopAlarm();
    
    if (alarm) {
      // Create streak record
      const today = format(new Date(), 'yyyy-MM-dd');
      await createStreak({
        id: generateAlarmId(),
        date: today,
        completed: true,
        taskType: alarm.taskType,
        alarmId: alarm.id,
        completedAt: Date.now(),
      });
    }

    router.replace('/(tabs)');
  };

  useEffect(() => {
    shakeRotation.value = withRepeat(
      withTiming(10, {
        duration: 200,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${shakeRotation.value}deg` }],
  }));

  if (!alarm) {
    return null;
  }

  const renderTask = () => {
    switch (alarm.taskType) {
      case TaskType.MATH:
        return <MathTask difficulty={alarm.difficulty} onComplete={handleTaskComplete} />;
      case TaskType.PUZZLE:
        return <PuzzleTask difficulty={alarm.difficulty} onComplete={handleTaskComplete} />;
      case TaskType.SHAKE:
        return <ShakeTask difficulty={alarm.difficulty} onComplete={handleTaskComplete} />;
      default:
        return null;
    }
  };

  return (
    <PulsingBackground>
      <SafeAreaView className="flex-1 bg-app-bg">
        <View className="flex-1 items-center justify-center px-screen-padding">
          <Animated.View style={shakeStyle} className="mb-8">
            <Ionicons name="alarm" size={64} color="#FF2D35" />
          </Animated.View>

          <Text className="text-display-huge text-text-primary font-medium text-center mb-4">
            {format(new Date(), 'HH:mm')}
          </Text>

          <Text className="text-heading-2 text-text-secondary text-center mb-8">
            Complete the task to stop the alarm
          </Text>

          <View className="w-full">
            {renderTask()}
          </View>
        </View>
      </SafeAreaView>
    </PulsingBackground>
  );
}

