"use client";

import React, { useState, useEffect } from "react";
import { FaBars, FaMapMarkerAlt, FaLocationArrow } from "react-icons/fa";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import { SideMenu } from "../../components/common/SideMenu";
import { Button } from "../../components/common/Button";
import { ChooseLocationScreen } from "./ChooseLocationScreen";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

const MapDisplay = dynamic(
  () => import("../../components/map/MapDisplay").then((mod) => mod.MapDisplay),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-gray-100">
        <LoadingSpinner />
      </div>
    ),
  }
);

// truncate helper
const getMinimalAddress = (address) =>
  !address ? "" : address.length > 28 ? address.slice(0, 10) + "…" : address;

export function HomeScreen({ navigateTo, routeParams, profile }) {
  const [rideRequest, setRideRequest] = useState(routeParams?.rideRequest || null);
  const [showMenu, setShowMenu] = useState(false);
  const [showChooseLocation, setShowChooseLocation] = useState(false);
  const [user, setUser] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // ✅ Geolocation effect
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      console.error("Geolocation not supported.");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
          setUserLocation({ lat: latitude, lng: longitude });
        }
      },
      (err) => {
        console.error("Geolocation error:", err);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // load user
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("❌ Failed to parse user", err);
      }
    }
  }, []);

  // update rideRequest if routeParams changes
  useEffect(() => {
    if (routeParams?.rideRequest) {
      setRideRequest(routeParams.rideRequest);
    }
  }, [routeParams]);

  // Handle "Request Quiqerr" button click
  const handleRequestRide = () => {
    if (!rideRequest || !rideRequest.pickup || !rideRequest.dropoff) {
      toast.error("Please set pickup and dropoff first.");
      return;
    }

    // Navigate to the fare estimation screen with the ride request data
    navigateTo("FareEstimation", { rideRequest: rideRequest });
  };

  const toggleMenu = () => setShowMenu(!showMenu);
  const handleMenuItemClick = (route) => {
    setShowMenu(false);
    navigateTo(route);
  };

  const handleLogout = () => {
    toast.info("Logging out...");
    localStorage.clear();
    navigateTo("SignIn");
  };

  const avatarSrc = user?.avatar || "https://placehold.co/40x40/A7F3D0/047857?text=U";
  const pickupAddress = rideRequest?.pickup?.address || null;
  const dropoffAddress = rideRequest?.dropoff?.address || null;

  const normalizeLocation = (loc) => {
    if (!loc) return null;

    // If coordinates exist in GeoJSON format
    if (loc.location?.type === "Point" && Array.isArray(loc.location.coordinates)) {
      const [lng, lat] = loc.location.coordinates;
      return { lat, lng, address: loc.address };
    }

    // Fallback
    if (loc.lat && loc.lng) {
      return { lat: loc.lat, lng: loc.lng, address: loc.address };
    }

    return null;
  };

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        <MapDisplay
          pickup={normalizeLocation(rideRequest?.pickup)}
          dropoffs={rideRequest?.dropoff ? [normalizeLocation(rideRequest.dropoff)] : []}
          userLocation={userLocation}
          showRoute={!!(rideRequest?.pickup && rideRequest?.dropoff)}
        />
      </div>

      {/* Top bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center">
        <button
          onClick={toggleMenu}
          className="bg-white p-3 rounded-full shadow-lg text-gray-700 text-xl"
        >
          <FaBars />
        </button>
        <button
          onClick={() => navigateTo("Profile")}
          className="bg-white p-1 rounded-full shadow-lg"
        >
          <img src={avatarSrc} alt="User" className="w-10 h-10 rounded-full" />
        </button>
      </div>

      <SideMenu
        showMenu={showMenu}
        toggleMenu={toggleMenu}
        navigateTo={handleMenuItemClick}
        handleLogout={handleLogout}
        user={user}
        profile={profile}
      />

      {showChooseLocation ? (
        <ChooseLocationScreen
          onBack={() => setShowChooseLocation(false)}
          onConfirm={(ridePayload) => {
            setRideRequest(ridePayload);
            setShowChooseLocation(false);
            toast.success("Locations confirmed!");
          }}
          user={user}
        />
      ) : (
        <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center px-4 z-10">
          <div className="w-full bg-white shadow-lg rounded-xl p-4">
            <button
              onClick={() => setShowChooseLocation(true)}
              className="w-full text-left"
            >
              <div className="flex items-center mb-3">
                <FaLocationArrow className="text-green-500 mr-3 text-xl" />
                <span className="text-gray-700 font-medium">
                  {pickupAddress ? "Pickup: " + getMinimalAddress(pickupAddress) : "My current location"}
                </span>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="text-red-500 mr-3 text-xl" />
                <span className="text-gray-700 font-medium">
                  {dropoffAddress ? "Dropoff: " + getMinimalAddress(dropoffAddress) : "Where to?"}
                </span>
              </div>
            </button>
            <div className="mt-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full rounded-full shadow-xl text-sm font-bold"
                onClick={handleRequestRide}
                disabled={!rideRequest?.pickup || !rideRequest?.dropoff}
              >
                Request Quiqerr
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
