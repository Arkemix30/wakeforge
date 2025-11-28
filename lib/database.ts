import * as SQLite from 'expo-sqlite';
import { Alarm, Streak, Analytics } from '@/types';

let db: SQLite.SQLiteDatabase | null = null;

export async function initDatabase(): Promise<void> {
  try {
    db = await SQLite.openDatabaseAsync('wakeforge.db');
    
    // Create alarms table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS alarms (
        id TEXT PRIMARY KEY NOT NULL,
        time TEXT NOT NULL,
        repeat_pattern TEXT NOT NULL,
        task_type TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        sound TEXT NOT NULL,
        label TEXT NOT NULL,
        enabled INTEGER NOT NULL DEFAULT 1,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);

    // Create streaks table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS streaks (
        id TEXT PRIMARY KEY NOT NULL,
        date TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        task_type TEXT NOT NULL,
        alarm_id TEXT NOT NULL,
        completed_at INTEGER,
        FOREIGN KEY (alarm_id) REFERENCES alarms(id)
      );
    `);

    // Create analytics table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS analytics (
        id TEXT PRIMARY KEY NOT NULL,
        date TEXT NOT NULL,
        wake_time INTEGER NOT NULL,
        alarm_time INTEGER NOT NULL,
        completion_time INTEGER,
        success INTEGER NOT NULL DEFAULT 0,
        task_type TEXT NOT NULL,
        alarm_id TEXT NOT NULL,
        FOREIGN KEY (alarm_id) REFERENCES alarms(id)
      );
    `);

    // Create indexes
    await db.execAsync(`
      CREATE INDEX IF NOT EXISTS idx_streaks_date ON streaks(date);
      CREATE INDEX IF NOT EXISTS idx_analytics_date ON analytics(date);
      CREATE INDEX IF NOT EXISTS idx_analytics_alarm_id ON analytics(alarm_id);
    `);
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    await initDatabase();
  }
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
}

// Alarm operations
export async function createAlarm(alarm: Alarm): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO alarms (id, time, repeat_pattern, task_type, difficulty, sound, label, enabled, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      alarm.id,
      alarm.time,
      JSON.stringify(alarm.repeatPattern),
      alarm.taskType,
      alarm.difficulty,
      alarm.sound,
      alarm.label,
      alarm.enabled ? 1 : 0,
      alarm.createdAt,
      alarm.updatedAt,
    ]
  );
}

export async function getAllAlarms(): Promise<Alarm[]> {
  const database = await getDatabase();
  const result = await database.getAllAsync<{
    id: string;
    time: string;
    repeat_pattern: string;
    task_type: string;
    difficulty: string;
    sound: string;
    label: string;
    enabled: number;
    created_at: number;
    updated_at: number;
  }>('SELECT * FROM alarms ORDER BY time ASC');

  return result.map((row) => ({
    id: row.id,
    time: row.time,
    repeatPattern: JSON.parse(row.repeat_pattern) as number[],
    taskType: row.task_type as any,
    difficulty: row.difficulty as any,
    sound: row.sound,
    label: row.label,
    enabled: row.enabled === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function getAlarmById(id: string): Promise<Alarm | null> {
  const database = await getDatabase();
  const result = await database.getFirstAsync<{
    id: string;
    time: string;
    repeat_pattern: string;
    task_type: string;
    difficulty: string;
    sound: string;
    label: string;
    enabled: number;
    created_at: number;
    updated_at: number;
  }>('SELECT * FROM alarms WHERE id = ?', [id]);

  if (!result) return null;

  return {
    id: result.id,
    time: result.time,
    repeatPattern: JSON.parse(result.repeat_pattern) as number[],
    taskType: result.task_type as any,
    difficulty: result.difficulty as any,
    sound: result.sound,
    label: result.label,
    enabled: result.enabled === 1,
    createdAt: result.created_at,
    updatedAt: result.updated_at,
  };
}

export async function updateAlarm(alarm: Alarm): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `UPDATE alarms 
     SET time = ?, repeat_pattern = ?, task_type = ?, difficulty = ?, sound = ?, label = ?, enabled = ?, updated_at = ?
     WHERE id = ?`,
    [
      alarm.time,
      JSON.stringify(alarm.repeatPattern),
      alarm.taskType,
      alarm.difficulty,
      alarm.sound,
      alarm.label,
      alarm.enabled ? 1 : 0,
      Date.now(),
      alarm.id,
    ]
  );
}

export async function deleteAlarm(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM alarms WHERE id = ?', [id]);
}

// Streak operations
export async function createStreak(streak: Streak): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO streaks (id, date, completed, task_type, alarm_id, completed_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      streak.id,
      streak.date,
      streak.completed ? 1 : 0,
      streak.taskType,
      streak.alarmId,
      streak.completedAt || null,
    ]
  );
}

export async function getStreaksByDateRange(startDate: string, endDate: string): Promise<Streak[]> {
  const database = await getDatabase();
  const result = await database.getAllAsync<{
    id: string;
    date: string;
    completed: number;
    task_type: string;
    alarm_id: string;
    completed_at: number | null;
  }>('SELECT * FROM streaks WHERE date >= ? AND date <= ? ORDER BY date DESC', [startDate, endDate]);

  return result.map((row) => ({
    id: row.id,
    date: row.date,
    completed: row.completed === 1,
    taskType: row.task_type as any,
    alarmId: row.alarm_id,
    completedAt: row.completed_at || undefined,
  }));
}

export async function getStreakByDate(date: string): Promise<Streak | null> {
  const database = await getDatabase();
  const result = await database.getFirstAsync<{
    id: string;
    date: string;
    completed: number;
    task_type: string;
    alarm_id: string;
    completed_at: number | null;
  }>('SELECT * FROM streaks WHERE date = ?', [date]);

  if (!result) return null;

  return {
    id: result.id,
    date: result.date,
    completed: result.completed === 1,
    taskType: result.task_type as any,
    alarmId: result.alarm_id,
    completedAt: result.completed_at || undefined,
  };
}

// Analytics operations
export async function createAnalytics(analytics: Analytics): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO analytics (id, date, wake_time, alarm_time, completion_time, success, task_type, alarm_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      analytics.id,
      analytics.date,
      analytics.wakeTime,
      analytics.alarmTime,
      analytics.completionTime || null,
      analytics.success ? 1 : 0,
      analytics.taskType,
      analytics.alarmId,
    ]
  );
}

export async function getAnalyticsByDateRange(startDate: string, endDate: string): Promise<Analytics[]> {
  const database = await getDatabase();
  const result = await database.getAllAsync<{
    id: string;
    date: string;
    wake_time: number;
    alarm_time: number;
    completion_time: number | null;
    success: number;
    task_type: string;
    alarm_id: string;
  }>('SELECT * FROM analytics WHERE date >= ? AND date <= ? ORDER BY date DESC', [startDate, endDate]);

  return result.map((row) => ({
    id: row.id,
    date: row.date,
    wakeTime: row.wake_time,
    alarmTime: row.alarm_time,
    completionTime: row.completion_time || undefined,
    success: row.success === 1,
    taskType: row.task_type as any,
    alarmId: row.alarm_id,
  }));
}

