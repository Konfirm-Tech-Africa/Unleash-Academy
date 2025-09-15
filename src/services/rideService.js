import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const API_BASE_URL = `${BACKEND_URL}/ride/request`;

const rideApi = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

rideApi.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

const handleError = (err, fallback) => {
  console.error('Ride API error:', err.response?.data || err.message);
  throw new Error(err.response?.data?.message || fallback);
};

const mapToBackendType = (name) => {
  if (!name) return 'Car';
  const n = name.toLowerCase();
  if (['car', 'sedan', 'standard', 'premium', 'suv'].includes(n)) return 'Car';
  if (['motorcycle', 'bike'].includes(n)) return 'Motorcycle';
  return 'Car';
};

const rideService = {
  /**
   * Fetch fare estimations from backend with real addresses
   */
  getFareEstimations: async ({ pickupLocation, dropoffLocation }) => {
    try {
      const res = await rideApi.post('/preview', { pickupLocation, dropoffLocation });
      const data = res.data;
      if (!data?.availableOptions || data.availableOptions.length === 0) return [];

      return data.availableOptions.map((option, i) => ({
        id: option.type || `vehicle-${i}`,
        name: option.type || 'Standard',
        backendType: mapToBackendType(option.type),
        price: Number(option.fare || 0),
        eta: option.time || 0,
        distance: option.distance || 0,
        pickupAddress: data.pickupAddress || pickupLocation.address || pickupLocation.name,
        dropoffAddress: data.dropoffAddress || dropoffLocation.address || dropoffLocation.name,
        route: data.route || null,
        steps: data.steps || [],
      }));
    } catch (err) {
      handleError(err, 'Failed to get fare estimations.');
    }
  },

  requestRide: async (rideDetails) => {
    try {
      const payload = { ...rideDetails, rideRequestType: mapToBackendType(rideDetails.rideRequestType) };
      const res = await rideApi.post('/', payload);
      return res.data;
    } catch (err) {
      handleError(err, 'Failed to request ride.');
    }
  },

  getRideHistory: async (userId) => {
    try {
      const res = await rideApi.get(`/history/${userId}`);
      return res.data.rides;
    } catch (err) {
      handleError(err, 'Failed to fetch ride history.');
    }
  },

  submitDriverRating: async (rideId, driverId, rating, comment) => {
    try {
      const res = await rideApi.post(`/${rideId}/rate-driver`, { driverId, rating, comment });
      return res.data;
    } catch (err) {
      handleError(err, 'Failed to submit driver rating.');
    }
  },
};

export default rideService;










// import axios from 'axios';

// // The base URL for the ride service API.
// // It uses an environment variable, which is a good practice for configuration.
// const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
// if (!BACKEND_URL) {
//   throw new Error("Backend URL is not defined in environment variables.");
// }
// const API_BASE_URL = `${BACKEND_URL}/ride`;

// const rideApi = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//     // The Authorization header is expected to be set by an authService
//     // or an interceptor after a user has logged in.
//   },
// });

// /**
//  * A service module for handling all ride-related API calls.
//  */
// const rideService = {

//   /**
//    * Fetches fare estimations for a ride between a pickup and drop-off location.
//    * @param {object} pickup - The pickup location coordinates.
//    * @param {object} dropoff - The drop-off location coordinates.
//    * @returns {Promise<Array>} A promise that resolves with an array of vehicle estimations.
//    */
//   getFareEstimations: async (pickup, dropoff) => {
//     try {
//       const response = await rideApi.post('/preview', { pickup, dropoff });
//       return response.data.estimations;
//     } catch (error) {
//       console.error("Ride service getFareEstimations error:", error.response?.data || error.message);
//       throw new Error(error.response?.data?.message || "Failed to get fare estimations.");
//     }
//   },

//   /**
//    * Requests a new ride with the specified details.
//    * @param {object} rideDetails - The details for the ride to be requested.
//    * @returns {Promise<object>} A promise that resolves with the server's response.
//    */
//   requestRide: async (rideDetails) => {
//     try {
//       // The API call is to the /request endpoint, which is part of the baseURL.
//       const response = await rideApi.post('/request', rideDetails);
//       return response.data;
//     } catch (error) {
//       console.error("Ride service requestRide error:", error.response?.data || error.message);
//       throw new Error(error.response?.data?.message || "Failed to request ride.");
//     }
//   },

//   /**
//    * Fetches the ride history for a specific user.
//    * @param {string} userId - The unique identifier of the user.
//    * @returns {Promise<Array>} A promise that resolves with an array of ride history objects.
//    */
//   getRideHistory: async (userId) => {
//     try {
//       const response = await rideApi.get(`/history/${userId}`);
//       return response.data.rides;
//     } catch (error) {
//       console.error("Ride service getRideHistory error:", error.response?.data || error.message);
//       throw new Error(error.response?.data?.message || "Failed to fetch ride history.");
//     }
//   },

//   /**
//    * Submits a rating and optional comment for a completed ride and driver.
//    * @param {string} rideId - The unique ID of the ride.
//    * @param {string} driverId - The unique ID of the driver.
//    * @param {number} rating - The rating value (e.g., 1-5).
//    * @param {string} comment - An optional comment for the driver.
//    * @returns {Promise<object>} A promise that resolves with the server's response.
//    */
//   submitDriverRating: async (rideId, driverId, rating, comment) => {
//     try {
//       // Fix endpoint: should be /ride/:rideId/rate-driver for consistency
//       const response = await rideApi.post(`/${rideId}/rate-driver`, { driverId, rating, comment });
//       return response.data;
//     } catch (error) {
//       console.error("Ride service submitDriverRating error:", error.response?.data || error.message);
//       throw new Error(error.response?.data?.message || "Failed to submit rating.");
//     }
//   }
// };

// export default rideService;
