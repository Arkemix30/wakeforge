import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { TaskDifficulty } from '@/types';
import { MotiView } from 'moti';

interface PuzzleTaskProps {
  difficulty: TaskDifficulty;
  onComplete: () => void;
}

const PUZZLE_SIZE = 3;
const EMPTY_TILE = PUZZLE_SIZE * PUZZLE_SIZE - 1;

function createSolvedPuzzle(): number[] {
  return Array.from({ length: PUZZLE_SIZE * PUZZLE_SIZE }, (_, i) => i);
}

function shufflePuzzle(puzzle: number[], difficulty: TaskDifficulty): number[] {
  const shuffled = [...puzzle];
  let shuffleCount: number;
  
  switch (difficulty) {
    case TaskDifficulty.EASY:
      shuffleCount = 10;
      break;
    case TaskDifficulty.MEDIUM:
      shuffleCount = 30;
      break;
    case TaskDifficulty.HARD:
      shuffleCount = 50;
      break;
  }
  
  for (let i = 0; i < shuffleCount; i++) {
    const emptyIndex = shuffled.indexOf(EMPTY_TILE);
    const possibleMoves = getPossibleMoves(emptyIndex);
    if (possibleMoves.length > 0) {
      const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
      [shuffled[emptyIndex], shuffled[randomMove]] = [shuffled[randomMove], shuffled[emptyIndex]];
    }
  }
  
  return shuffled;
}

function getPossibleMoves(emptyIndex: number): number[] {
  const moves: number[] = [];
  const row = Math.floor(emptyIndex / PUZZLE_SIZE);
  const col = emptyIndex % PUZZLE_SIZE;
  
  if (row > 0) moves.push(emptyIndex - PUZZLE_SIZE);
  if (row < PUZZLE_SIZE - 1) moves.push(emptyIndex + PUZZLE_SIZE);
  if (col > 0) moves.push(emptyIndex - 1);
  if (col < PUZZLE_SIZE - 1) moves.push(emptyIndex + 1);
  
  return moves;
}

function isSolved(puzzle: number[]): boolean {
  for (let i = 0; i < puzzle.length; i++) {
    if (puzzle[i] !== i) return false;
  }
  return true;
}

export function PuzzleTask({ difficulty, onComplete }: PuzzleTaskProps) {
  const [puzzle, setPuzzle] = useState<number[]>(() => {
    const solved = createSolvedPuzzle();
    return shufflePuzzle(solved, difficulty);
  });
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (isSolved(puzzle)) {
      onComplete();
    }
  }, [puzzle, onComplete]);

  const handleTilePress = useCallback((index: number) => {
    const emptyIndex = puzzle.indexOf(EMPTY_TILE);
    const possibleMoves = getPossibleMoves(emptyIndex);
    
    if (possibleMoves.includes(index)) {
      const newPuzzle = [...puzzle];
      [newPuzzle[emptyIndex], newPuzzle[index]] = [newPuzzle[index], newPuzzle[emptyIndex]];
      setPuzzle(newPuzzle);
      setMoves((prev) => prev + 1);
    }
  }, [puzzle]);

  const screenWidth = Dimensions.get('window').width;
  const tileSize = (screenWidth - 64 - (PUZZLE_SIZE - 1) * 8) / PUZZLE_SIZE;

  return (
    <View className="items-center">
      <Text className="text-heading-2 text-text-secondary mb-4">
        Moves: {moves}
      </Text>
      
      <View className="flex-row flex-wrap" style={{ width: tileSize * PUZZLE_SIZE + (PUZZLE_SIZE - 1) * 8 }}>
        {puzzle.map((value, index) => {
          if (value === EMPTY_TILE) {
            return (
              <View
                key={index}
                style={{
                  width: tileSize,
                  height: tileSize,
                  margin: 4,
                }}
              />
            );
          }
          
          return (
            <MotiView
              key={index}
              from={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <TouchableOpacity
                onPress={() => handleTilePress(index)}
                className="bg-surface-elevated rounded-input items-center justify-center border-2 border-action-red"
                style={{
                  width: tileSize,
                  height: tileSize,
                  margin: 4,
                }}
                activeOpacity={0.7}
              >
                <Text className="text-heading-1 text-text-primary font-bold">
                  {value + 1}
                </Text>
              </TouchableOpacity>
            </MotiView>
          );
        })}
      </View>
      
      <Text className="text-body-main text-text-secondary mt-6 text-center">
        Slide tiles to solve the puzzle
      </Text>
    </View>
  );
}

