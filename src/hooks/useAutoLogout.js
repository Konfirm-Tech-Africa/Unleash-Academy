import { useEffect, useRef, useCallback } from "react";
// Assuming you have a way to navigate, replace 'next/navigation' with your navigateTo function
// import { useRouter } from "next/navigation"; // If using Next.js router
// import { navigateTo } from '../navigation/AppNavigator'; // Example if navigateTo is globally accessible

/**
 * Custom React hook to implement auto-logout functionality based on user inactivity.
 * @param {number} [timeoutMinutes=15] - The inactivity duration in minutes after which the user is logged out.
 * @param {function} navigateTo - The navigation function from your AppNavigator.
 */
export default function useAutoLogout(timeoutMinutes = 15, navigateTo) {
  // const router = useRouter(); // If using Next.js router
  const logoutTimerRef = useRef(null);

  const logout = useCallback(() => {
    console.log("User inactive. Logging out...");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    // Use the passed navigateTo function
    if (navigateTo) {
      navigateTo("/auth"); // Redirect to sign-in page
    } else {
      console.warn("navigateTo function not provided to useAutoLogout. Cannot redirect.");
      // Fallback for web if navigateTo isn't available
      window.location.href = "/";
    }
  }, [navigateTo]);

  const resetTimer = useCallback(() => {
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }

    logoutTimerRef.current = setTimeout(() => {
      logout();
    }, timeoutMinutes * 60 * 1000); // Convert minutes to milliseconds
  }, [logout, timeoutMinutes]);

  useEffect(() => {
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"]; // Added touchstart for mobile

    // Initial reset when component mounts
    resetTimer();

    // Add event listeners for activity
    events.forEach((event) => window.addEventListener(event, resetTimer));

    // Cleanup function to remove event listeners and clear timer
    return () => {
      if (logoutTimerRef.current) {
        clearTimeout(logoutTimerRef.current);
      }
      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
    };
  }, [resetTimer]); // Dependency array includes resetTimer to re-run effect if resetTimer changes
}
