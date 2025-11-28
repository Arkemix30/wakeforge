import React from 'react';
import { TextInput, Text, View, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, style, ...props }: InputProps) {
  return (
    <View className="mb-4">
      {label && (
        <Text className="text-caption text-text-secondary mb-2">
          {label}
        </Text>
      )}
      <TextInput
        className={`
          bg-surface-elevated rounded-input px-4 py-3
          text-body-main text-text-primary
          border ${error ? 'border-error' : 'border-text-tertiary'}
        `}
        placeholderTextColor="#8E8E93"
        style={style}
        {...props}
      />
      {error && (
        <Text className="text-caption text-error mt-1">
          {error}
        </Text>
      )}
    </View>
  );
}

