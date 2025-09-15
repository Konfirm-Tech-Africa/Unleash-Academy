"use client";

import React, { useState, useEffect, useRef } from "react";
import { FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
import { Button } from "../../components/common/Button";
import { InputField } from "../../components/common/InputField";
import { SuggestionChips } from "../../components/SuggestionChips";
import { toast, Toaster } from "react-hot-toast";
import { CurrentLocationButton } from "@/components/map/CurrentLocationButton";

// -----------------
// Debounce hook
// -----------------
function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

// -----------------
// Haversine distance
// -----------------
function getDistance(lat1, lon1, lat2, lon2) {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// -----------------
// POI Icon Map
// -----------------
const poiIcons = {
  restaurant: "🍴",
  bank: "🏦",
  hospital: "🏥",
  school: "🏫",
  fuel: "⛽",
  cafe: "☕",
  pharmacy: "💊",
  supermarket: "🛒",
  default: "📍",
};

function getPOIIcon(tags = {}) {
  const category =
    tags?.amenity || tags?.shop || tags?.tourism || tags?.leisure || tags?.office;
  if (!category) return poiIcons.default;
  return poiIcons[category] || poiIcons.default;
}

export function ChooseLocationScreen({ navigateTo, onBack, onConfirm, routeParams, user }) {
  const [pickupText, setPickupText] = useState(routeParams?.initialPickupText || "");
  const [dropoffText, setDropoffText] = useState(routeParams?.initialDropoffText || "");
  const [pickupLocation, setPickupLocation] = useState(routeParams?.initialPickup || null);
  const [dropoffLocation, setDropoffLocation] = useState(routeParams?.initialDropoff || null);
  const [suggestions, setSuggestions] = useState([]);
  const [currentSearchType, setCurrentSearchType] = useState(null);
  const [stateFilter, setStateFilter] = useState("");
  const cacheRef = useRef({});

  const debouncedPickup = useDebounce(pickupText);
  const debouncedDropoff = useDebounce(dropoffText);

  // -----------------
  // Fetch autocomplete suggestions
  // -----------------
  const fetchSuggestions = async (text) => {
    if (!text) return [];
    if (cacheRef.current[text]) return cacheRef.current[text];

    try {
      let url = `https://us1.locationiq.com/v1/autocomplete.php?key=${process.env.NEXT_PUBLIC_LOCATIONIQ_KEY}&q=${encodeURIComponent(
        text
      )}&format=json&addressdetails=1&limit=5&countrycodes=ng`;

      if (pickupLocation) url += `&lat=${pickupLocation.lat}&lon=${pickupLocation.lng}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!Array.isArray(data)) {
        console.warn("LocationIQ returned unexpected data:", data);
        return [];
      }

      let filtered = stateFilter
        ? data.filter((item) =>
            (item.address?.state || "")
              .toLowerCase()
              .includes(stateFilter.toLowerCase())
          )
        : data;

      if (currentSearchType === "dropoff" && pickupLocation) {
        filtered.sort((a, b) => {
          const distA = getDistance(pickupLocation.lat, pickupLocation.lng, parseFloat(a.lat), parseFloat(a.lon));
          const distB = getDistance(pickupLocation.lat, pickupLocation.lng, parseFloat(b.lat), parseFloat(b.lon));
          return distA - distB;
        });
      }

      cacheRef.current[text] = filtered;
      return filtered;
    } catch (err) {
      console.error("LocationIQ autocomplete error:", err);
      return [];
    }
  };

  // -----------------
  // Fetch Nearby Places
  // -----------------
  const fetchNearbyPlaces = async (lat, lon) => {
    try {
      const categories = ["restaurant", "bank", "hospital", "school", "fuel"];
      const url = `https://us1.locationiq.com/v1/nearby.php?key=${process.env.NEXT_PUBLIC_LOCATIONIQ_KEY}&lat=${lat}&lon=${lon}&tag=${categories.join(
        ","
      )}&radius=2000&format=json`;

      const res = await fetch(url);
      const data = await res.json();

      if (!Array.isArray(data)) return [];

      return data.map((place) => ({
        ...place,
        display_name: place.name || place.display_name,
        isPOI: true,
        icon: getPOIIcon(place),
      }));
    } catch (err) {
      console.error("Nearby places fetch error:", err);
      return [];
    }
  };

  // -----------------
  // Handle suggestions
  // -----------------
  useEffect(() => {
    const query = currentSearchType === "pickup" ? debouncedPickup : debouncedDropoff;

    if (query && query.length > 1) {
      fetchSuggestions(query).then(async (autoResults) => {
        if (pickupLocation) {
          const nearby = await fetchNearbyPlaces(pickupLocation.lat, pickupLocation.lng);
          setSuggestions([...autoResults, ...nearby]);
        } else {
          setSuggestions(autoResults);
        }
      });
    } else if (pickupLocation && currentSearchType === "dropoff") {
      fetchNearbyPlaces(pickupLocation.lat, pickupLocation.lng).then(setSuggestions);
    } else {
      setSuggestions([]);
    }
  }, [debouncedPickup, debouncedDropoff, currentSearchType, stateFilter, pickupLocation]);

  // -----------------
  // Select suggestion
  // -----------------
  const handlePlaceSelect = (s) => {
    const locationData = {
      lat: parseFloat(s.lat),
      lng: parseFloat(s.lon),
      address: s.display_name,
      state: s.address?.state || "",
    };

    if (currentSearchType === "pickup") {
      setPickupLocation(locationData);
      setPickupText(locationData.address);
      setStateFilter(locationData.state);
    } else {
      setDropoffLocation(locationData);
      setDropoffText(locationData.address);
    }

    setSuggestions([]);
    toast.success(s.isPOI ? "Nearby place selected!" : "Location set!");
  };

  // -----------------
  // Confirm (schema-correct payload)
  // -----------------
  const handleConfirmLocations = () => {
    if (!pickupLocation || !dropoffLocation) {
      toast.error("Select both pickup and drop-off");
      return;
    }

    const rideRequestPayload = {
      customer: user?.id,
      rideRequestType: "Car",
      pickup: {
        address: pickupLocation.address,
        location: {
          type: "Point",
          coordinates: [parseFloat(pickupLocation.lng), parseFloat(pickupLocation.lat)],
        },
      },
      dropoff: {
        address: dropoffLocation.address,
        location: {
          type: "Point",
          coordinates: [parseFloat(dropoffLocation.lng), parseFloat(dropoffLocation.lat)],
        },
      },
    };

    console.log("📦 Ride Request Payload:", JSON.stringify(rideRequestPayload, null, 2));

    if (typeof navigateTo === "function") {
      navigateTo("MainApp", { rideRequest: rideRequestPayload });
    } else if (typeof onConfirm === "function") {
      onConfirm(rideRequestPayload);
    }

    toast.success("✅ Ride request ready!");
  };

  // -----------------
  // UI
  // -----------------
  return (
    <div className="flex flex-col h-screen bg-gray-50 relative">
      <Toaster position="top-center" />

      <div className="p-4 z-10 bg-white shadow-md space-y-4">
        <div className="flex flex-col">
          <InputField
            id="pickup"
            label="Pickup"
            placeholder="Enter pickup location"
            value={pickupText}
            onChange={(e) => { setPickupText(e.target.value); setCurrentSearchType("pickup"); }}
            onFocus={() => setCurrentSearchType("pickup")}
            icon={<FaLocationArrow className="text-green-500" />}
          />
          <CurrentLocationButton
            onLocationDetect={(location) => {
              setPickupLocation(location);
              setPickupText(location.address);
              setStateFilter(location.state);
              toast.success("Pickup location set to current GPS!");
            }}
          />
        </div>

        <InputField
          id="dropoff"
          label="Dropoff"
          placeholder="Enter dropoff location"
          value={dropoffText}
          onChange={(e) => { setDropoffText(e.target.value); setCurrentSearchType("dropoff"); }}
          onFocus={() => setCurrentSearchType("dropoff")}
          icon={<FaMapMarkerAlt className="text-red-500" />}
        />

        {suggestions.length > 0 && (
          <div className="mt-2">
            <SuggestionChips
              suggestions={suggestions.map((s) => ({
                display_name: (s.icon || poiIcons.default) + " " + s.display_name,
                osm_id: (s.osm_id || "poi") + "-" + (s.place_id || s.lat + s.lon),
                raw: s,
              }))}
              onSelectSuggestion={(s) => handlePlaceSelect(s.raw)}
            />
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 z-10 bg-white shadow-md flex justify-between gap-4">
        <Button variant="secondary" size="lg" className="flex-1" onClick={onBack}>Back</Button>
        <Button
          variant="primary"
          size="lg"
          className="flex-1"
          onClick={handleConfirmLocations}
          disabled={!pickupLocation || !dropoffLocation}
        >
          Confirm Locations
        </Button>
      </div>
    </div>
  );
}
