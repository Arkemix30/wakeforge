import React from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface PulsingBackgroundProps {
  children: React.ReactNode;
  color?: string;
}

export function PulsingBackground({ 
  children, 
  color = '#FF2D35' 
}: PulsingBackgroundProps) {
  const opacity = useSharedValue(0.3);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.6, {
        duration: 1500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    scale.value = withRepeat(
      withTiming(1.1, {
        duration: 1500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="absolute inset-0 bg-app-bg">
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: -100,
            left: -100,
            right: -100,
            bottom: -100,
            backgroundColor: color,
            borderRadius: 9999,
          },
          animatedStyle,
        ]}
      />
      {children}
    </View>
  );
}

