/**
 * navigationUtils.js
 * Provides helper functions for navigation within the application.
 */

/**
 * Generates a URL path for a given route and parameters.
 * In a web context, this could construct actual URL paths.
 * In a React Native context, it's more about internal route string generation.
 * @param {string} routeName - The name of the route.
 * @param {object} [params={}] - Optional parameters for the route.
 * @returns {string} The generated path string.
 */
export const getPathForRoute = (routeName, params = {}) => {
  // This is a simplified example. For complex apps, use a dedicated routing library.
  const queryString = Object.keys(params)
    .map(key => `${key}=${encodeURIComponent(JSON.stringify(params[key]))}`)
    .join('&');

  if (queryString) {
    return `${routeName}?${queryString}`;
  }
  return routeName;
};

/**
 * Parses route parameters from a path string (e.g., from a URL query string).
 * @param {string} path - The path string to parse.
 * @returns {object} An object containing parsed parameters.
 */
export const parsePathParams = (path) => {
  const parts = path.split('?');
  if (parts.length > 1) {
    const queryString = parts[1];
    const params = {};
    queryString.split('&').forEach(pair => {
      const [key, value] = pair.split('=');
      try {
        params[key] = JSON.parse(decodeURIComponent(value));
      } catch (e) {
        params[key] = decodeURIComponent(value); // Fallback for non-JSON strings
      }
    });
    return params;
  }
  return {};
};

// Example of how to use:
// import { getPathForRoute, parsePathParams } from './navigationUtils';
// const profilePath = getPathForRoute('Profile', { userId: '123' });
// const params = parsePathParams('Profile?userId=%22123%22');
