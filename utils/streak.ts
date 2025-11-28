import { Streak } from '@/types';
import { format, startOfDay, differenceInDays, isSameDay, parseISO } from 'date-fns';

/**
 * Calculate current streak from streak records
 */
export function calculateCurrentStreak(streaks: Streak[]): number {
  if (streaks.length === 0) return 0;
  
  // Sort by date descending
  const sorted = [...streaks].sort((a, b) => 
    parseISO(b.date).getTime() - parseISO(a.date).getTime()
  );
  
  // Filter only completed streaks
  const completed = sorted.filter(s => s.completed);
  
  if (completed.length === 0) return 0;
  
  let streak = 0;
  const today = startOfDay(new Date());
  
  for (let i = 0; i < completed.length; i++) {
    const streakDate = startOfDay(parseISO(completed[i].date));
    const expectedDate = startOfDay(new Date(today.getTime() - streak * 24 * 60 * 60 * 1000));
    
    if (isSameDay(streakDate, expectedDate)) {
      streak++;
    } else if (i === 0 && isSameDay(streakDate, today)) {
      // Today's streak
      streak = 1;
    } else {
      // Streak broken
      break;
    }
  }
  
  return streak;
}

/**
 * Calculate longest streak
 */
export function calculateLongestStreak(streaks: Streak[]): number {
  if (streaks.length === 0) return 0;
  
  const completed = streaks.filter(s => s.completed).sort((a, b) => 
    parseISO(a.date).getTime() - parseISO(b.date).getTime()
  );
  
  if (completed.length === 0) return 0;
  
  let longestStreak = 1;
  let currentStreak = 1;
  
  for (let i = 1; i < completed.length; i++) {
    const prevDate = parseISO(completed[i - 1].date);
    const currDate = parseISO(completed[i].date);
    const daysDiff = differenceInDays(currDate, prevDate);
    
    if (daysDiff === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }
  
  return longestStreak;
}

/**
 * Get completion rate (percentage)
 */
export function calculateCompletionRate(streaks: Streak[]): number {
  if (streaks.length === 0) return 0;
  const completed = streaks.filter(s => s.completed).length;
  return Math.round((completed / streaks.length) * 100);
}

