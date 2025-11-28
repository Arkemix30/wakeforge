import React from 'react';
import { View, ViewProps } from 'react-native';
import { MotiView } from 'moti';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated';
  animated?: boolean;
  delay?: number;
}

export function Card({ 
  children, 
  variant = 'default', 
  animated = false,
  delay = 0,
  style,
  ...props 
}: CardProps) {
  const baseClasses = `
    rounded-card p-card-padding
    ${variant === 'elevated' ? 'bg-surface-elevated' : 'bg-surface-card'}
  `;

  if (animated) {
    return (
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 300, delay }}
        className={baseClasses}
        style={style}
        {...props}
      >
        {children}
      </MotiView>
    );
  }

  return (
    <View className={baseClasses} style={style} {...props}>
      {children}
    </View>
  );
}

