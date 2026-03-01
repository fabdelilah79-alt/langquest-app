const APP_PREFIX = 'lang-learn:';

/**
 * Save a value to localStorage under the app prefix.
 * @param {string} key - Storage key (will be prefixed with 'lang-learn:')
 * @param {*} value - Any JSON-serializable value
 */
export function saveState(key, value) {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(APP_PREFIX + key, serialized);
  } catch (err) {
    console.error(`Failed to save state for key "${key}":`, err);
  }
}

/**
 * Load a value from localStorage.
 * @param {string} key - Storage key (will be prefixed with 'lang-learn:')
 * @param {*} defaultValue - Value to return if key is missing or corrupt
 * @returns {*} The parsed value or defaultValue
 */
export function loadState(key, defaultValue = null) {
  try {
    const serialized = localStorage.getItem(APP_PREFIX + key);
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized);
  } catch (err) {
    console.error(`Failed to load state for key "${key}":`, err);
    return defaultValue;
  }
}

/**
 * Remove a single key from localStorage.
 * @param {string} key - Storage key (will be prefixed with 'lang-learn:')
 */
export function clearState(key) {
  try {
    localStorage.removeItem(APP_PREFIX + key);
  } catch (err) {
    console.error(`Failed to clear state for key "${key}":`, err);
  }
}

/**
 * Clear all app-related state from localStorage.
 * Only removes keys with the 'lang-learn:' prefix.
 */
export function clearAll() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(APP_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch (err) {
    console.error('Failed to clear all app state:', err);
  }
}
