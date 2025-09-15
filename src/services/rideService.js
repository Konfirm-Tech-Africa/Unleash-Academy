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
      // Helper function to get lat/lng from various location formats
      const getLatLng = (location) => {
        if (!location) return {};
        // Check for GeoJSON format
        if (location.location?.coordinates) {
          return { lat: location.location.coordinates[1], lng: location.location.coordinates[0] };
        }
        // Check for standard lat/lng format
        if (typeof location.lat === 'number' && typeof location.lng === 'number') {
          return { lat: location.lat, lng: location.lng };
        }
        return {};
      };

      const pickup = getLatLng(rideDetails.pickupLocation);
      const dropoff = getLatLng(rideDetails.dropoffLocation);
      
      const payload = {
        ...rideDetails,
        pickupLocation: { ...pickup, address: rideDetails.pickupLocation.address },
        dropoffLocation: { ...dropoff, address: rideDetails.dropoffLocation.address },
        rideRequestType: mapToBackendType(rideDetails.rideRequestType),
      };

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
