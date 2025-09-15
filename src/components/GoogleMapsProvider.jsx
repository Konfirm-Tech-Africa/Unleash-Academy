"use client";
import React from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { FaSpinner } from "react-icons/fa";

const libraries = ["places", "geometry"];

export function GoogleMapsProvider({ children }) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script-central",
    googleMapsApiKey: process.env.NEXT_PUBLIC_Maps_API_KEY,
    libraries,
    language: "en",
    region: "US",
  });

  if (loadError) {
    console.error("Google Maps Load Error:", loadError);
    return (
      <div className="flex justify-center items-center h-screen bg-red-100 text-red-700">
        Error loading maps: {loadError.message}. Please check your API key.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700">
          <FaSpinner className="animate-spin inline-block mr-2" /> Loading Map
          Services...
        </p>
      </div>
    );
  }


  return <>{children({ isLoaded, loadError, googleMapsApi: window.google })}</>;
}
