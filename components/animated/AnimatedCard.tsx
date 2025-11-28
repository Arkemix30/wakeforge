import React from 'react';
import { ViewProps } from 'react-native';
import { MotiView } from 'moti';
import { Card } from '../ui/Card';

interface AnimatedCardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated';
  delay?: number;
  index?: number;
}

export function AnimatedCard({ 
  children, 
  variant = 'default',
  delay = 0,
  index = 0,
  ...props 
}: AnimatedCardProps) {
  return (
    <Card
      variant={variant}
      animated
      delay={delay + index * 50}
      {...props}
    >
      {children}
    </Card>
  );
}

