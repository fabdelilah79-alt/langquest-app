import { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'langquest_challenge';

const initialState = {
  challengeDays: 0,
  currentDay: 1,
  startDate: null,
  plan: [],
  completedDays: [],
  dailyProgress: {},
  isActive: false,
  weeklyChallenge: null,
};

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...initialState, ...parsed };
    }
  } catch (err) {
    console.error('Failed to load challenge state from localStorage:', err);
  }
  return initialState;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save challenge state to localStorage:', err);
  }
}

/**
 * Generate a simple plan array for the given number of days.
 * Each entry contains a day number and placeholder focus/tasks.
 * A real planGenerator utility can replace this when available.
 */
function generatePlan(days) {
  const focusAreas = [
    'vocabulary',
    'grammar',
    'listening',
    'speaking',
    'reading',
    'writing',
    'review',
  ];

  return Array.from({ length: days }, (_, i) => {
    const dayNumber = i + 1;
    const isReviewDay = dayNumber % 7 === 0;
    return {
      day: dayNumber,
      focus: isReviewDay ? 'review' : focusAreas[i % (focusAreas.length - 1)],
      tasks: [],
      isReviewDay,
    };
  });
}

function challengeReducer(state, action) {
  switch (action.type) {
    case 'START_CHALLENGE': {
      const days = action.payload.challengeDays;
      const plan = action.payload.plan || generatePlan(days);
      return {
        ...initialState,
        challengeDays: days,
        currentDay: 1,
        startDate: new Date().toISOString(),
        plan,
        completedDays: [],
        dailyProgress: {},
        isActive: true,
        weeklyChallenge: null,
      };
    }

    case 'COMPLETE_DAY': {
      const { day, tasks, score, xpEarned, timeSpent } = action.payload;
      const alreadyCompleted = state.completedDays.includes(day);
      const newCompletedDays = alreadyCompleted
        ? state.completedDays
        : [...state.completedDays, day];
      const nextDay = Math.max(...newCompletedDays) + 1;

      return {
        ...state,
        completedDays: newCompletedDays,
        currentDay: nextDay <= state.challengeDays ? nextDay : state.currentDay,
        dailyProgress: {
          ...state.dailyProgress,
          [day]: {
            completed: true,
            tasks: tasks || [],
            score: score || 0,
            xpEarned: xpEarned || 0,
            timeSpent: timeSpent || 0,
          },
        },
      };
    }

    case 'UPDATE_DAY_PROGRESS': {
      const { day, ...progressData } = action.payload;
      const existingProgress = state.dailyProgress[day] || {
        completed: false,
        tasks: [],
        score: 0,
        xpEarned: 0,
        timeSpent: 0,
      };

      return {
        ...state,
        dailyProgress: {
          ...state.dailyProgress,
          [day]: {
            ...existingProgress,
            ...progressData,
          },
        },
      };
    }

    case 'SET_WEEKLY_CHALLENGE':
      return {
        ...state,
        weeklyChallenge: {
          type: action.payload.type,
          target: action.payload.target,
          current: action.payload.current || 0,
          bonusXP: action.payload.bonusXP || 0,
        },
      };

    case 'UPDATE_WEEKLY_CHALLENGE': {
      if (!state.weeklyChallenge) return state;
      return {
        ...state,
        weeklyChallenge: {
          ...state.weeklyChallenge,
          ...action.payload,
        },
      };
    }

    case 'RESET_CHALLENGE':
      return { ...initialState };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

const ChallengeContext = createContext(null);

export function ChallengeProvider({ children }) {
  const [state, dispatch] = useReducer(challengeReducer, null, loadFromStorage);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return (
    <ChallengeContext.Provider value={{ state, dispatch }}>
      {children}
    </ChallengeContext.Provider>
  );
}

export function useChallenge() {
  const context = useContext(ChallengeContext);
  if (!context) {
    throw new Error('useChallenge must be used within a ChallengeProvider');
  }
  return context;
}
