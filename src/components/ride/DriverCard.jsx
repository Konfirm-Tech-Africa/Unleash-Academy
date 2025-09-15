import React from 'react';
import { FaStar, FaPhone, FaCar } from 'react-icons/fa';
import { Button } from '../common/Button'; // Assuming Button is in common

/**
 * Displays detailed information about a driver.
 * @param {object} props - Component props.
 * @param {object} props.driver - Driver object: { name, profilePic, rating, vehicle, licensePlate, phoneNumber }.
 * @param {function} [props.onCallDriver] - Callback for calling the driver.
 * @param {function} [props.onMessageDriver] - Callback for messaging the driver.
 */
export function DriverCard({ driver, onCallDriver, onMessageDriver }) {
  if (!driver) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-600">
        No driver assigned yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center border border-gray-100">
      <img
        src={driver.profilePic || 'https://placehold.co/80x80/cccccc/333333?text=DR'}
        alt="Driver"
        className="w-20 h-20 rounded-full object-cover border-2 border-green-500 mb-3"
      />
      <h3 className="text-xl font-bold text-gray-800">{driver.name}</h3>
      <div className="flex items-center text-yellow-500 text-sm mb-2">
        <FaStar className="mr-1" /> {driver.rating?.toFixed(1) || 'N/A'}
      </div>
      <p className="text-gray-600 text-sm mb-3">
        {driver.vehicle} ({driver.licensePlate})
      </p>

      <div className="flex space-x-3 w-full justify-center">
        {onCallDriver && driver.phoneNumber && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onCallDriver(driver.phoneNumber)}
            className="flex items-center px-3 py-1 text-sm border-blue-300 text-blue-600 hover:bg-blue-50"
          >
            <FaPhone className="mr-1" /> Call
          </Button>
        )}
        {onMessageDriver && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onMessageDriver(driver.id)}
            className="flex items-center px-3 py-1 text-sm border-purple-300 text-purple-600 hover:bg-purple-50"
          >
            <FaCar className="mr-1" /> Message
          </Button>
        )}
      </div>
    </div>
  );
}
