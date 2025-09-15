/**
 * constants.js
 * Defines various constants used throughout the application.
 */

export const APP_NAME = "Quiqerr";

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REQUEST_OTP: '/otp/resend',
    VERIFY_OTP: '/otp/verify',
    SET_PASSWORD: '/auth/reset-password',
    FORGOT_PASSWORD: '/auth/request-password-reset',
  },
  RIDES: {
    ESTIMATE_FARE: '/ride/estimate-fare',
    REQUEST_RIDE: '/ride/request',
    GET_HISTORY: '/ride/history',
    GET_DETAILS: '/ride/details',
    CANCEL_RIDE: '/ride/cancel',
    RATE_DRIVER: '/ride/rate-driver',
  },
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    GET_PAYMENT_METHODS: '/user/payment-methods',
    ADD_PAYMENT_METHOD: '/user/payment-methods',
    REMOVE_PAYMENT_METHOD: '/user/payment-methods',
    SET_DEFAULT_PAYMENT_METHOD: '/user/payment-methods/default',
    GET_TRANSACTIONS: '/user/transactions',
  },
  NOTIFICATIONS: {
    GET_ALL: '/notifications',
    MARK_READ: '/notifications/mark-read',
  },
};

export const VEHICLE_TYPES = [
  { id: 'standard_car', name: 'Standard', icon: 'car' },
  { id: 'premium_car', name: 'Premium', icon: 'car' },
  { id: 'motorcycle', name: 'Motorcycle', icon: 'motorcycle' },
  { id: 'bus', name: 'Bus', icon: 'bus' },
];

export const RIDE_STATUSES = {
  PENDING: 'Pending',
  SEARCHING: 'Searching Driver',
  DRIVER_EN_ROUTE: 'Driver En Route',
  ARRIVED: 'Arrived',
  ON_TRIP: 'On Trip',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export const REFERRAL_CODE = "QUIQERR2025";

// Payment Gateway Public Keys (for client-side integration)
export const PAYSTACK_PUBLIC_KEY = "pk_live_34b23609e71106ac8378d9a817e201f3577f41a0";
export const FLUTTERWAVE_PUBLIC_KEY = "FLWPUBK-cd64b81e9499a7872ee7a04da12e7c20-X";


// Other general constants like default map coordinates, app version, etc.
export const DEFAULT_MAP_CENTER = { lat: 7.822, lng: 4.541 }; // Osogbo, Osun, Nigeria
export const APP_VERSION = "1.0.0";