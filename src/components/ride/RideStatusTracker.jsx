import React from 'react';
import { FaMapMarkerAlt, FaLocationArrow, FaClock, FaCar } from 'react-icons/fa';

/**
 * Displays the current status and key information of an ongoing ride.
 * @param {object} props - Component props.
 * @param {object} props.rideData - Object containing ride details.
 * @param {string} props.rideData.status - Current status of the ride (e.g., "Driver En Route", "Arrived", "On Trip", "Completed").
 * @param {string} [props.rideData.estimatedArrivalTime] - Estimated time of arrival at destination.
 * @param {string} [props.rideData.distanceToPickup] - Distance to pickup location (if driver en route).
 * @param {string} [props.rideData.timeToPickup] - Time to pickup location (if driver en route).
 */
export function RideStatusTracker({ rideData }) {
  if (!rideData) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md text-center text-gray-600">
        No active ride information.
      </div>
    );
  }

  const getStatusMessage = (status) => {
    switch (status) {
      case 'Driver En Route':
        return `Your driver is on the way.`;
      case 'Arrived':
        return `Your driver has arrived at pickup.`;
      case 'On Trip':
        return `You are currently on your trip.`;
      case 'Completed':
        return `Your ride is complete!`;
      case 'Cancelled':
        return `This ride was cancelled.`;
      default:
        return `Ride status: ${status}`;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-3">
        Status: <span className="text-green-600">{rideData.status}</span>
      </h3>

      <p className="text-gray-700 text-sm mb-4">{getStatusMessage(rideData.status)}</p>

      <div className="grid grid-cols-2 gap-y-2 text-gray-700 text-sm">
        <div className="flex items-center">
          <FaLocationArrow className="text-green-500 mr-2" />
          <span>Pickup: {rideData.pickupLocation?.address || 'N/A'}</span>
        </div>
        <div className="flex items-center">
          <FaMapMarkerAlt className="text-red-500 mr-2" />
          <span>Drop-off: {rideData.dropoffLocation?.address || 'N/A'}</span>
        </div>

        {rideData.status === 'Driver En Route' && rideData.timeToPickup && (
          <div className="flex items-center col-span-2">
            <FaClock className="text-blue-500 mr-2" />
            <span>Driver ETA: {rideData.timeToPickup}</span>
          </div>
        )}
        {rideData.status === 'On Trip' && rideData.estimatedArrivalTime && (
          <div className="flex items-center col-span-2">
            <FaClock className="text-blue-500 mr-2" />
            <span>Estimated Arrival: {rideData.estimatedArrivalTime}</span>
          </div>
        )}
      </div>
    </div>
  );
}