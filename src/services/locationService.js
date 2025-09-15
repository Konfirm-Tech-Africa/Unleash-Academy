import { toast } from "react-hot-toast";

/**
 * Location service wrapper for OpenStreetMap (Nominatim API).
 */
const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org";

const locationService = {
  /**
   * Get autocomplete place predictions from Nominatim.
   * @param {string} query - The search input text.
   * @param {object} [options] - Extra options like { countrycodes, limit }.
   * @returns {Promise<{ label: string, placeId: string, lat: number, lng: number, address: string }[]>}
   */
  getPlacePredictions: async (query, options = {}) => {
    try {
      if (!query) return [];

      const params = new URLSearchParams({
        q: query,
        format: "json",
        addressdetails: "1",
        limit: String(options.limit || 5),
        countrycodes: options.countrycodes || "NG",
        email: process.env.NOMINATIM_EMAIL || "", // optional but recommended
      });

      const res = await fetch(`${NOMINATIM_BASE_URL}/search?${params.toString()}`);
      const data = await res.json();

      if (!Array.isArray(data)) return [];

      return data.map((s) => ({
        label: s.display_name,
        placeId: s.place_id?.toString(),
        address: s.display_name,
        lat: parseFloat(s.lat),
        lng: parseFloat(s.lon),
      }));
    } catch (err) {
      console.error("Nominatim autocomplete error:", err);
      toast.error("Suggestions not available.");
      return [];
    }
  },

  /**
   * Geocode an address string into lat/lng + formatted address.
   */
  geocodeAddress: async (address) => {
    try {
      if (!address) return null;

      const params = new URLSearchParams({
        q: address,
        format: "json",
        addressdetails: "1",
        limit: "1",
        email: process.env.NOMINATIM_EMAIL || "",
      });

      const res = await fetch(`${NOMINATIM_BASE_URL}/search?${params.toString()}`);
      const data = await res.json();

      if (!data[0]) {
        toast.error("Could not find the location for " + address);
        return null;
      }

      return {
        label: data[0].display_name,
        address: data[0].display_name,
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        placeId: data[0].place_id?.toString(),
      };
    } catch (err) {
      console.error("Geocode error:", err);
      toast.error("Could not geocode address.");
      return null;
    }
  },

  /**
   * Reverse geocode a lat/lng into a human-readable address.
   */
  reverseGeocodeLatLng: async ({ lat, lng }) => {
    try {
      const params = new URLSearchParams({
        lat: String(lat),
        lon: String(lng),
        format: "json",
        addressdetails: "1",
        email: process.env.NOMINATIM_EMAIL || "",
      });

      const res = await fetch(`${NOMINATIM_BASE_URL}/reverse?${params.toString()}`);
      const data = await res.json();

      if (!data || !data.display_name) {
        toast.error("Could not find address for your current location.");
        return null;
      }

      return {
        label: data.display_name,
        address: data.display_name,
        lat,
        lng,
        placeId: data.place_id?.toString(),
      };
    } catch (err) {
      console.error("Reverse geocode error:", err);
      toast.error("Could not reverse geocode location.");
      return null;
    }
  },

  /**
   * Get detailed info for a placeId.
   * (Nominatim doesn’t have a "details" API like Google, but we can lookup by place_id).
   */
  getPlaceDetails: async (placeId) => {
    try {
      if (!placeId) return null;

      const params = new URLSearchParams({
        place_id: placeId,
        format: "json",
        addressdetails: "1",
        email: process.env.NOMINATIM_EMAIL || "",
      });

      const res = await fetch(`${NOMINATIM_BASE_URL}/lookup?${params.toString()}`);
      const data = await res.json();

      if (!data[0]) {
        toast.error("Could not get place details.");
        return null;
      }


      

      return {
        label: data[0].display_name,
        name: data[0].display_name,
        address: data[0].display_name,
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        placeId: data[0].place_id?.toString(),
      };
    } catch (err) {
      console.error("Place details error:", err);
      toast.error("Could not get place details.");
      return null;
    }
  },
};

export default locationService;








// import { toast } from "react-hot-toast";
// /**
//  * Location service wrapper for Google Maps Places + Geocoding APIs
//  */
// let AutocompleteSuggestionLib = null;

// async function loadAutocompleteSuggestion(googleMapsApi) {
//   if (!AutocompleteSuggestionLib) {
//     const { AutocompleteSuggestion } = await googleMapsApi.maps.importLibrary("places");
//     AutocompleteSuggestionLib = AutocompleteSuggestion;
//   }
//   return AutocompleteSuggestionLib;
// }

