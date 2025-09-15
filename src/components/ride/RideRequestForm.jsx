import React, { useState } from 'react';
import { InputField } from '../common/InputField';
import { Button } from '../common/Button';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

/**
 * Ride request form using OSM/Nominatim for location search & reverse geocoding.
 */
export function RideRequestForm({
  onSubmit,
  loading = false,
  currentLocation,
  onDetectCurrentLocation
}) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [notes, setNotes] = useState('');
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState([]);

  // Fetch suggestions from OSM Nominatim
  const fetchSuggestions = async (input, setSuggestions) => {
    if (!input) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}&addressdetails=1&limit=5`,
        { headers: { 'User-Agent': 'quiqerr-app/1.0 (your_email@example.com)' } }
      );
      const data = await res.json();
      setSuggestions(
        data.map((place) => ({
          displayName: place.display_name,
          lat: place.lat,
          lon: place.lon,
        }))
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch location suggestions.");
    }
  };

  // Handle pickup input change
  const handlePickupChange = (e) => {
    const value = e.target.value;
    setPickup(value);
    fetchSuggestions(value, setPickupSuggestions);
  };

  // Handle dropoff input change
  const handleDropoffChange = (e) => {
    const value = e.target.value;
    setDropoff(value);
    fetchSuggestions(value, setDropoffSuggestions);
  };

  // Handle suggestion click
  const handlePickupSuggestionClick = (suggestion) => {
    setPickup(suggestion.displayName);
    setPickupSuggestions([]);
  };
  const handleDropoffSuggestionClick = (suggestion) => {
    setDropoff(suggestion.displayName);
    setDropoffSuggestions([]);
  };

  // Handle current location for pickup
  const handleUseCurrentLocation = async () => {
    if (onDetectCurrentLocation) {
      const location = await onDetectCurrentLocation();
      if (location?.address) {
        setPickup(location.address);
        setPickupSuggestions([]);
      }
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`,
              { headers: { 'User-Agent': 'quiqerr-app/1.0 (your_email@example.com)' } }
            );
            const data = await res.json();
            setPickup(data.display_name || "My location");
            setPickupSuggestions([]);
          } catch {
            toast.error("Could not determine your address.");
          }
        },
        () => toast.error("Unable to access your location.")
      );
    } else {
      toast.error("Geolocation not supported.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pickup || !dropoff || !pickupDate || !pickupTime) {
      toast.error("Please fill in all required fields.");
      return;
    }
    onSubmit({ pickup, dropoff, pickupDate, pickupTime, notes });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Schedule Your Ride</h3>

      {/* Pickup Location */}
      <div className="relative">
        <InputField
          id="pickup"
          label="Pickup Location"
          type="text"
          placeholder="Enter pickup location"
          value={pickup}
          onChange={handlePickupChange}
          required
          icon={<FaMapMarkerAlt className="text-green-500" />}
        />
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          className="absolute right-2 top-8 text-xs text-blue-600 hover:underline"
        >
          Use Current Location
        </button>
        {pickupSuggestions.length > 0 && (
          <div className="absolute z-10 bg-white border border-gray-200 rounded shadow w-full mt-1">
            {pickupSuggestions.map((s, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={() => handlePickupSuggestionClick(s)}
              >
                {s.displayName}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dropoff Location */}
      <div className="relative">
        <InputField
          id="dropoff"
          label="Dropoff Location"
          type="text"
          placeholder="Enter dropoff location"
          value={dropoff}
          onChange={handleDropoffChange}
          required
          icon={<FaMapMarkerAlt className="text-red-500" />}
        />
        {dropoffSuggestions.length > 0 && (
          <div className="absolute z-10 bg-white border border-gray-200 rounded shadow w-full mt-1">
            {dropoffSuggestions.map((s, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={() => handleDropoffSuggestionClick(s)}
              >
                {s.displayName}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Date + Time */}
      <InputField
        id="pickupDate"
        label="Pickup Date"
        type="date"
        value={pickupDate}
        onChange={(e) => setPickupDate(e.target.value)}
        required
        icon={<FaCalendarAlt className="text-gray-400" />}
      />
      <InputField
        id="pickupTime"
        label="Pickup Time"
        type="time"
        value={pickupTime}
        onChange={(e) => setPickupTime(e.target.value)}
        required
        icon={<FaClock className="text-gray-400" />}
      />

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes for Driver (Optional)
        </label>
        <textarea
          id="notes"
          placeholder="e.g., 'Please wait by the main gate.'"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-[80px] w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-green-500 focus:border-green-500 text-gray-900"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={loading}
        disabled={loading || !pickup || !dropoff || !pickupDate || !pickupTime}
        className="w-full"
      >
        {loading ? 'Submitting Request...' : 'Confirm Request'}
      </Button>
    </form>
  );
}










// import React, { useState } from 'react';
// import { InputField } from '../common/InputField';
// import { Button } from '../common/Button';
// import { FaCalendarAlt, FaClock, FaCommentDots, FaMapMarkerAlt } from 'react-icons/fa';
// import { toast } from 'react-hot-toast';

// /**
//  * A detailed form for requesting a ride, including pickup/dropoff, date, time, and notes.
//  * Integrates with Google Maps for location suggestions and current location.
//  * @param {object} props - Component props.
//  * @param {function} props.onSubmit - Callback function when the form is submitted.
//  * @param {boolean} [props.loading=false] - Loading state for the submit button.
//  * @param {function} [props.onLocationSuggest] - Callback for location suggestions (optional).
//  * @param {object} [props.googleMapsApi] - Google Maps API object (optional).
//  */
// export function RideRequestForm({
//   onSubmit,
//   loading = false,
//   onLocationSuggest,
//   googleMapsApi,
//   currentLocation,
//   onDetectCurrentLocation
// }) {
//   const [pickup, setPickup] = useState('');
//   const [dropoff, setDropoff] = useState('');
//   const [pickupDate, setPickupDate] = useState('');
//   const [pickupTime, setPickupTime] = useState('');
//   const [notes, setNotes] = useState('');
//   const [pickupSuggestions, setPickupSuggestions] = useState([]);
//   const [dropoffSuggestions, setDropoffSuggestions] = useState([]);

//   // Helper: fetch suggestions from Google Places Autocomplete
//   const fetchSuggestions = async (input, setSuggestions) => {
//     if (!googleMapsApi || !googleMapsApi.maps || !googleMapsApi.maps.places) {
//       setSuggestions([]);
//       return;
//     }
//     if (!input) {
//       setSuggestions([]);
//       return;
//     }
//     const service = new googleMapsApi.maps.places.AutocompleteService();
//     service.getPlacePredictions({ input }, (predictions, status) => {
//       if (status === googleMapsApi.maps.places.PlacesServiceStatus.OK && predictions) {
//         setSuggestions(predictions.map((p) => p.description));
//       } else {
//         setSuggestions([]);
//       }
//     });
//   };

//   // Handle pickup input change and fetch suggestions
//   const handlePickupChange = (e) => {
//     const value = e.target.value;
//     setPickup(value);
//     fetchSuggestions(value, setPickupSuggestions);
//   };

//   // Handle dropoff input change and fetch suggestions
//   const handleDropoffChange = (e) => {
//     const value = e.target.value;
//     setDropoff(value);
//     fetchSuggestions(value, setDropoffSuggestions);
//   };

//   // Handle suggestion click
//   const handlePickupSuggestionClick = (suggestion) => {
//     setPickup(suggestion);
//     setPickupSuggestions([]);
//   };
//   const handleDropoffSuggestionClick = (suggestion) => {
//     setDropoff(suggestion);
//     setDropoffSuggestions([]);
//   };

//   // Handle current location for pickup
//   const handleUseCurrentLocation = async () => {
//     if (onDetectCurrentLocation) {
//       const location = await onDetectCurrentLocation();
//       if (location && location.address) {
//         setPickup(location.address);
//         setPickupSuggestions([]);
//       } else {
//         toast.error("Could not detect your current location.");
//       }
//     } else if (navigator.geolocation && googleMapsApi) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const latLng = {
//             lat: position.coords.latitude,
//             lng: position.coords.longitude,
//           };
//           const geocoder = new googleMapsApi.maps.Geocoder();
//           geocoder.geocode({ location: latLng }, (results, status) => {
//             if (status === googleMapsApi.maps.GeocoderStatus.OK && results[0]) {
//               setPickup(results[0].formatted_address);
//               setPickupSuggestions([]);
//             } else {
//               toast.error("Could not determine your address.");
//             }
//           });
//         },
//         () => {
//           toast.error("Unable to access your location.");
//         }
//       );
//     } else {
//       toast.error("Geolocation or Google Maps API not available.");
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!pickup || !dropoff || !pickupDate || !pickupTime) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }
//     onSubmit({ pickup, dropoff, pickupDate, pickupTime, notes });
//   };

//   return (
//     <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
//       <h3 className="text-xl font-bold text-gray-800 mb-4">Schedule Your Ride</h3>

//       {/* Pickup Location */}
//       <div className="relative">
//         <InputField
//           id="pickup"
//           label="Pickup Location"
//           type="text"
//           placeholder="Enter pickup location"
//           value={pickup}
//           onChange={handlePickupChange}
//           required
//           icon={<FaMapMarkerAlt className="text-green-500" />}
//         />
//         <button
//           type="button"
//           onClick={handleUseCurrentLocation}
//           className="absolute right-2 top-8 text-xs text-blue-600 hover:underline"
//         >
//           Use Current Location
//         </button>
//         {pickupSuggestions.length > 0 && (
//           <div className="absolute z-10 bg-white border border-gray-200 rounded shadow w-full mt-1">
//             {pickupSuggestions.map((suggestion) => (
//               <div
//                 key={suggestion}
//                 className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
//                 onClick={() => handlePickupSuggestionClick(suggestion)}
//               >
//                 {suggestion}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Dropoff Location */}
//       <div className="relative">
//         <InputField
//           id="dropoff"
//           label="Dropoff Location"
//           type="text"
//           placeholder="Enter dropoff location"
//           value={dropoff}
//           onChange={handleDropoffChange}
//           required
//           icon={<FaMapMarkerAlt className="text-red-500" />}
//         />
//         {dropoffSuggestions.length > 0 && (
//           <div className="absolute z-10 bg-white border border-gray-200 rounded shadow w-full mt-1">
//             {dropoffSuggestions.map((suggestion) => (
//               <div
//                 key={suggestion}
//                 className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
//                 onClick={() => handleDropoffSuggestionClick(suggestion)}
//               >
//                 {suggestion}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <InputField
//         id="pickupDate"
//         label="Pickup Date"
//         type="date"
//         value={pickupDate}
//         onChange={(e) => setPickupDate(e.target.value)}
//         required
//         icon={<FaCalendarAlt className="text-gray-400" />}
//       />
//       <InputField
//         id="pickupTime"
//         label="Pickup Time"
//         type="time"
//         value={pickupTime}
//         onChange={(e) => setPickupTime(e.target.value)}
//         required
//         icon={<FaClock className="text-gray-400" />}
//       />
//       {/* Notes Field */}
//       <div>
//         <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
//           Notes for Driver (Optional)
//         </label>
//         <textarea
//           id="notes"
//           placeholder="e.g., 'Please wait by the main gate.'"
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           className="min-h-[80px] w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-green-500 focus:border-green-500 text-gray-900"
//         />
//       </div>

//       <Button
//         type="submit"
//         variant="primary"
//         size="lg"
//         loading={loading}
//         disabled={loading || !pickup || !dropoff || !pickupDate || !pickupTime}
//         className="w-full"
//       >
//         {loading ? 'Submitting Request...' : 'Confirm Request'}
//       </Button>
//     </form>
//   );
// }