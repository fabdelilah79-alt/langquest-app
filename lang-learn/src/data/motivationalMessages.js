/**
 * Motivational message generators for the language learning app.
 *
 * All functions return i18n message keys so the UI can translate them.
 * The keys map to entries in the locale files.
 */

/**
 * Get a motivational message based on progress through the challenge.
 *
 * @param {number} currentDay - The current day of the challenge (1-based)
 * @param {number} totalDays - Total days in the challenge
 * @returns {string} An i18n message key
 */
export function getMotivationalMessage(currentDay, totalDays) {
  const progress = currentDay / totalDays;

  if (currentDay === 1) {
    return 'motivation.welcome';
  }

  if (currentDay === totalDays) {
    return 'motivation.finalDay';
  }

  if (progress <= 0.1) {
    const earlyMessages = [
      'motivation.greatStart',
      'motivation.journeyBegins',
      'motivation.buildingFoundation',
    ];
    return earlyMessages[currentDay % earlyMessages.length];
  }

  if (progress <= 0.25) {
    const earlyMidMessages = [
      'motivation.buildingMomentum',
      'motivation.everyDayCounts',
      'motivation.consistencyIsKey',
    ];
    return earlyMidMessages[currentDay % earlyMidMessages.length];
  }

  if (progress <= 0.5) {
    const midMessages = [
      'motivation.halfwayThere',
      'motivation.keepGoing',
      'motivation.impressiveProgress',
      'motivation.growingStronger',
    ];
    return midMessages[currentDay % midMessages.length];
  }

  if (progress <= 0.75) {
    const lateMidMessages = [
      'motivation.homeStretch',
      'motivation.almostThere',
      'motivation.incredibleDedication',
      'motivation.seeingResults',
    ];
    return lateMidMessages[currentDay % lateMidMessages.length];
  }

  const finalMessages = [
    'motivation.finishStrong',
    'motivation.soClose',
    'motivation.amazingCommitment',
    'motivation.lastPush',
  ];
  return finalMessages[currentDay % finalMessages.length];
}

/**
 * Get a streak-related motivational message.
 *
 * @param {number} streakDays - Number of consecutive days with completed lessons
 * @returns {string} An i18n message key
 */
export function getStreakMessage(streakDays) {
  if (streakDays === 0) {
    return 'streak.startToday';
  }

  if (streakDays === 1) {
    return 'streak.firstDay';
  }

  if (streakDays < 3) {
    return 'streak.building';
  }

  if (streakDays < 7) {
    return 'streak.growing';
  }

  if (streakDays === 7) {
    return 'streak.oneWeek';
  }

  if (streakDays < 14) {
    return 'streak.onFire';
  }

  if (streakDays === 14) {
    return 'streak.twoWeeks';
  }

  if (streakDays < 30) {
    return 'streak.unstoppable';
  }

  if (streakDays === 30) {
    return 'streak.oneMonth';
  }

  if (streakDays < 60) {
    return 'streak.legendary';
  }

  return 'streak.phenomenal';
}

/**
 * Get a commitment message based on daily practice minutes.
 *
 * @param {number} minutes - Number of minutes practiced today
 * @returns {string} An i18n message key
 */
export function getCommitmentMessage(minutes) {
  if (minutes <= 0) {
    return 'commitment.getStarted';
  }

  if (minutes < 5) {
    return 'commitment.quickSession';
  }

  if (minutes < 10) {
    return 'commitment.warmingUp';
  }

  if (minutes < 15) {
    return 'commitment.solidPractice';
  }

  if (minutes < 30) {
    return 'commitment.dedicated';
  }

  if (minutes < 60) {
    return 'commitment.impressive';
  }

  return 'commitment.marathon';
}
