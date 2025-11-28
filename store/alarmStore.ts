import { create } from 'zustand';
import { Alarm } from '@/types';
import * as db from '@/lib/database';
import { scheduleAlarmNotification, cancelAlarmNotification } from '@/lib/notifications';

interface AlarmStore {
  alarms: Alarm[];
  activeAlarmId: string | null;
  isLoading: boolean;
  fetchAlarms: () => Promise<void>;
  addAlarm: (alarm: Alarm) => Promise<void>;
  updateAlarm: (alarm: Alarm) => Promise<void>;
  deleteAlarm: (id: string) => Promise<void>;
  toggleAlarm: (id: string) => Promise<void>;
  setActiveAlarm: (id: string | null) => void;
}

export const useAlarmStore = create<AlarmStore>((set, get) => ({
  alarms: [],
  activeAlarmId: null,
  isLoading: false,
  
  fetchAlarms: async () => {
    set({ isLoading: true });
    try {
      const alarms = await db.getAllAlarms();
      set({ alarms, isLoading: false });
    } catch (error) {
      console.error('Error fetching alarms:', error);
      set({ isLoading: false });
    }
  },
  
  addAlarm: async (alarm: Alarm) => {
    try {
      await db.createAlarm(alarm);
      if (alarm.enabled) {
        await scheduleAlarmNotification(alarm);
      }
      await get().fetchAlarms();
    } catch (error) {
      console.error('Error adding alarm:', error);
      throw error;
    }
  },
  
  updateAlarm: async (alarm: Alarm) => {
    try {
      await cancelAlarmNotification(alarm.id);
      await db.updateAlarm(alarm);
      if (alarm.enabled) {
        await scheduleAlarmNotification(alarm);
      }
      await get().fetchAlarms();
    } catch (error) {
      console.error('Error updating alarm:', error);
      throw error;
    }
  },
  
  deleteAlarm: async (id: string) => {
    try {
      await cancelAlarmNotification(id);
      await db.deleteAlarm(id);
      await get().fetchAlarms();
    } catch (error) {
      console.error('Error deleting alarm:', error);
      throw error;
    }
  },
  
  toggleAlarm: async (id: string) => {
    const alarm = get().alarms.find((a) => a.id === id);
    if (!alarm) return;
    
    const updatedAlarm = { ...alarm, enabled: !alarm.enabled };
    
    if (updatedAlarm.enabled) {
      await scheduleAlarmNotification(updatedAlarm);
    } else {
      await cancelAlarmNotification(id);
    }
    
    await get().updateAlarm(updatedAlarm);
  },
  
  setActiveAlarm: (id: string | null) => {
    set({ activeAlarmId: id });
  },
}));

