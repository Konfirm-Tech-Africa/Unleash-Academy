"use client";

import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import { Button } from "../../components/common/Button";
import { RideConfirmationSummary } from "../../components/ride/RideConfirmationSummary";
import { toast } from "react-hot-toast";
import { getSocket } from "@/utils/socket";

export function BookingConfirmationScreen({ navigateTo, routeParams }) {
  const { rideId, rideDetails } = routeParams || {};
  const [cancelling, setCancelling] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [driverAccepted, setDriverAccepted] = useState(false);

  useEffect(() => {
    if (!rideId || !rideDetails) {
      toast.error("Ride details are missing. Redirecting to home.");
      navigateTo("MainApp");
      return;
    }

    const socket = getSocket();
    if (!socket?.connected) {
      toast.error("Not connected to server.");
      return;
    }

    // ✅ Ride accepted
    socket.on("rideAccepted", (data) => {
      if (data.rideId === rideId) {
        toast.success("🎉 Driver accepted your ride!");
        setWaiting(false);
        setDriverAccepted(true);
      }
    });

    // ❌ Ride expired
    socket.on("rideExpired", (data) => {
      if (data.rideId === rideId) {
        toast.error("⏳ Ride request expired.");
        setWaiting(false);
        navigateTo("MainApp");
      }
    });

    // ⚠️ Errors
    socket.on("requestError", (err) => {
      toast.error("⚠️ " + (err?.message || "Request error."));
      setWaiting(false);
      navigateTo("MainApp");
    });

    return () => {
      socket.off("rideAccepted");
      socket.off("rideExpired");
      socket.off("requestError");
    };
  }, [rideId, rideDetails, navigateTo]);

  if (!rideId || !rideDetails) {
    return null; // Prevent rendering if data is missing
  }

  const handleCancelRide = () => {
    const socket = getSocket();
    if (!socket?.connected) {
      toast.error("No connection to cancel.");
      return;
    }

    setCancelling(true);
    socket.emit("cancelRideRequest", { rideId });

    setTimeout(() => {
      setCancelling(false);
      toast("❌ Ride cancelled.");
      navigateTo("MainApp");
    }, 800);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white p-6 font-inter text-center animate-fade-in">
      <FaCheckCircle className="text-green-500 text-8xl mb-6 animate-bounce-in" />
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Ride Requested!</h2>
      <p className="text-gray-600 mb-8 max-w-sm">
        {waiting
          ? "Your ride request has been sent. We are now looking for a driver near you."
          : driverAccepted
          ? "A driver has accepted your ride! You can now track your trip."
          : "Status updated."}
      </p>

      {/* Ride summary */}
      <div className="w-full max-w-md mb-8">
        <RideConfirmationSummary rideDetails={rideDetails} />
      </div>

      {/* Track Ride button (only after acceptance) */}
      {driverAccepted && (
        <Button
          variant="primary"
          size="lg"
          onClick={() =>
            navigateTo("RideDetails", {
              rideId,
              rideDetails,
              fromConfirmation: true,
            })
          }
          className="w-full max-w-xs mb-4"
        >
          Track My Ride
        </Button>
      )}

      {/* Cancel button */}
      {!driverAccepted && (
        <Button
          variant="destructive"
          size="md"
          onClick={handleCancelRide}
          disabled={cancelling}
          className="w-full max-w-xs mb-4"
        >
          {cancelling ? "Cancelling..." : <><FaTimes /> Cancel Ride</>}
        </Button>
      )}

      {/* Back to Home button */}
      <Button
        variant="outline"
        size="md"
        onClick={() => navigateTo("MainApp")}
        className="w-full max-w-xs"
      >
        Back to Home
      </Button>
    </div>
  );
}
