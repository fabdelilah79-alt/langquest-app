import { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'langquest_user';

const initialState = {
  name: '',
  nativeLanguage: 'en',
  age: null,
  level: 'beginner',
  goals: [],
  dailyMinutes: 20,
  totalXP: 0,
  wordsLearned: [],
  completedLessons: 0,
  onboardingComplete: false,
  joinDate: null,
  reminderTime: '09:00',
  reviewItems: [],
};

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...initialState, ...parsed };
    }
  } catch (err) {
    console.error('Failed to load user state from localStorage:', err);
  }
  return initialState;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save user state to localStorage:', err);
  }
}

function userReducer(state, action) {
  switch (action.type) {
    case 'SET_PROFILE':
      return {
        ...state,
        name: action.payload.name ?? state.name,
        nativeLanguage: action.payload.nativeLanguage ?? state.nativeLanguage,
        age: action.payload.age ?? state.age,
      };

    case 'SET_LEVEL':
      return {
        ...state,
        level: action.payload,
      };

    case 'SET_GOALS':
      return {
        ...state,
        goals: action.payload,
      };

    case 'SET_DAILY_MINUTES':
      return {
        ...state,
        dailyMinutes: action.payload,
      };

    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        onboardingComplete: true,
        joinDate: new Date().toISOString(),
      };

    case 'ADD_XP':
      return {
        ...state,
        totalXP: state.totalXP + action.payload,
      };

    case 'ADD_WORDS': {
      const existingSet = new Set(state.wordsLearned);
      const newWords = action.payload.filter((word) => !existingSet.has(word));
      if (newWords.length === 0) return state;
      return {
        ...state,
        wordsLearned: [...state.wordsLearned, ...newWords],
      };
    }

    case 'COMPLETE_LESSON':
      return {
        ...state,
        completedLessons: state.completedLessons + 1,
      };

    case 'SET_REMINDER_TIME':
      return {
        ...state,
        reminderTime: action.payload,
      };

    case 'ADD_REVIEW_ITEM':
      return {
        ...state,
        reviewItems: [...state.reviewItems, action.payload],
      };

    case 'UPDATE_REVIEW_ITEM':
      return {
        ...state,
        reviewItems: state.reviewItems.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item
        ),
      };

    case 'RESET':
      return { ...initialState };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, null, loadFromStorage);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
