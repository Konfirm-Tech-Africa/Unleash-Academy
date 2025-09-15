// src/services/getUserProfile.js

/**
 * getUserProfile Function
 * Fetches the user's profile data from the backend API.
 *
 * @returns {Promise<{user: object, profile: object | null} | null>}
 */
export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("getUserProfile: No token found. User is unauthenticated.");
      return null;
    }

    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
    const url = `${baseUrl}/profile`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    // Handle token-related authentication issues first.
    if (response.status === 401) {
      console.warn("getUserProfile: Token expired or invalid (401). Clearing session data.");
      // Clear all session-related items
      localStorage.clear(); 
      return null;
    }

    // Attempt to parse the JSON response.
    const result = await response.json();
    console.log("Fetched user:", result.profile);
    console.log("getUserProfile: Fetched user profile data from getUserProfile:", result);

    // Check for success or specific known errors from the backend.
    if (response.ok) {
      // Successful response, ensure user data exists.
      console.log(result)
      if (!result.profile) {
        console.error("getUserProfile: Successful response but missing 'profile' data.");
        return null;
      }
      return { user: result || null };
    }

    // Handle specific, non-OK backend errors.
    switch (response.status) {
      case 400:
        if (result.message === "Unsupported user role") {
          console.warn("getUserProfile: Unsupported user role (400).");
          return null;
        }
        break;
      case 404:
        if (result.message === "User not found") {
          console.warn("getUserProfile: User not found (404).");
          return null;
        }
        break;
      default:
        break;
    }

    // For any other unhandled error, throw a new error with a descriptive message.
    const errorMessage = result.message || `Failed to fetch profile with status: ${response.status}`;
    throw new Error(errorMessage);

  } catch (error) {
    // Catch fetch network errors or re-thrown errors.
    console.error(`getUserProfile: Error during profile fetch: ${error.message}`);
    // Re-throw the error to allow the calling component to handle it.
    throw error;
  }
};