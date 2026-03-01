/**
 * XP level thresholds and names.
 */
const LEVELS = [
  { name: 'beginner', minXP: 0 },
  { name: 'learner', minXP: 500 },
  { name: 'practitioner', minXP: 2000 },
  { name: 'advanced', minXP: 5000 },
  { name: 'expert', minXP: 10000 },
];

/**
 * Calculate base XP earned from a lesson based on accuracy and exercise count.
 * Range: 50-150 XP scaled by accuracy (0-1) and a small bonus per exercise.
 *
 * @param {number} accuracy - Value between 0 and 1 representing percentage correct
 * @param {number} exerciseCount - Number of exercises completed
 * @returns {number} Rounded base XP earned
 */
export function calculateLessonXP(accuracy, exerciseCount) {
  const clampedAccuracy = Math.max(0, Math.min(1, accuracy));
  const clampedCount = Math.max(1, exerciseCount);

  // Base XP scales linearly from 50 (0% accuracy) to 150 (100% accuracy)
  const baseXP = 50 + 100 * clampedAccuracy;

  // Small bonus per exercise (2 XP each, capped to avoid runaway values)
  const exerciseBonus = Math.min(clampedCount, 25) * 2;

  return Math.round(baseXP + exerciseBonus);
}

/**
 * Get the streak multiplier based on consecutive days of practice.
 *
 * @param {number} streakDays - Number of consecutive days
 * @returns {number} Multiplier value (1, 1.5, 2, or 2.5)
 */
export function getStreakMultiplier(streakDays) {
  if (streakDays >= 30) return 2.5;
  if (streakDays >= 14) return 2;
  if (streakDays >= 7) return 1.5;
  return 1;
}

/**
 * Calculate total XP by applying the streak multiplier to base XP.
 *
 * @param {number} baseXP - The raw XP before streak bonus
 * @param {number} streakDays - Number of consecutive days
 * @returns {number} Rounded total XP with streak multiplier applied
 */
export function calculateTotalXP(baseXP, streakDays) {
  const multiplier = getStreakMultiplier(streakDays);
  return Math.round(baseXP * multiplier);
}

/**
 * Determine the player's level based on their total accumulated XP.
 *
 * @param {number} totalXP - Total accumulated XP
 * @returns {{ level: string, nextLevelXP: number, currentLevelXP: number }}
 *   level - Current level name
 *   nextLevelXP - XP required to reach the next level (Infinity if max)
 *   currentLevelXP - XP threshold for the current level
 */
export function getLevelFromXP(totalXP) {
  let currentLevel = LEVELS[0];
  let nextLevel = null;

  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVELS[i].minXP) {
      currentLevel = LEVELS[i];
      nextLevel = LEVELS[i + 1] || null;
      break;
    }
  }

  return {
    level: currentLevel.name,
    currentLevelXP: currentLevel.minXP,
    nextLevelXP: nextLevel ? nextLevel.minXP : Infinity,
  };
}
