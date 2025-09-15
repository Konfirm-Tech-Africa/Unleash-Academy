import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaMapMarkerAlt, FaLocationArrow, FaSpinner } from 'react-icons/fa';
import { Button } from '../../components/common/Button';
import { VehicleTypeSelector } from '../../components/ride/VehicleTypeSelector';
import { toast } from 'react-hot-toast';
import rideService from '../../services/rideService';

export function FareEstimationScreen({ navigateTo, routeParams }) {
  const { rideRequest } = routeParams || {};
  const { pickup, dropoff } = rideRequest || {};

  // Extract lat and lng from the nested location object, handling potential undefined values
  const pickupLat = pickup?.location?.coordinates?.[1];
  const pickupLng = pickup?.location?.coordinates?.[0];
  const dropoffLat = dropoff?.location?.coordinates?.[1];
  const dropoffLng = dropoff?.location?.coordinates?.[0];

  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [loadingEstimates, setLoadingEstimates] = useState(false);

  useEffect(() => {
    // Check if both pickup and drop-off coordinates are valid numbers
    if (
      typeof pickupLat !== 'number' ||
      typeof pickupLng !== 'number' ||
      typeof dropoffLat !== 'number' ||
      typeof dropoffLng !== 'number'
    ) {
      toast.error('Pickup or drop-off location missing.');
      navigateTo('MainApp');
      return;
    }

    const fetchEstimations = async () => {
      setLoadingEstimates(true);
      try {
        const estimations = await rideService.getFareEstimations({
          pickupLocation: { lat: pickupLat, lng: pickupLng, address: pickup.address || pickup.name },
          dropoffLocation: { lat: dropoffLat, lng: dropoffLng, address: dropoff.address || dropoff.name },
        });

        if (!estimations || estimations.length === 0) {
          toast.error('No fare estimations available for this route.');
          return;
        }

        setVehicleTypes(estimations);
        setSelectedVehicleId(estimations[0].id);
      } catch (err) {
        toast.error(err.message || 'Failed to fetch fare estimations.');
      } finally {
        setLoadingEstimates(false);
      }
    };

    fetchEstimations();
  }, [pickupLat, pickupLng, dropoffLat, dropoffLng, navigateTo]);

  const selectedVehicle = vehicleTypes.find((v) => v.id === selectedVehicleId);

  const handleConfirmRide = () => {
    if (!selectedVehicle) {
      toast.error('Please select a vehicle type.');
      return;
    }

    // Now navigate to BookingConfirmation screen and pass the necessary data
    // The ride request will be sent from the next screen after the socket is connected.
    navigateTo('BookingConfirmation', {
      rideRequest,
      selectedVehicle,
    });
  };

  if (loadingEstimates) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 font-inter">
        <FaSpinner className="animate-spin text-green-500 text-4xl mb-4" />
        <p className="text-gray-700 text-lg">Calculating fares...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter animate-slide-up">
      <div className="relative bg-white shadow-sm p-4 flex items-center">
        <button onClick={() => navigateTo('MainApp')} className="p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 ml-4">Confirm Your Ride</h2>
      </div>

      {selectedVehicle && (
        <div className="bg-white shadow-md p-4 mx-4 mt-4 rounded-lg space-y-2">
          <div className="flex items-center">
            <FaLocationArrow className="text-green-500 mr-3 text-lg" />
            <p className="text-gray-700 text-sm">{selectedVehicle.pickupAddress}</p>
          </div>
          <div className="flex items-center">
            <FaMapMarkerAlt className="text-red-500 mr-3 text-lg" />
            <p className="text-gray-700 text-sm">{selectedVehicle.dropoffAddress}</p>
          </div>
          <div className="flex justify-between mt-2 text-gray-800 font-medium">
            <span>Fare:</span>
            <span>₦{selectedVehicle.price.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-gray-600 text-sm">
            <span>ETA:</span>
            <span>{selectedVehicle.eta} mins</span>
          </div>
          <div className="flex justify-between text-gray-600 text-sm">
            <span>Distance:</span>
            <span>{selectedVehicle.distance} km</span>
          </div>
        </div>
      )}

      <div className="p-4 flex-grow overflow-y-auto">
        <VehicleTypeSelector
          vehicleTypes={vehicleTypes}
          selectedVehicleId={selectedVehicleId}
          onSelectVehicle={setSelectedVehicleId}
        />
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="primary"
          size="lg"
          onClick={handleConfirmRide}
          disabled={!selectedVehicleId}
          className="w-full"
        >
          Confirm Ride
        </Button>
      </div>
    </div>
  );
}
