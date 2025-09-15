import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaCar, FaMotorcycle, FaBus, FaSpinner, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';
import rideService from '../../services/rideService';

export function MyRidesScreen({ navigateTo }) {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRides = async () => {
      setLoading(true);
      setError(null);
      try {
        // In a real app, you'd get the actual userId from auth context
        const userId = 'current_user_id'; // Placeholder
        const fetchedRides = await rideService.getRideHistory(userId);
        setRides(fetchedRides);
      } catch (err) {
        setError(err.message);
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRides();
  }, []);

  const getVehicleIcon = (vehicleType) => {
    switch (vehicleType.toLowerCase()) {
      case 'standard car':
      case 'premium car':
        return <FaCar className="text-blue-500 text-xl" />;
      case 'motorcycle':
        return <FaMotorcycle className="text-gray-700 text-xl" />;
      case 'bus':
        return <FaBus className="text-green-500 text-xl" />;
      default:
        return <FaCar className="text-gray-500 text-xl" />;
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 font-inter">
        <FaSpinner className="animate-spin text-green-500 text-4xl mb-4" />
        <p className="text-gray-700 text-lg">Loading ride history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-red-50 font-inter p-4 text-center">
        <p className="text-red-700 text-lg mb-4">Error: {error}</p>
        <Button onClick={() => navigateTo('MainApp')} variant="primary">
          Go Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      {/* Header */}
      <div className="relative bg-white shadow-sm p-4 flex items-center">
        <button onClick={() => navigateTo('MainApp')} className="p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 ml-4">My Rides</h2>
      </div>

      {/* Ride List */}
      <div className="flex-grow overflow-y-auto p-4">
        {rides.length === 0 ? (
          <div className="text-center text-gray-600 mt-10">
            <p className="text-lg mb-2">No rides found.</p>
            <p className="text-sm">Book your first ride now!</p>
            <Button variant="primary" className="mt-4" onClick={() => navigateTo('MainApp')}>
              Book a Ride
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {rides.map((ride) => (
              <div
                key={ride.id}
                className="bg-white p-4 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigateTo('RideDetails', { rideId: ride.id })}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getVehicleIcon(ride.vehicleType)}
                    <span className="font-semibold text-gray-800">{ride.vehicleType}</span>
                  </div>
                  <span className={`text-sm font-medium ${
                    ride.status === 'Completed' ? 'text-green-600' :
                    ride.status === 'Cancelled' ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {ride.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <div className="flex items-center mb-1">
                    <FaCalendarAlt className="mr-2" /> {ride.date}
                  </div>
                  <div className="flex items-center">
                    <FaClock className="mr-2" /> {ride.time}
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-1">From: <span className="font-medium">{ride.pickup}</span></p>
                <p className="text-gray-700 text-sm mb-2">To: <span className="font-medium">{ride.dropoff}</span></p>
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <span className="text-lg font-bold text-green-600">{ride.fare}</span>
                  {ride.driver && (
                    <span className="text-sm text-gray-600">Driver: {ride.driver.name}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}