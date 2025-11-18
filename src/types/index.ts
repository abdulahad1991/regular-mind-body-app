export interface Habit {
  id: string;
  name: string;
  icon: string;
  category: 'mind' | 'body';
  completedDates: string[];
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: 1 | 2 | 3 | 4 | 5;
  energy: 1 | 2 | 3 | 4 | 5;
  notes: string;
}

export interface WellnessLog {
  id: string;
  date: string;
  waterIntake: number;
  sleepHours: number;
  exerciseMinutes: number;
}

export interface AppState {
  habits: Habit[];
  moodEntries: MoodEntry[];
  wellnessLogs: WellnessLog[];
}

export type View = 'dashboard' | 'habits' | 'mood' | 'wellness';
