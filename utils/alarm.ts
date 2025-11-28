import { Alarm } from '@/types';
import { format, parse, isToday, getDay, addDays, startOfDay } from 'date-fns';

/**
 * Format alarm time for display
 */
export function formatAlarmTime(time: string, use24Hour: boolean = false): string {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  
  return use24Hour 
    ? format(date, 'HH:mm')
    : format(date, 'h:mm a');
}

/**
 * Get next alarm trigger time
 */
export function getNextAlarmTime(alarm: Alarm): Date | null {
  if (!alarm.enabled) return null;
  
  const [hours, minutes] = alarm.time.split(':').map(Number);
  const now = new Date();
  const today = new Date();
  today.setHours(hours, minutes, 0, 0);
  
  // If alarm time hasn't passed today and today is in repeat pattern
  const todayDay = getDay(now);
  if (now < today && alarm.repeatPattern.includes(todayDay)) {
    return today;
  }
  
  // Find next day in repeat pattern
  for (let i = 1; i <= 7; i++) {
    const checkDate = addDays(now, i);
    const checkDay = getDay(checkDate);
    
    if (alarm.repeatPattern.includes(checkDay)) {
      const nextAlarm = new Date(checkDate);
      nextAlarm.setHours(hours, minutes, 0, 0);
      return nextAlarm;
    }
  }
  
  return null;
}

/**
 * Check if alarm should ring today
 */
export function shouldRingToday(alarm: Alarm): boolean {
  if (!alarm.enabled) return false;
  
  const today = getDay(new Date());
  return alarm.repeatPattern.includes(today);
}

/**
 * Format repeat pattern for display
 */
export function formatRepeatPattern(pattern: number[]): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  if (pattern.length === 7) return 'Every day';
  if (pattern.length === 5 && !pattern.includes(0) && !pattern.includes(6)) {
    return 'Weekdays';
  }
  if (pattern.length === 2 && pattern.includes(0) && pattern.includes(6)) {
    return 'Weekends';
  }
  
  return pattern
    .sort((a, b) => a - b)
    .map(d => days[d])
    .join(', ');
}

/**
 * Generate unique alarm ID
 */
export function generateAlarmId(): string {
  return `alarm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

