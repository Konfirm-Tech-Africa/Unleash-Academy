'use client';

import React, { useState } from 'react';
import { FaLocationArrow, FaSpinner } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

/**
 * Reverse-geocodes coordinates using LocationIQ and returns full address and state
 */
async function reverseGeocodeLatLng(lat, lon) {
  try {
    const response = await fetch(
      `https://us1.locationiq.com/v1/reverse.php?key=${process.env.NEXT_PUBLIC_LOCATIONIQ_KEY}&lat=${lat}&lon=${lon}&format=json&addressdetails=1`
    );

    if (!response.ok) throw new Error(`LocationIQ response not OK: ${response.status}`);

    const data = await response.json();

    const addressObj = data.address || {};
    const state = addressObj.state || '';
    const city = addressObj.city || addressObj.town || addressObj.village || '';
    const road = addressObj.road || '';
    const displayName = data.display_name || `Lat: ${lat.toFixed(6)}, Lng: ${lon.toFixed(6)}`;

    return { fullAddress: `${road ? road + ', ' : ''}${city}, ${state}`, state };
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
    return { fullAddress: `Lat: ${lat.toFixed(6)}, Lng: ${lon.toFixed(6)}`, state: '' };
  }
}

export const CurrentLocationButton = ({ onLocationDetect, buttonText = 'Use Current Location' }) => {
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState({ lat: null, lng: null });
  const [address, setAddress] = useState('');
  const [userState, setUserState] = useState('');
  const [stableCount, setStableCount] = useState(0);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setCoords({ lat: null, lng: null });
    setAddress('');
    setUserState('');
    setStableCount(0);

    const start = Date.now();
    const timeoutMs = 20000;
    let prevAddress = '';

    const successCallback = async (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      setCoords({ lat: latitude, lng: longitude });

      let currentAddress = '';
      let currentState = '';

      try {
        const result = await reverseGeocodeLatLng(latitude, longitude);
        currentAddress = result.fullAddress;
        currentState = result.state;
      } catch (err) {
        currentAddress = `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
      }

      setUserState(currentState);

      if (currentAddress !== prevAddress) {
        setAddress(currentAddress);
        prevAddress = currentAddress;
        setStableCount(0);
      } else {
        setStableCount((count) => count + 1);
      }

      // Stop when accuracy is good, or address is stable, or timeout
      if (accuracy <= 50 || stableCount >= 3 || Date.now() - start >= timeoutMs) {
        if (onLocationDetect) onLocationDetect({ lat: latitude, lng: longitude, address: currentAddress, state: currentState });
        toast.success('Current location detected!');
        setIsLocating(false);
        navigator.geolocation.clearWatch(watchId);
      }
    };

    const errorCallback = (error) => {
      console.error(error);
      toast.error('Unable to retrieve your location.');
      setIsLocating(false);
      navigator.geolocation.clearWatch(watchId);
    };

    const watchId = navigator.geolocation.watchPosition(successCallback, errorCallback, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: timeoutMs,
    });
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleDetectLocation}
        disabled={isLocating}
        aria-busy={isLocating}
        aria-live="polite"
        className={`flex items-center text-green-500 font-normal text-sm italic transition-colors duration-200 ${
          isLocating ? 'opacity-60 cursor-not-allowed' : ''
        }`}
      >
        {isLocating ? (
          <FaSpinner className="animate-spin mr-2" />
        ) : (
          <FaLocationArrow className="mr-2" />
        )}
        {buttonText}
      </button>

      {isLocating && coords.lat && coords.lng && (
        <div className="mt-1 text-xs text-gray-600">
          <div>Coordinates: {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}</div>
          {address && <div>Address: {address}</div>}
          {userState && <div>State: {userState}</div>}
          {!address && <div>Detecting address...</div>}
        </div>
      )}
    </div>
  );
};









// 'use client';

// import React, { useState } from 'react';
// import { FaLocationArrow, FaSpinner } from 'react-icons/fa';
// import { toast } from 'react-hot-toast';
// import reverseGeocodeLatLng from '@/services/locationService';

// /**
//  * A button component that, when clicked, attempts to get the user's current geolocation
//  * and then resolves its address using the locationService.
//  * @param {object} props - Component props.
//  * @param {function} props.onLocationDetect - Callback function that receives { lat, lng, address } on success.
//  * @param {object} props.googleMapsApi - The Google Maps API object (from GoogleMapsProvider).
//  * @param {string} [props.buttonText='Use Current Location'] - Text to display on the button.
//  */
// export const CurrentLocationButton = ({
//   onLocationDetect,
//   googleMapsApi,
//   buttonText = 'Use Current Location',
// }) => {
//   const [isLocating, setIsLocating] = useState(false);

//   const handleDetectLocation = async () => {
//     if (!navigator.geolocation) {
//       toast.error('Geolocation is not supported by your browser.');
//       return;
//     }
//     setIsLocating(true);
//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;
//         let address = '';
//         try {
//           address = await reverseGeocodeLatLng({ lat, lng }, googleMapsApi);
//         } catch (err) {
//           address = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
//         }
//         if (onLocationDetect) {
//           onLocationDetect({ lat, lng, address });
//         }
//         toast.success('Current location detected!');
//         setIsLocating(false);
//       },
//       (error) => {
//         toast.error('Unable to retrieve your location.');
//         setIsLocating(false);
//       },
//       { enableHighAccuracy: true, timeout: 7000, maximumAge: 0 }
//     );
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleDetectLocation}
//       disabled={isLocating}
//       aria-busy={isLocating}
//       aria-live="polite"
//       className={`flex items-center px-4 py-2 rounded-md bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-colors duration-200 ${
//         isLocating ? 'opacity-60 cursor-not-allowed' : ''
//       }`}
//     >
//       {isLocating ? (
//         <FaSpinner className="animate-spin mr-2" />
//       ) : (
//         <FaLocationArrow className="mr-2" />
//       )}
//       {buttonText}
//     </button>
//   );
// };

