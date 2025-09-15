import React from 'react';
import { FaMapMarkerAlt, FaLocationArrow, FaCar, FaMoneyBillAlt, FaClock } from 'react-icons/fa';

/**
 * Displays a summary of a confirmed ride, including locations, vehicle, fare, and estimated time.
 * @param {object} props - Component props.
 * @param {object} props.rideDetails - Object containing ride details.
 * @param {object} props.rideDetails.pickupLocation - Pickup location object {lat, lng, address}.
 * @param {object} props.rideDetails.dropoffLocation - Drop-off location object {lat, lng, address}.
 * @param {string} props.rideDetails.vehicleType - Type of vehicle selected.
 * @param {string} props.rideDetails.estimatedFare - Estimated fare for the ride.
 * @param {string} props.rideDetails.estimatedDuration - Estimated duration of the ride.
 */
export function RideConfirmationSummary({ rideDetails }) {
  console.log("Ride confirmation details:", rideDetails);
  if (!rideDetails) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-600">
        No ride details available.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Your Ride Details</h3>

      <div className="space-y-3">
        <div className="flex items-center">
          <FaLocationArrow className="text-green-500 mr-3 text-lg" />
          <div>
            <p className="text-gray-600 text-xs">Pickup Location</p>
            <p className="font-medium text-gray-800">{rideDetails?.pickupAddress || 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center">
          <FaMapMarkerAlt className="text-red-500 mr-3 text-lg" />
          <div>
            <p className="text-gray-600 text-xs">Drop-off Location</p>
            <p className="font-medium text-gray-800">{rideDetails?.dropoffAddress || 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center">
          <FaCar className="text-blue-500 mr-3 text-lg" />
          <div>
            <p className="text-gray-600 text-xs">Vehicle Type</p>
            <p className="font-medium text-gray-800">{rideDetails.vehicleType || 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center">
          <FaMoneyBillAlt className="text-purple-500 mr-3 text-lg" />
          <div>
            <p className="text-gray-600 text-xs">Estimated Fare</p>
            <p className="font-medium text-green-600 text-lg">{rideDetails.estimatedFare || 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center">
          <FaClock className="text-orange-500 mr-3 text-lg" />
          <div>
            <p className="text-gray-600 text-xs">Estimated Duration</p>
            <p className="font-medium text-gray-800">{rideDetails.estimatedDuration || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}