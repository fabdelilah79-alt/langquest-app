/**
 * Learning plan generator.
 *
 * Builds a day-by-day study plan based on the user's chosen level,
 * goals, challenge duration, and daily time budget.
 */

const SKILL_TYPES = ['speaking', 'reading', 'writing', 'listening', 'grammar', 'vocabulary'];

/**
 * Lesson title pools organized by skill type.
 * These are in English and will be translated in the UI via i18n.
 */
const LESSON_TITLES = {
  speaking: [
    'Restaurant Conversations',
    'Ordering Food and Drinks',
    'Asking for Directions',
    'Making Phone Calls',
    'Job Interview Practice',
    'Meeting New People',
    'Shopping Dialogues',
    'Hotel Check-In',
    'Airport and Travel Phrases',
    'Doctor Visit Conversations',
    'Expressing Opinions',
    'Debating Current Events',
  ],
  reading: [
    'Reading Street Signs',
    'Understanding Menus',
    'News Article Basics',
    'Short Story Comprehension',
    'Email and Letter Reading',
    'Social Media Posts',
    'Reading Product Reviews',
    'Blog Post Analysis',
    'Understanding Instructions',
    'Reading Poetry',
  ],
  writing: [
    'Writing a Self Introduction',
    'Composing Short Messages',
    'Describing Your Day',
    'Writing Postcards',
    'Email Etiquette',
    'Describing Pictures',
    'Writing a Restaurant Review',
    'Diary Entry Practice',
    'Filling Out Forms',
    'Creative Short Writing',
  ],
  listening: [
    'Listening to Greetings',
    'Understanding Numbers and Prices',
    'Weather Forecast Listening',
    'Song Lyric Comprehension',
    'Podcast Listening Practice',
    'Movie Dialogue Understanding',
    'Announcement Comprehension',
    'Conversation Eavesdropping',
    'Lecture Note Taking',
    'Radio News Listening',
  ],
  grammar: [
    'Present Tense Basics',
    'Past Tense Formation',
    'Future Tense Expressions',
    'Question Formation',
    'Negation Patterns',
    'Adjective Agreement',
    'Pronoun Usage',
    'Prepositions of Place',
    'Conjunctions and Connectors',
    'Conditional Sentences',
    'Passive Voice',
    'Reported Speech',
  ],
  vocabulary: [
    'Colors and Shapes',
    'Numbers and Counting',
    'Family Members',
    'Daily Routines',
    'Food and Cooking',
    'Clothing and Fashion',
    'Weather and Seasons',
    'Animals and Nature',
    'Body Parts and Health',
    'Hobbies and Sports',
    'Transportation',
    'Professions and Work',
    'Emotions and Feelings',
    'Travel Vocabulary',
    'Technology Words',
    'Home and Furniture',
  ],
  review: [
    'Weekly Review and Practice',
    'Spaced Repetition Review',
    'Mixed Skills Challenge',
    'Progress Check',
    'Weak Areas Review',
    'Comprehensive Review',
  ],
};

/**
 * Task title templates for different task types.
 */
const TASK_TEMPLATES = {
  learn: [
    'Learn new {skill} concepts',
    'Study {skill} fundamentals',
    'Discover new {skill} patterns',
    'Explore {skill} basics',
  ],
  practice: [
    'Practice {skill} exercises',
    'Drill {skill} skills',
    'Apply {skill} knowledge',
    'Interactive {skill} practice',
  ],
  review: [
    'Review previous {skill}',
    'Reinforce {skill} concepts',
    'Quick {skill} recap',
    'Revisit {skill} material',
  ],
};

/**
 * Pick a random element from an array.
 */
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Pick a random element from an array without repeating the last pick.
 */
function pickRandomUnique(arr, usedSet) {
  const available = arr.filter((item) => !usedSet.has(item));
  if (available.length === 0) {
    usedSet.clear();
    return pickRandom(arr);
  }
  const picked = pickRandom(available);
  usedSet.add(picked);
  return picked;
}

/**
 * Calculate difficulty for a given day within the challenge period.
 * Scales linearly from 1 to 10.
 *
 * @param {number} day - Current day (1-based)
 * @param {number} totalDays - Total challenge days
 * @returns {number} Difficulty 1-10
 */
function getDifficulty(day, totalDays) {
  if (totalDays <= 1) return 1;
  const scaled = 1 + ((day - 1) / (totalDays - 1)) * 9;
  return Math.round(Math.min(10, Math.max(1, scaled)));
}

