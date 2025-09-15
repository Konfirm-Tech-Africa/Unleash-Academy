/**
 * helpers.js
 * Contains various general utility functions.
 */

/**
 * Formats a given amount into a Nigerian Naira currency string.
 * @param {number} amount - The numeric amount.
 * @returns {string} Formatted currency string (e.g., "₦1,234.50").
 */
export const formatCurrencyNaira = (amount) => {
  if (typeof amount !== 'number') {
    // Attempt to parse if it's a string that looks like a number
    const parsedAmount = parseFloat(String(amount).replace(/[^0-9.-]+/g,""));
    if (isNaN(parsedAmount)) {
        return '₦0.00'; // Or throw an error, depending on desired strictness
    }
    amount = parsedAmount;
  }
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Capitalizes the first letter of a string.
 * @param {string} str - The input string.
 * @returns {string} The string with the first letter capitalized.
 */
export const capitalizeFirstLetter = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Generates a unique ID (simple UUID-like string).
 * @returns {string} A unique ID string.
 */
export const generateUniqueId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0,
      v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Debounces a function, delaying its execution until after a certain
 * amount of time has passed since the last time it was invoked.
 * @param {function} func - The function to debounce.
 * @param {number} delay - The delay in milliseconds.
 * @returns {function} The debounced function.
 */
export const debounce = (func, delay) => {
  let timeout;
  return function(...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
};

/**
 * Throttles a function, ensuring it's called at most once within a given period.
 * @param {function} func - The function to throttle.
 * @param {number} limit - The time limit in milliseconds.
 * @returns {function} The throttled function.
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// ====================================================================================================
// Inactivity Watcher Functions
// ====================================================================================================
let inactivityTimeout;
const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 minutes in milliseconds

/**
 * Starts an inactivity watcher that triggers a callback after a period of no user activity.
 * @param {function} onTimeout - The callback function to execute when inactivity limit is reached.
 */
export const startInactivityWatcher = (onTimeout) => {
  // Clear any existing timer to prevent multiple timers
  clearTimeout(inactivityTimeout);

  // Set the initial timeout
  inactivityTimeout = setTimeout(onTimeout, INACTIVITY_LIMIT);

  // Define activity events
  const activityEvents = ["mousemove", "keydown", "scroll", "touchstart", "click"];

  // Add event listeners to reset the timer on activity
  const resetActivityTimer = () => {
    clearTimeout(inactivityTimeout);
    inactivityTimeout = setTimeout(onTimeout, INACTIVITY_LIMIT);
  };

  activityEvents.forEach((event) =>
    window.addEventListener(event, resetActivityTimer)
  );

  // Return a cleanup function to remove listeners
  return () => {
    activityEvents.forEach((event) =>
      window.removeEventListener(event, resetActivityTimer)
    );
    clearTimeout(inactivityTimeout);
  };
};

/**
 * Stops the inactivity watcher and clears any pending timeout.
 */
export const stopInactivityWatcher = () => {
  clearTimeout(inactivityTimeout);
  console.log("Inactivity watcher stopped.");
};
