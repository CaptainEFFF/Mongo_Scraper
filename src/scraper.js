import axios from 'axios';

/**
 * Creates a more informative error from an axios error object.
 * This helps in debugging and showing better messages to the user.
 *
 * @param {Error} error - The original error object from axios.
 * @param {string} url - The URL that was being fetched.
 * @returns {Error} A new Error object with a user-friendly message.
 */
const createScraperError = (error, url) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx.
    const { status } = error.response;
    return new Error(`Request to ${url} failed with status code ${status}.`);
  }

  if (error.request) {
    // The request was made but no response was received. This usually
    // means a network error (e.g., DNS lookup failure, no connection).
    return new Error(`Network error: Could not get a response from ${url}. Please check your internet connection.`);
  }

  // Something happened in setting up the request that triggered an Error.
  return new Error(`Failed to set up request for ${url}: ${error.message}`);
};

/**
 * Fetches the HTML content of a given URL.
 * It includes a realistic User-Agent and a timeout to prevent hangs.
 *
 * @param {string} url - The URL of the page to scrape.
 * @returns {Promise<string>} A promise that resolves with the HTML content.
 * @throws {Error} Throws a detailed, user-friendly error if the request fails for any reason.
 */
export const fetchPage = async (url) => {
  try {
    const response = await axios.get(url, {
      headers: {
        // Setting a common User-Agent can help avoid being blocked by some sites.
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      },
      // A timeout prevents the request from hanging indefinitely.
      timeout: 10000, // 10 seconds
    });
    return response.data;
  } catch (error) {
    // We catch the raw axios error and throw our own, more helpful error.
    throw createScraperError(error, url);
  }
};