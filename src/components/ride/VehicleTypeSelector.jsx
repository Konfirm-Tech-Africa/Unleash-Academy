import React from 'react';
import { FaCar, FaMotorcycle, FaBus, FaCheckCircle } from 'react-icons/fa';

/**
 * VehicleTypeSelector component
 * @param {Array} vehicleTypes - [{ id, name, backendType, eta, price, distance }]
 * @param {string} selectedVehicleId
 * @param {function} onSelectVehicle
 */
export function VehicleTypeSelector({ vehicleTypes = [], selectedVehicleId, onSelectVehicle }) {
  const getVehicleIcon = (name) => {
    const type = (name || 'car').toLowerCase();
    switch (type) {
      case 'standard':
      case 'sedan':
      case 'car':
        return <FaCar className="text-2xl text-gray-700" />;
      case 'motorcycle':
      case 'bike':
        return <FaMotorcycle className="text-2xl text-gray-700" />;
      case 'premium':
      case 'suv':
      case 'luxury':
        return <FaCar className="text-2xl text-blue-700" />;
      case 'bus':
      case 'van':
        return <FaBus className="text-2xl text-gray-700" />;
      default:
        return <FaCar className="text-2xl text-gray-700" />;
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Vehicle Type</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {vehicleTypes.map((vehicle, index) => {
          const id = vehicle.id || `vehicle-${index}`;
          const name = vehicle.name || 'Car';
          const eta = vehicle.eta !== undefined ? `${vehicle.eta} mins` : '-';
          const price = vehicle.price !== undefined ? `₦${vehicle.price.toLocaleString()}` : '-';
          const distance = vehicle.distance !== undefined ? `${vehicle.distance} km` : '-';
          const backendType = vehicle.backendType || 'Car';

          return (
            <button
              key={id}
              onClick={() => onSelectVehicle(id)}
              title={`Type: ${backendType}\nFare: ${price}\nETA: ${eta}\nDistance: ${distance}`}
              className={`flex flex-col items-center p-4 border rounded-lg shadow-sm transition-all duration-200 text-center
                ${selectedVehicleId === id ? 'border-green-500 ring-2 ring-green-500 bg-green-50' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
            >
              <div className="relative mb-2">
                {getVehicleIcon(name)}
                {selectedVehicleId === id && (
                  <FaCheckCircle className="absolute -top-1 -right-1 text-green-500 bg-white rounded-full text-lg" />
                )}
              </div>
              <span className="font-medium text-gray-800 text-sm">{name}</span>
              <span className="text-gray-600 text-xs">{eta} • {distance}</span>
              <span className="font-bold text-base text-green-600 mt-1">{price}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