/**
 * Generate tasks for a day that fit within the time budget.
 *
 * @param {string} skillType - The skill type for the day
 * @param {number} dailyMinutes - Total minutes available
 * @param {number} difficulty - Difficulty level 1-10
 * @returns {object[]} Array of 2-4 tasks
 */
function generateTasks(skillType, dailyMinutes, difficulty) {
  // Determine number of tasks (2-4) based on available time
  const taskCount = dailyMinutes <= 10 ? 2 : dailyMinutes <= 20 ? 3 : 4;

  // Distribute time across tasks
  const tasks = [];
  let remainingMinutes = dailyMinutes;

  // Task type distribution: learn -> practice -> review (with some variation)
  const taskTypes =
    taskCount === 2
      ? ['learn', 'practice']
      : taskCount === 3
        ? ['learn', 'practice', 'review']
        : ['learn', 'practice', 'practice', 'review'];

  for (let i = 0; i < taskCount; i++) {
    const isLast = i === taskCount - 1;
    const baseShare = Math.floor(dailyMinutes / taskCount);
    const duration = isLast ? remainingMinutes : Math.max(3, baseShare);
    remainingMinutes -= duration;

    const taskType = taskTypes[i];
    const titleTemplate = pickRandom(TASK_TEMPLATES[taskType]);
    const title = titleTemplate.replace('{skill}', skillType);

    tasks.push({
      type: taskType,
      title,
      duration,
    });
  }

  return tasks;
}

/**
 * Build the skill schedule for all days.
 * Goals get ~60% of non-review days, other skills get ~40%.
 *
 * @param {string[]} goals - User's priority skill goals
 * @param {number} totalDays - Total challenge days
 * @returns {string[]} Array of skill types, one per day
 */
function buildSkillSchedule(goals, totalDays) {
  const schedule = [];
  const otherSkills = SKILL_TYPES.filter((s) => !goals.includes(s));
  const usedGoalTitles = new Set();
  const usedOtherTitles = new Set();

  let goalIndex = 0;
  let otherIndex = 0;

  for (let day = 1; day <= totalDays; day++) {
    // Every 7th day is a review day
    if (day % 7 === 0) {
      schedule.push('review');
      continue;
    }

    // 60% goal days, 40% other
    const dayInCycle = day % 5; // cycle of 5 non-review days
    const isGoalDay = dayInCycle <= 2; // 3 out of 5 = 60%

    if (isGoalDay && goals.length > 0) {
      schedule.push(goals[goalIndex % goals.length]);
      goalIndex++;
    } else if (otherSkills.length > 0) {
      schedule.push(otherSkills[otherIndex % otherSkills.length]);
      otherIndex++;
    } else {
      // Fallback if no other skills (all skills are goals)
      schedule.push(goals[goalIndex % goals.length]);
      goalIndex++;
    }
  }

  return schedule;
}

/**
 * Generate a complete learning plan.
 *
 * @param {object} config
 * @param {string} config.level - User's current level (beginner, intermediate, advanced)
 * @param {string[]} config.goals - Priority skill areas (e.g., ['speaking', 'vocabulary'])
 * @param {number} config.challengeDays - Total days in the challenge (e.g., 30)
 * @param {number} config.dailyMinutes - Minutes per day (e.g., 15)
 * @returns {object[]} Array of day plan objects
 */
export function generatePlan(config) {
  const {
    level = 'beginner',
    goals = ['vocabulary', 'speaking'],
    challengeDays = 30,
    dailyMinutes = 15,
  } = config;

  const skillSchedule = buildSkillSchedule(goals, challengeDays);
  const usedTitlesPerSkill = {};
  SKILL_TYPES.concat(['review']).forEach((skill) => {
    usedTitlesPerSkill[skill] = new Set();
  });

  const plan = [];

  for (let day = 1; day <= challengeDays; day++) {
    const skillType = skillSchedule[day - 1];
    const difficulty = getDifficulty(day, challengeDays);
    const isReviewDay = skillType === 'review';

    // Pick a lesson title that hasn't been used recently
    const titlePool = LESSON_TITLES[skillType] || LESSON_TITLES.review;
    const title = pickRandomUnique(titlePool, usedTitlesPerSkill[skillType]);

    // Generate tasks for the day
    const tasks = generateTasks(skillType, dailyMinutes, difficulty);

    // XP reward scales with difficulty
    const baseXP = 50 + difficulty * 10;

    plan.push({
      day,
      title,
      type: skillType,
      duration: dailyMinutes,
      tasks,
      difficulty,
      xp: baseXP,
    });
  }

  return plan;
}
