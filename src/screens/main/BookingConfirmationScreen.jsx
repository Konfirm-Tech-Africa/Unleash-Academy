"use client";

import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaTimes, FaSpinner } from "react-icons/fa";
import { Button } from "../../components/common/Button";
import { RideConfirmationSummary } from "../../components/ride/RideConfirmationSummary";
import { toast } from "react-hot-toast";
import { connectSocket, getSocket } from "@/utils/socket";
import rideService from "../../services/rideService";

export function BookingConfirmationScreen({ navigateTo, routeParams }) {
  const { rideRequest, selectedVehicle } = routeParams || {};
  const [cancelling, setCancelling] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [driverAccepted, setDriverAccepted] = useState(false);
  const [rideDetails, setRideDetails] = useState(null);
  const [rideId, setRideId] = useState(null);
  const [requestingRide, setRequestingRide] = useState(false);

  useEffect(() => {
    if (!rideRequest || !selectedVehicle) {
      toast.error("Ride details are missing. Redirecting to home.");
      navigateTo("MainApp");
      return;
    }

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const socket = connectSocket(token);

    const requestRide = async () => {
      setRequestingRide(true);
      try {
        const ridePayload = {
          pickupLocation: rideRequest.pickup,
          dropoffLocation: rideRequest.dropoff,
          rideRequestType: selectedVehicle.backendType,
          totalPrice: selectedVehicle.price,
          profile: 'driving-car',
          promoCode: null,
          chosenDriverId: null,
        };
        const result = await rideService.requestRide(ridePayload);

        if (result?.success) {
          setRideId(result.data.requestId);
          setRideDetails({
            pickupAddress: selectedVehicle.pickupAddress,
            dropoffAddress: selectedVehicle.dropoffAddress,
            vehicleType: selectedVehicle.name,
            estimatedFare: result.data.totalPrice || selectedVehicle.price,
            estimatedDistance: selectedVehicle.distance || 0,
            estimatedDuration: selectedVehicle.eta || 0,
            status: result.data.status || 'pending',
            route: result.data.route || null,
            steps: result.data.steps || [],
          });
          toast.success(result.message || 'Ride requested successfully!');
        } else {
          toast.error(result?.message || 'Failed to request ride.');
          navigateTo("MainApp");
        }
      } catch (err) {
        toast.error(err.message || 'Failed to request ride.');
        navigateTo("MainApp");
      } finally {
        setRequestingRide(false);
      }
    };

    // Wait for the socket to connect before sending the ride request.
    const handleConnect = () => {
      requestRide();
    };

    if (socket.connected) {
      handleConnect();
    } else {
      socket.on('connect', handleConnect);
    }

    // Socket listeners
    const onRideAccepted = (data) => {
      if (data.rideId === rideId) {
        toast.success("🎉 Driver accepted your ride!");
        setWaiting(false);
        setDriverAccepted(true);
      }
    };

    const onRideExpired = (data) => {
      if (data.rideId === rideId) {
        toast.error("⏳ Ride request expired.");
        setWaiting(false);
        navigateTo("MainApp");
      }
    };

    const onRequestError = (err) => {
      toast.error("⚠️ " + (err?.message || "Request error."));
      setWaiting(false);
      navigateTo("MainApp");
    };

    socket.on("rideAccepted", onRideAccepted);
    socket.on("rideExpired", onRideExpired);
    socket.on("requestError", onRequestError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off("rideAccepted", onRideAccepted);
      socket.off("rideExpired", onRideExpired);
      socket.off("requestError", onRequestError);
    };
  }, [rideRequest, selectedVehicle, navigateTo, rideId]);

  const handleCancelRide = () => {
    const socket = getSocket();
    if (!socket?.connected || !rideId) {
      toast.error("No connection or ride to cancel.");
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

  if (requestingRide || !rideDetails) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white p-6 font-inter text-center">
        <FaSpinner className="animate-spin text-green-500 text-8xl mb-6" />
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Requesting Ride...</h2>
        <p className="text-gray-600 max-w-sm">Please wait while we connect you to a driver.</p>
      </div>
    );
  }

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
    </div>
  );
}
