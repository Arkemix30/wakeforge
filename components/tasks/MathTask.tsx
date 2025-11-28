import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TaskDifficulty } from '@/types';
import { MotiView } from 'moti';

interface MathTaskProps {
  difficulty: TaskDifficulty;
  onComplete: () => void;
  onError?: () => void;
}

function generateMathProblem(difficulty: TaskDifficulty): { question: string; answer: number } {
  let num1: number, num2: number;
  
  switch (difficulty) {
    case TaskDifficulty.EASY:
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      break;
    case TaskDifficulty.MEDIUM:
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      break;
    case TaskDifficulty.HARD:
      num1 = Math.floor(Math.random() * 50) + 10;
      num2 = Math.floor(Math.random() * 50) + 10;
      break;
  }
  
  return {
    question: `${num1} × ${num2} = ?`,
    answer: num1 * num2,
  };
}

export function MathTask({ difficulty, onComplete, onError }: MathTaskProps) {
  const [problem, setProblem] = useState(() => generateMathProblem(difficulty));
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleNumberPress = useCallback((num: string) => {
    setInput((prev) => prev + num);
    setError(false);
  }, []);

  const handleClear = useCallback(() => {
    setInput('');
    setError(false);
  }, []);

  const handleSubmit = useCallback(() => {
    const answer = parseInt(input, 10);
    if (answer === problem.answer) {
      onComplete();
    } else {
      setError(true);
      setInput('');
      if (onError) onError();
      // Generate new problem
      setTimeout(() => {
        setProblem(generateMathProblem(difficulty));
      }, 500);
    }
  }, [input, problem.answer, onComplete, onError, difficulty]);

  const NumberButton = ({ value }: { value: string }) => (
    <TouchableOpacity
      onPress={() => handleNumberPress(value)}
      className="bg-surface-elevated rounded-input flex-1 aspect-square items-center justify-center mx-1"
      activeOpacity={0.7}
    >
      <Text className="text-heading-1 text-text-primary font-semibold">{value}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="items-center">
      <MotiView
        from={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'timing', duration: 300 }}
      >
        <Text className="text-display-huge text-text-primary font-medium text-center mb-8">
          {problem.question}
        </Text>
      </MotiView>

      <View className="w-full mb-6">
        <View className="bg-surface-elevated rounded-input px-4 py-4 mb-2">
          <Text className="text-heading-1 text-text-primary text-center font-semibold">
            {input || '0'}
          </Text>
        </View>
        
        {error && (
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 200 }}
          >
            <Text className="text-body-main text-error text-center">
              Incorrect! Try again.
            </Text>
          </MotiView>
        )}
      </View>

      <View className="w-full">
        <View className="flex-row mb-2">
          <NumberButton value="1" />
          <NumberButton value="2" />
          <NumberButton value="3" />
        </View>
        <View className="flex-row mb-2">
          <NumberButton value="4" />
          <NumberButton value="5" />
          <NumberButton value="6" />
        </View>
        <View className="flex-row mb-2">
          <NumberButton value="7" />
          <NumberButton value="8" />
          <NumberButton value="9" />
        </View>
        <View className="flex-row">
          <TouchableOpacity
            onPress={handleClear}
            className="bg-surface-elevated rounded-input flex-1 aspect-square items-center justify-center mx-1"
            activeOpacity={0.7}
          >
            <Text className="text-heading-2 text-text-secondary">Clear</Text>
          </TouchableOpacity>
          <NumberButton value="0" />
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!input}
            className="bg-action-red rounded-input flex-1 aspect-square items-center justify-center mx-1 disabled:opacity-50"
            activeOpacity={0.7}
          >
            <Text className="text-heading-2 text-white font-semibold">✓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

