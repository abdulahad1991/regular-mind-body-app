import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AppState, Habit, MoodEntry, WellnessLog } from '../types';

const defaultHabits: Habit[] = [
  { id: '1', name: 'Meditation', icon: '🧘', category: 'mind', completedDates: [] },
  { id: '2', name: 'Journaling', icon: '📝', category: 'mind', completedDates: [] },
  { id: '3', name: 'Reading', icon: '📚', category: 'mind', completedDates: [] },
  { id: '4', name: 'Exercise', icon: '💪', category: 'body', completedDates: [] },
  { id: '5', name: 'Stretching', icon: '🤸', category: 'body', completedDates: [] },
  { id: '6', name: 'Walking', icon: '🚶', category: 'body', completedDates: [] },
];

const initialState: AppState = {
  habits: defaultHabits,
  moodEntries: [],
  wellnessLogs: [],
};

type Action =
  | { type: 'TOGGLE_HABIT'; habitId: string; date: string }
  | { type: 'ADD_HABIT'; habit: Habit }
  | { type: 'DELETE_HABIT'; habitId: string }
  | { type: 'ADD_MOOD_ENTRY'; entry: MoodEntry }
  | { type: 'ADD_WELLNESS_LOG'; log: WellnessLog }
  | { type: 'LOAD_STATE'; state: AppState };

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'TOGGLE_HABIT': {
      return {
        ...state,
        habits: state.habits.map(habit => {
          if (habit.id !== action.habitId) return habit;
          const hasDate = habit.completedDates.includes(action.date);
          return {
            ...habit,
            completedDates: hasDate
              ? habit.completedDates.filter(d => d !== action.date)
              : [...habit.completedDates, action.date],
          };
        }),
      };
    }
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.habit] };
    case 'DELETE_HABIT':
      return { ...state, habits: state.habits.filter(h => h.id !== action.habitId) };
    case 'ADD_MOOD_ENTRY':
      return { ...state, moodEntries: [...state.moodEntries, action.entry] };
    case 'ADD_WELLNESS_LOG':
      return { ...state, wellnessLogs: [...state.wellnessLogs, action.log] };
    case 'LOAD_STATE':
      return action.state;
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('mindBodyApp');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', state: parsed });
      } catch (e) {
        console.error('Failed to load saved state:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('mindBodyApp', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
