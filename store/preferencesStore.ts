import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserPreferences, TaskDifficulty, OnboardingData } from '@/types';

const PREFERENCES_KEY = '@wakeforge:preferences';
const ONBOARDING_KEY = '@wakeforge:onboarding';

interface PreferencesStore {
  preferences: UserPreferences;
  onboarding: OnboardingData;
  isLoading: boolean;
  loadPreferences: () => Promise<void>;
  updatePreferences: (prefs: Partial<UserPreferences>) => Promise<void>;
  updateOnboarding: (data: Partial<OnboardingData>) => Promise<void>;
  setPremium: (premium: boolean) => Promise<void>;
}

const defaultPreferences: UserPreferences = {
  defaultDifficulty: TaskDifficulty.MEDIUM,
  defaultSound: 'default',
  snoozeEnabled: false,
  vibrationEnabled: true,
  darkMode: true,
  language: 'en',
  premium: false,
};

const defaultOnboarding: OnboardingData = {
  completed: false,
  goals: [],
  permissionsGranted: {
    notifications: false,
    sensors: false,
    camera: false,
  },
};

export const usePreferencesStore = create<PreferencesStore>((set, get) => ({
  preferences: defaultPreferences,
  onboarding: defaultOnboarding,
  isLoading: false,
  
  loadPreferences: async () => {
    set({ isLoading: true });
    try {
      const [prefsJson, onboardingJson] = await Promise.all([
        AsyncStorage.getItem(PREFERENCES_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
      ]);
      
      const preferences = prefsJson 
        ? { ...defaultPreferences, ...JSON.parse(prefsJson) }
        : defaultPreferences;
      
      const onboarding = onboardingJson
        ? { ...defaultOnboarding, ...JSON.parse(onboardingJson) }
        : defaultOnboarding;
      
      set({ preferences, onboarding, isLoading: false });
    } catch (error) {
      console.error('Error loading preferences:', error);
      set({ isLoading: false });
    }
  },
  
  updatePreferences: async (prefs: Partial<UserPreferences>) => {
    const updated = { ...get().preferences, ...prefs };
    set({ preferences: updated });
    try {
      await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  },
  
  updateOnboarding: async (data: Partial<OnboardingData>) => {
    const updated = { ...get().onboarding, ...data };
    set({ onboarding: updated });
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving onboarding:', error);
    }
  },
  
  setPremium: async (premium: boolean) => {
    await get().updatePreferences({ premium });
  },
}));

