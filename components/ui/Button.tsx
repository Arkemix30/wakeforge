import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { MotiView } from 'moti';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  onPress,
  title,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  
  return (
    <MotiView
      from={{ scale: 1 }}
      animate={{ scale: disabled || loading ? 1 : 1 }}
      transition={{ type: 'timing', duration: 100 }}
    >
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        className={`
          rounded-button px-6 py-4 items-center justify-center
          ${isPrimary ? 'bg-action-red' : 'bg-surface-elevated border border-text-tertiary'}
          ${disabled || loading ? 'opacity-50' : ''}
        `}
        style={style}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text
            className={`
              text-body-main font-semibold
              ${isPrimary ? 'text-white' : 'text-text-primary'}
            `}
            style={textStyle}
          >
            {title}
          </Text>
        )}
      </TouchableOpacity>
    </MotiView>
  );
}

