import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { TaskDifficulty } from '@/types';
import * as Haptics from 'expo-haptics';
import { ProgressRing } from '../animated/ProgressRing';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

interface ShakeTaskProps {
  difficulty: TaskDifficulty;
  onComplete: () => void;
}

function getTargetShakes(difficulty: TaskDifficulty): number {
  switch (difficulty) {
    case TaskDifficulty.EASY:
      return 20;
    case TaskDifficulty.MEDIUM:
      return 40;
    case TaskDifficulty.HARD:
      return 60;
  }
}

export function ShakeTask({ difficulty, onComplete }: ShakeTaskProps) {
  const [shakeCount, setShakeCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const targetShakes = getTargetShakes(difficulty);
  const progress = (shakeCount / targetShakes) * 100;
  
  const shakeIntensity = useSharedValue(0);
  const lastShakeTime = React.useRef(0);
  const lastAcceleration = React.useRef({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    let subscription: any;
    
    const startAccelerometer = async () => {
      const isAvailable = await Accelerometer.isAvailableAsync();
      if (!isAvailable) {
        console.warn('Accelerometer not available');
        return;
      }
      
      Accelerometer.setUpdateInterval(100);
      subscription = Accelerometer.addListener(({ x, y, z }) => {
        const now = Date.now();
        const deltaTime = now - lastShakeTime.current;
        
        // Calculate acceleration change
        const deltaX = Math.abs(x - lastAcceleration.current.x);
        const deltaY = Math.abs(y - lastAcceleration.current.y);
        const deltaZ = Math.abs(z - lastAcceleration.current.z);
        const acceleration = Math.sqrt(deltaX ** 2 + deltaY ** 2 + deltaZ ** 2);
        
        // Detect shake (acceleration > threshold and time since last shake > 200ms)
        if (acceleration > 1.5 && deltaTime > 200) {
          lastShakeTime.current = now;
          setShakeCount((prev) => {
            const newCount = prev + 1;
            if (newCount >= targetShakes) {
              setTimeout(() => onComplete(), 300);
            }
            return newCount;
          });
          
          // Haptic feedback
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          
          // Animate intensity
          shakeIntensity.value = withSpring(1, { damping: 10 }, () => {
            shakeIntensity.value = withSpring(0);
          });
        }
        
        lastAcceleration.current = { x, y, z };
      });
      
      setIsActive(true);
    };
    
    startAccelerometer();
    
    return () => {
      if (subscription) {
        subscription.remove();
      }
      setIsActive(false);
    };
  }, [difficulty, targetShakes, onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: 1 + shakeIntensity.value * 0.2 },
      { rotate: `${shakeIntensity.value * 10}deg` },
    ],
  }));

  return (
    <View className="items-center">
      <Animated.View style={animatedStyle} className="mb-8">
        <Text className="text-display-huge text-text-primary font-medium text-center">
          SHAKE IT!
        </Text>
      </Animated.View>
      
      <ProgressRing
        progress={progress}
        size={200}
        strokeWidth={12}
        color="#FF2D35"
        backgroundColor="#39393D"
        showLabel
        label={`${shakeCount}/${targetShakes}`}
      />
      
      <View className="mt-8 items-center">
        <Text className="text-heading-2 text-text-primary mb-2">
          {shakeCount} / {targetShakes}
        </Text>
        <Text className="text-body-main text-text-secondary text-center">
          Shake your device to complete the task
        </Text>
      </View>
      
      {!isActive && (
        <View className="mt-4">
          <Text className="text-body-main text-error text-center">
            Waiting for accelerometer...
          </Text>
        </View>
      )}
    </View>
  );
}

