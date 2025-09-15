"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  FaBars,
  FaDollarSign,
  FaHistory,
  FaWallet,
  FaHeadset,
  FaCircle,
} from "react-icons/fa";
import { toast } from "react-hot-toast";
import dynamic from "next/dynamic";
import { SideMenu } from "@/components/common/SideMenu";
import { Button } from "@/components/common/Button";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { connectSocket, getSocket, disconnectSocket } from "@/utils/socket";

const MapDisplay = dynamic(
  () => import("@/components/map/MapDisplay").then((mod) => mod.MapDisplay),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full bg-gray-100">
        <LoadingSpinner />
      </div>
    ),
  }
);

export function DriverHomeScreen({
  navigateTo,
  profile,
  driverLocation: initialLocation,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [rideRequests, setRideRequests] = useState([]);
  const [driverLocation, setDriverLocation] = useState(initialLocation || null);
  const [socketReady, setSocketReady] = useState(false);
  const [user, setUser] = useState(null);

  /** Load user and online status from localStorage */
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedUser = localStorage.getItem("user");
        const storedStatus = localStorage.getItem("isOnline");
        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedStatus !== null) setIsOnline(JSON.parse(storedStatus));
        else if (profile?.isOnline !== undefined) setIsOnline(profile.isOnline);
      } catch (err) {
        console.error("❌ Failed to load user/online status", err);
      }
    }
  }, [profile]);

  /** Persist online status */
  useEffect(() => {
    if (user) localStorage.setItem("isOnline", JSON.stringify(isOnline));
  }, [isOnline, user]);

  /** SOCKET CONNECTION */
  useEffect(() => {
    if (!user?.accessToken) return;

    const s = connectSocket(user.accessToken);

    s.on("connect", () => {
      console.log("✅ Driver socket connected:", s.id);
      setSocketReady(true);
      toast.success("Connected to server ✅");

      // Auto-emit goOnline if previously online
      if (isOnline) s.emit("goOnline");
    });

    s.on("disconnect", () => {
      console.log("❌ Driver socket disconnected");
      setSocketReady(false);
      toast.error("Disconnected from server ❌");
    });

    s.on("connect_error", (err) => {
      console.error("❌ Socket connect error:", err.message);
      toast.error("Socket failed: " + err.message);
    });

    s.on("rideRequest", (data) => {
      console.log("📲 New ride request payload:", data);
      setRideRequests((prev) => [...prev, data]);
      toast.success("📲 New ride request received!");
    });

    /** Emit goOffline on tab close/unload */
    const handleUnload = () => {
      if (isOnline && s.connected) {
        s.emit("goOffline");
      }
    };
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      setSocketReady(false);
      disconnectSocket();
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [user, isOnline]);

  /** GEOLOCATION UPDATES */
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      toast.error("Geolocation not supported. Using fallback (Lagos).");
      setDriverLocation({ lat: 6.5244, lng: 3.3792 });
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
          const coords = { lat: latitude, lng: longitude };
          setDriverLocation(coords);

          if (isOnline && socketReady) {
            const socket = getSocket();
            if (socket && socket.connected) {
              socket.emit("driverLocationUpdate", {
                driverId: user.id,
                vehicleType: profile?.vehicleType || "car",
                ...coords,
              });
            }
          }
        }
      },
      (err) => {
        console.error("Geolocation error:", err);
        toast.error("Unable to track location. Using fallback (Lagos).");
        setDriverLocation({ lat: 6.5244, lng: 3.3792 });
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
    console.log("location: ", watchId)
    return () => navigator.geolocation.clearWatch(watchId);
  }, [isOnline, socketReady, user, profile]);

  /** ACCEPT RIDE */
  const handleAcceptRide = (rideId, customerId) => {
    const socket = getSocket();
    if (socket && socket.connected) {
      socket.emit("acceptRide", { rideId, customerId });
      toast.success("🚖 Ride Accepted!");
      setRideRequests((prev) => prev.filter((r) => r.rideId !== rideId));
      navigateTo("RideInProgress", { rideId });
    } else {
      toast.error("Socket not connected ❌");
    }
  };

  /** DECLINE RIDE */
  const handleDeclineRide = (rideId, customerId) => {
    const socket = getSocket();
    if (socket && socket.connected) {
      socket.emit("rideDeclined", { rideId, customerId, driverId: user.id });
      toast.error("Ride Declined!");
      setRideRequests((prev) => prev.filter((r) => r.rideId !== rideId));
    } else {
      toast.error("Socket not connected ❌");
    }
  };

  /** TOGGLE ONLINE */
  const handleToggleOnline = async () => {
    try {
      const newStatus = !isOnline;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/users/${user.id}/online`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({ isOnline: newStatus }),
        }
      );
      if (!res.ok) throw new Error("Failed to update online status");

      const socket = getSocket();
      if (socket && socket.connected) {
        socket.emit(newStatus ? "goOnline" : "goOffline");
      }

      setIsOnline(newStatus);
      toast.success(newStatus ? "🚀 You are now Online" : "😴 You are now Offline");
    } catch (err) {
      console.error("Error toggling online:", err);
      toast.error("Error updating online status");
    }
  };

  const avatarSrc =
    user?.avatar || "https://placehold.co/40x40/A7F3D0/047857?text=D";

  const activeRide = useMemo(
    () => (rideRequests.length > 0 ? rideRequests[rideRequests.length - 1] : null),
    [rideRequests]
  );

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden">
      {/* Map Display */}
      <div className="absolute inset-0 z-0">
        {driverLocation &&
        Number.isFinite(driverLocation.lat) &&
        Number.isFinite(driverLocation.lng) ? (
          <MapDisplay
            // Corrected props to match the MapDisplay component signature
            driver={driverLocation}
            pickup={
              activeRide
                ? { lat: activeRide.pickupLat, lng: activeRide.pickupLng, address: activeRide.pickupAddress }
                : null
            }
            dropoffs={
              activeRide
                ? [{ lat: activeRide.dropoffLat, lng: activeRide.dropoffLng, address: activeRide.dropoffAddress }]
                : []
            }
            vehicleType={profile?.vehicleType}
            showRoute={!!activeRide}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <LoadingSpinner />
          </div>
        )}
      </div>

      {/* Top Buttons */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="bg-white p-3 rounded-full shadow-lg text-gray-700 text-xl"
        >
          <FaBars />
        </button>
        <div className="flex items-center gap-3">
          <FaCircle
            className={`text-sm ${isOnline ? "text-green-500" : "text-gray-400"}`}
            title={isOnline ? "Online" : "Offline"}
          />
          <FaCircle
            className={`text-sm ${socketReady ? "text-green-500" : "text-red-500"}`}
            title={socketReady ? "Socket Connected" : "Socket Disconnected"}
          />
          <button
            onClick={() => navigateTo("Profile")}
            className="bg-white p-1 rounded-full shadow-lg text-gray-700"
          >
            <img
              src={avatarSrc}
              alt="Driver Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
          </button>
        </div>
      </div>

      {/* Side Menu */}
      <SideMenu
        showMenu={showMenu}
        toggleMenu={() => setShowMenu(false)}
        navigateTo={navigateTo}
        handleLogout={() => {
          toast.info("Logging out...");
          localStorage.clear();
          navigateTo("SignIn");
        }}
        user={user}
        profile={profile}
      />

      {/* Bottom Panel */}
      <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center px-4 z-10">
        <div className="flex flex-col w-full bg-white shadow-lg rounded-xl p-4 text-center">
          <Button
            variant={isOnline ? "danger" : "primary"}
            size="lg"
            className="rounded-full shadow-xl text-sm font-bold mb-4"
            onClick={handleToggleOnline}
          >
            {isOnline ? "Go Offline" : "Go Online"}
          </Button>
          <div className="flex justify-around text-gray-700">
            <button
              onClick={() => navigateTo("Earnings")}
              className="flex flex-col items-center"
            >
              <FaDollarSign className="text-xl mb-1" />
              <span className="text-xs">Earnings</span>
            </button>
            <button
              onClick={() => navigateTo("History")}
              className="flex flex-col items-center"
            >
              <FaHistory className="text-xl mb-1" />
              <span className="text-xs">History</span>
            </button>
            <button
              onClick={() => navigateTo("Wallet")}
              className="flex flex-col items-center"
            >
              <FaWallet className="text-xl mb-1" />
              <span className="text-xs">Wallet</span>
            </button>
            <button
              onClick={() => navigateTo("Support")}
              className="flex flex-col items-center"
            >
              <FaHeadset className="text-xl mb-1" />
              <span className="text-xs">Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Ride Requests */}
      {rideRequests.length > 0 && (
        <div className="absolute bottom-28 left-4 right-4 bg-white rounded-xl shadow-xl p-4 z-20 max-h-72 overflow-y-auto">
          <h3 className="font-bold text-lg mb-2">New Ride Requests</h3>
          {rideRequests.map((req) => (
            <div
              key={req.rideId}
              className="border-b border-gray-200 last:border-none py-2"
            >
              <p><b>Pickup:</b> {req.pickupAddress}</p>
              <p><b>Dropoff:</b> {req.dropoffAddress}</p>
              <p><b>Fare:</b> ₦{req.fare}</p>
              <div className="flex justify-between mt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleAcceptRide(req.rideId, req.customerId)}
                >
                  Accept
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDeclineRide(req.rideId, req.customerId)}
                >
                  Decline
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
