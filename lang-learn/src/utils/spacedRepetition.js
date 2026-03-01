/**
 * Simplified SM-2 (SuperMemo 2) spaced repetition algorithm.
 *
 * Each item tracks:
 *   word         - The word being learned
 *   translation  - The translation of the word
 *   easeFactor   - How easy the item is (minimum 1.3, default 2.5)
 *   interval     - Days until next review
 *   repetitions  - Number of consecutive correct answers
 *   nextReview   - ISO date string for the next scheduled review
 */

const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;

/**
 * Create a new spaced-repetition item with default values.
 *
 * @param {string} word - The word in the target language
 * @param {string} translation - The translation in the user's language
 * @returns {object} A new SR item ready for its first review
 */
export function initializeItem(word, translation) {
  return {
    word,
    translation,
    easeFactor: DEFAULT_EASE_FACTOR,
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString(),
  };
}

/**
 * Calculate the next review schedule for an item after a review.
 *
 * @param {object} item - The SR item being reviewed
 * @param {boolean} correct - Whether the user answered correctly
 * @param {number} quality - Quality of response 0-5 (only used when correct).
 *   0-2 = incorrect/hard, 3 = correct with difficulty, 4 = correct, 5 = perfect
 *   Defaults to 4 if not provided.
 * @returns {object} Updated item with new interval, repetitions, easeFactor, nextReview
 */
export function calculateNextReview(item, correct = true, quality = 4) {
  const updatedItem = { ...item };

  if (!correct || quality < 3) {
    // Wrong answer: reset to beginning
    updatedItem.repetitions = 0;
    updatedItem.interval = 1;
    // Reduce ease factor slightly on failure
    updatedItem.easeFactor = Math.max(
      MIN_EASE_FACTOR,
      item.easeFactor - 0.2
    );
  } else {
    // Correct answer: advance the schedule
    updatedItem.repetitions = item.repetitions + 1;

    if (updatedItem.repetitions === 1) {
      updatedItem.interval = 1;
    } else if (updatedItem.repetitions === 2) {
      updatedItem.interval = 6;
    } else {
      updatedItem.interval = Math.round(item.interval * item.easeFactor);
    }

    // Adjust ease factor based on quality (SM-2 formula)
    updatedItem.easeFactor = Math.max(
      MIN_EASE_FACTOR,
      item.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );
  }

  // Calculate the next review date
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + updatedItem.interval);
  updatedItem.nextReview = nextDate.toISOString();

  return updatedItem;
}

/**
 * Filter items that are due for review (nextReview <= now).
 *
 * @param {object[]} items - Array of SR items
 * @param {Date} [now=new Date()] - The current time to compare against
 * @returns {object[]} Items that are due for review, sorted by nextReview ascending
 */
export function getDueItems(items, now = new Date()) {
  const currentTime = now instanceof Date ? now.getTime() : new Date(now).getTime();

  return items
    .filter((item) => {
      const reviewTime = new Date(item.nextReview).getTime();
      return reviewTime <= currentTime;
    })
    .sort((a, b) => new Date(a.nextReview).getTime() - new Date(b.nextReview).getTime());
}
