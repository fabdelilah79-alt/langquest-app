/**
 * Achievement definitions for the language learning app.
 *
 * Each achievement has:
 *   id        - Unique identifier
 *   icon      - Emoji icon for display
 *   title     - Human-readable title (English, translated via i18n in UI)
 *   description - Description of how to earn it
 *   condition - Function that checks stats object to determine if earned
 *   xpReward  - XP bonus awarded when achievement is unlocked
 *
 * The stats object passed to condition is expected to have:
 *   completedLessons, streakDays, wordsLearned, totalXP,
 *   challengeCompleted, perfectDays (days with 100% accuracy),
 *   consecutivePerfectDays
 */
export const achievements = [
  {
    id: 'first_lesson',
    icon: '\uD83C\uDFC5',
    title: 'First Steps',
    description: 'Complete your first lesson',
    condition: (stats) => stats.completedLessons >= 1,
    xpReward: 50,
  },
  {
    id: 'streak7',
    icon: '\uD83D\uDD25',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    condition: (stats) => stats.streakDays >= 7,
    xpReward: 100,
  },
  {
    id: 'streak30',
    icon: '\u2B50',
    title: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    condition: (stats) => stats.streakDays >= 30,
    xpReward: 500,
  },
  {
    id: 'words100',
    icon: '\uD83D\uDCDA',
    title: 'Word Collector',
    description: 'Learn 100 words',
    condition: (stats) => stats.wordsLearned >= 100,
    xpReward: 150,
  },
  {
    id: 'words500',
    icon: '\uD83C\uDF1F',
    title: 'Vocabulary Virtuoso',
    description: 'Learn 500 words',
    condition: (stats) => stats.wordsLearned >= 500,
    xpReward: 750,
  },
  {
    id: 'xp1000',
    icon: '\uD83D\uDCA0',
    title: 'XP Hunter',
    description: 'Earn 1,000 total XP',
    condition: (stats) => stats.totalXP >= 1000,
    xpReward: 200,
  },
  {
    id: 'challenge_complete',
    icon: '\uD83C\uDFC6',
    title: 'Challenge Champion',
    description: 'Complete the entire learning challenge',
    condition: (stats) => stats.challengeCompleted === true,
    xpReward: 1000,
  },
  {
    id: 'perfect_week',
    icon: '\uD83D\uDC8E',
    title: 'Perfect Week',
    description: 'Get 100% accuracy for 7 consecutive days',
    condition: (stats) => stats.consecutivePerfectDays >= 7,
    xpReward: 300,
  },
  {
    id: 'lessons10',
    icon: '\uD83C\uDF93',
    title: 'Dedicated Learner',
    description: 'Complete 10 lessons',
    condition: (stats) => stats.completedLessons >= 10,
    xpReward: 100,
  },
  {
    id: 'lessons50',
    icon: '\uD83E\uDDD9',
    title: 'Language Wizard',
    description: 'Complete 50 lessons',
    condition: (stats) => stats.completedLessons >= 50,
    xpReward: 500,
  },
];

/**
 * Check which achievements have been newly unlocked given current stats
 * and a list of already-unlocked achievement IDs.
 *
 * @param {object} stats - Current user stats
 * @param {string[]} unlockedIds - Array of already-unlocked achievement IDs
 * @returns {object[]} Newly unlocked achievement objects
 */
export function checkNewAchievements(stats, unlockedIds = []) {
  const unlockedSet = new Set(unlockedIds);
  return achievements.filter(
    (achievement) =>
      !unlockedSet.has(achievement.id) && achievement.condition(stats)
  );
}
