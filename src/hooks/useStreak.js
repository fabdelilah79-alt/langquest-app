import { useState, useCallback, useEffect } from 'react';
import { saveState, loadState } from '../utils/storage';

const STREAK_KEY = 'streak';

/**
 * Get today's date as a YYYY-MM-DD string for consistent comparison.
 */
function getTodayString() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

/**
 * Get yesterday's date as a YYYY-MM-DD string.
 */
function getYesterdayString() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
}

/**
 * Calculate the current streak from stored data, accounting for
 * days that may have passed since the last activity.
 */
function calculateCurrentStreak(data) {
  if (!data || !data.lastActivityDate) {
    return 0;
  }

  const today = getTodayString();
  const yesterday = getYesterdayString();
  const lastActivity = data.lastActivityDate;

  // If last activity was today, streak is still active
  if (lastActivity === today) {
    return data.currentStreak || 0;
  }

  // If last activity was yesterday, streak is still valid but not yet extended
  if (lastActivity === yesterday) {
    return data.currentStreak || 0;
  }

  // More than one day has passed -- streak is broken
  return 0;
}

/**
 * React hook for managing learning streaks.
 *
 * Persists streak data to localStorage. A streak is the number of
 * consecutive days with at least one completed lesson.
 *
 * @returns {{
 *   currentStreak: number,
 *   bestStreak: number,
 *   isStreakActive: boolean,
 *   updateStreak: () => void
 * }}
 */
export function useStreak() {
  const [streakData, setStreakData] = useState(() => {
    const stored = loadState(STREAK_KEY, {
      currentStreak: 0,
      bestStreak: 0,
      lastActivityDate: null,
    });
    return stored;
  });

  // Recalculate on mount in case days have passed
  useEffect(() => {
    const recalculated = calculateCurrentStreak(streakData);
    if (recalculated !== streakData.currentStreak) {
      const updated = {
        ...streakData,
        currentStreak: recalculated,
      };
      setStreakData(updated);
      saveState(STREAK_KEY, updated);
    }
  }, []); // Only on mount

  const currentStreak = calculateCurrentStreak(streakData);
  const bestStreak = Math.max(streakData.bestStreak || 0, currentStreak);

  // Streak is "active" if the user has practiced today
  const isStreakActive = streakData.lastActivityDate === getTodayString();

  /**
   * Call this when a lesson is completed.
   * Increments the streak if today hasn't been counted yet.
   */
  const updateStreak = useCallback(() => {
    const today = getTodayString();
    const yesterday = getYesterdayString();

    setStreakData((prev) => {
      // Already counted today
      if (prev.lastActivityDate === today) {
        return prev;
      }

      let newStreak;

      if (prev.lastActivityDate === yesterday) {
        // Continuing the streak from yesterday
        newStreak = (prev.currentStreak || 0) + 1;
      } else if (prev.lastActivityDate === null) {
        // First ever activity
        newStreak = 1;
      } else {
        // Streak was broken (more than 1 day gap)
        newStreak = 1;
      }

      const newBest = Math.max(prev.bestStreak || 0, newStreak);

      const updated = {
        currentStreak: newStreak,
        bestStreak: newBest,
        lastActivityDate: today,
      };

      saveState(STREAK_KEY, updated);
      return updated;
    });
  }, []);

  return {
    currentStreak,
    bestStreak,
    isStreakActive,
    updateStreak,
  };
}