// const locationService = {
//   /**
//    * Get autocomplete place predictions (Next-gen AutocompleteSuggestion API).
//    * @param {string} query - The search input text.
//    * @param {any} googleMapsApi - The loaded google maps JS API.
//    * @param {object} [options] - Extra options like { includedRegionCodes, locationBias }.
//    * @returns {Promise<{ label: string, placeId: string }[]>}
//    */
//   getPlacePredictions: async (query, googleMapsApi, options = {}) => {
//     try {
//       if (!googleMapsApi?.maps?.places) {
//         console.error("Google Maps Places API not available.");
//         return [];
//       }

//       const AutocompleteSuggestion = await loadAutocompleteSuggestion(googleMapsApi);

//       const { suggestions = [] } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
//         input: query,
//         ...options,
//       });

//       if (!Array.isArray(suggestions)) return [];

//       return suggestions.map((s) => ({
//         label: `${s.placePrediction.mainText.text}, ${s.placePrediction.secondaryText?.text ?? ""}`,
//         placeId: s.placePrediction.placeId,
//         address: s.placePrediction.secondaryText?.text ?? "",
//       }));
//     } catch (err) {
//       console.error("AutocompleteSuggestion error:", err);
//       toast.error("Suggestions not available.");
//       return [];
//     }
//   },

//   /**
//    * Geocode an address string into lat/lng + formatted address.
//    */
//   geocodeAddress: async (address, googleMapsApi) => {
//     return new Promise((resolve) => {
//       if (!googleMapsApi?.maps) {
//         console.error("Google Maps API not available.", address);
//         resolve(null);
//         return;
//       }

//       const { GeocoderStatus } = googleMapsApi.maps;
//       const geocoder = new googleMapsApi.maps.Geocoder();

//       geocoder.geocode({ address }, (results, status) => {
//         if (status === GeocoderStatus.OK && results[0]) {
//           const { lat, lng } = results[0].geometry.location;
//           resolve({
//             label: results[0].formatted_address,
//             address: results[0].formatted_address,
//             lat: lat(),
//             lng: lng(),
//             placeId: results[0].place_id,
//           });
//         } else {
//           console.error("Geocode failed:", status);
//           toast.error("Could not find the location for " + address);
//           resolve(null);
//         }
//       });
//     });
//   },

//   /**
//    * Reverse geocode a lat/lng into a human-readable address.
//    */
//   reverseGeocodeLatLng: async (latLng, googleMapsApi) => {
//     return new Promise((resolve) => {
//       if (!googleMapsApi?.maps) {
//         console.error("Google Maps API not available.");
//         resolve(null);
//         return;
//       }

//       const { GeocoderStatus } = googleMapsApi.maps;
//       const geocoder = new googleMapsApi.maps.Geocoder();

//       geocoder.geocode({ location: latLng }, (results, status) => {
//         if (status === GeocoderStatus.OK && results[0]) {
//           const { lat, lng } = results[0].geometry.location;
//           resolve({
//             label: results[0].formatted_address,
//             address: results[0].formatted_address,
//             lat: lat(),
//             lng: lng(),
//             placeId: results[0].place_id,
//           });
//         } else {
//           console.error("Reverse geocode failed:", status);
//           toast.error("Could not find address for your current location.");
//           resolve(null);
//         }
//       });
//     });
//   },

//   /**
//    * Get detailed info for a placeId.
//    */
//   getPlaceDetails: async (placeId, googleMapsApi) => {
//     return new Promise((resolve) => {
//       if (!googleMapsApi?.maps?.places) {
//         console.error("Google Maps Places API not available.");
//         resolve(null);
//         return;
//       }

//       const map = document.createElement("div"); // PlacesService needs a map or div
//       const service = new googleMapsApi.maps.places.PlacesService(map);

//       service.getDetails(
//         { placeId, fields: ["name", "geometry", "formatted_address", "place_id"] },
//         (result, status) => {
//           if (status === googleMapsApi.maps.places.PlacesServiceStatus.OK && result) {
//             const { lat, lng } = result.geometry.location;
//             resolve({
//               label: result.name,
//               name: result.name,
//               address: result.formatted_address,
//               lat: lat(),
//               lng: lng(),
//               placeId: result.place_id,
//             });
//           } else {
//             console.error("Place details failed:", status);
//             toast.error("Could not get place details.");
//             resolve(null);
//           }
//         }
//       );
//     });
//   },
// };

// export default locationService;
