import axios from 'axios';

const authApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach token if present
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

const authService = {
  // --- Sign In ---
  signIn: async (email, password, phoneNumber = null) => {
    const payload = email ? { email, password } : { phoneNumber, password };
    try {
      const response = await authApi.post('/auth/login', payload);

      return {
        success: true,
        accessToken: response.data.accessToken,
        refreshToken: response.data.refreshToken,
        user: response.data.user,
        message: response.data.message || 'Login successful.',
        statusCode: response.status,
      };
    } catch (error) {
      console.error("AuthService signIn error:", error);
      if (error.response) {
        return {
          success: false,
          accessToken: null,
          refreshToken: null,
          user: null,
          message: error.response.data.message || 'Login failed.',
          statusCode: error.response.status,
        };
      } else if (error.request) {
        return {
          success: false,
          accessToken: null,
          refreshToken: null,
          user: null,
          message: 'No response from server. Please check your network connection.',
          statusCode: 0,
        };
      }
      return {
        success: false,
        accessToken: null,
        refreshToken: null,
        user: null,
        message: error.message || 'Unexpected client-side error.',
        statusCode: 0,
      };
    }
  },

  // --- Verify OTP ---
  verifyOtp: async (identifier, otp) => {
    const payload = identifier.includes('@') ? { email: identifier, otp } : { phoneNumber: identifier, otp };
    try {
      const response = await authApi.post('/otp/verify', payload);
      return {
        success: true,
        accessToken: response.data.accessToken, // Assuming verify also returns tokens/user
        refreshToken: response.data.refreshToken,
        user: response.data.user,
        message: response.data.message || 'OTP verified successfully.',
        statusCode: response.status
      };
    } catch (error) {
      console.error("AuthService verifyOtp error:", error);
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Failed to verify OTP.', statusCode: error.response.status };
      }
      return { success: false, message: error.message || 'An unexpected error occurred during OTP verification.' };
    }
  },

  // --- Request OTP (Added this as it was used in SignInScreen) ---
  requestOtp: async (identifier) => {
    const payload = identifier.includes('@') ? { email: identifier } : { phoneNumber: identifier };
    try {
      const response = await authApi.post('/otp/request', payload); // Assuming /otp/request endpoint
      return {
        success: true,
        message: response.data.message || 'OTP sent successfully.',
        statusCode: response.status
      };
    } catch (error) {
      console.error("AuthService requestOtp error:", error);
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Failed to request OTP.', statusCode: error.response.status };
      }
      return { success: false, message: error.message || 'An unexpected error occurred during OTP request.' };
    }
  },

  // --- Get User Profile ---
  getUserProfile: async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        // Do not throw an error here, let the calling component handle the null return
        console.warn("AuthService: No token found for getUserProfile.");
        return null; // Return null if no token, indicating unauthenticated
      }

      const response = await authApi.get('/profile'); // Assuming '/profile' endpoint returns { user, profile }
      // Return the full response data if successful
      return {
        success: true,
        user: response.data,
        message: response.data.message || 'Profile fetched successfully.',
        statusCode: response.status
      };
    } catch (error) {
      console.error("AuthService getUserProfile failed:", error.response?.data || error.message);
      if (error.response?.status === 401) {
        // If 401, clear token and let DashboardPage redirect
        localStorage.clear();
        // Do NOT redirect here. Let the component that called getUserProfile handle redirection.
        return { success: false, message: "Authentication expired. Please log in again.", statusCode: 401 };
      }
      return { success: false, message: error.response?.data?.message || 'Failed to fetch user profile.', statusCode: error.response?.status || 0 };
    }
  },

  // --- Forgot Password ---
  forgotPassword: async (email = null, phoneNumber = null) => {
    const payload = email ? { email } : { phoneNumber };
    try {
      const response = await authApi.post('/auth/request-password-reset', payload); // Assuming this endpoint
      return {
        success: true,
        message: response.data.message || 'Password reset link sent.',
        statusCode: response.status
      };
    } catch (error) {
      console.error("AuthService forgotPassword error:", error);
      if (error.response) {
        return { success: false, message: error.response.data.message || 'Failed to initiate password reset.', statusCode: error.response.status };
      }
      return { success: false, message: error.message || 'An unexpected error occurred during password reset request.' };
    }
  },

  // --- Social Sign In (Simulated) ---
  socialSignIn: async (provider) => {
    console.log(`Simulating social sign-in with ${provider}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, message: `${provider} sign-in successful (simulated)!` };
  }
};

export default authService;