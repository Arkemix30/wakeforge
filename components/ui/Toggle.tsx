import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { MotiView } from 'moti';

interface ToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ value, onValueChange, disabled = false }: ToggleProps) {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(value ? 20 : 0);

  React.useEffect(() => {
    translateX.value = withSpring(value ? 20 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [value]);

  const handlePress = () => {
    if (disabled) return;
    
    scale.value = withTiming(0.9, { duration: 100 }, () => {
      scale.value = withSpring(1);
    });
    
    onValueChange(!value);
  };

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Animated.View style={animatedContainerStyle}>
        <MotiView
          animate={{
            backgroundColor: value ? '#FF3B30' : '#39393D',
          }}
          transition={{ type: 'timing', duration: 200 }}
          className="w-12 h-7 rounded-full justify-center px-1"
        >
          <Animated.View
            style={animatedThumbStyle}
            className="w-5 h-5 bg-white rounded-full"
          />
        </MotiView>
      </Animated.View>
    </TouchableOpacity>
  );
}

