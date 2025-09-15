import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaMapMarkerAlt, FaLocationArrow, FaCar, FaUserCircle, FaStar, FaSpinner } from 'react-icons/fa';
import { Button } from '../../components/common/Button';
import { MapDisplay } from '../../components/map/MapDisplay';
import { RideCancellationModal } from '../../components/ride/RideCancellationModal';
import { DriverCard } from '../../components/ride/DriverCard'; // NEW
import { RideStatusTracker } from '../../components/ride/RideStatusTracker'; // NEW
import { toast } from 'react-hot-toast';

export function RideDetailsScreen({ navigateTo, routeParams, isMapsLoaded, googleMapsApi, mapLoadError }) {
  const { rideId, rideDetails, fromConfirmation } = routeParams || {};
  const [loading, setLoading] = useState(true);
  const [rideData, setRideData] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    const fetchRideDetails = async () => {
      setLoading(true);
      try {
        // Simulate fetching ride details by using passed data or a mock
        // In a real app, you'd fetch from your backend using rideId
        let fetchedRideData;
        if (rideDetails) {
          fetchedRideData = {
            ...rideDetails,
            id: rideId,
            driver: {
              id: 'driver_123',
              name: 'Akinwale Ola',
              rating: 4.7,
              vehicle: 'Toyota Corolla',
              licensePlate: 'ABC-123-NG',
              profilePic: 'https://placehold.co/40x40/007bff/ffffff?text=AO',
              phoneNumber: '+2348012345678' // Added phone number for call functionality
            },
            status: 'Driver En Route',
            currentDriverLocation: { lat: 7.825, lng: 4.545 },
            timeToPickup: '5 min', // Simulated
            estimatedArrivalTime: '25 min' // Simulated
          };
        } else {
          // Mock data if navigating directly without rideDetails
          fetchedRideData = {
            id: rideId || 'mock_ride_id_123',
            pickupLocation: { lat: 7.822, lng: 4.541, address: "Osun State University, Osogbo" },
            dropoffLocation: { lat: 7.830, lng: 4.550, address: "Okinni Market" },
            vehicleType: 'Standard',
            estimatedFare: '₦1,500',
            estimatedDuration: '20 min',
            driver: {
              id: 'driver_123',
              name: 'Akinwale Ola',
              rating: 4.7,
              vehicle: 'Toyota Corolla',
              licensePlate: 'ABC-123-NG',
              profilePic: 'https://placehold.co/40x40/007bff/ffffff?text=AO',
              phoneNumber: '+2348012345678'
            },
            status: 'Driver En Route',
            currentDriverLocation: { lat: 7.825, lng: 4.545 },
            timeToPickup: '5 min',
            estimatedArrivalTime: '25 min'
          };
        }
        setRideData(fetchedRideData);
        setDriverLocation(fetchedRideData.currentDriverLocation);

        // Simulate real-time driver movement (for demonstration)
        const interval = setInterval(() => {
          setDriverLocation(prevLoc => {
            if (!prevLoc) return null;
            // Simple random movement towards dropoff
            const newLat = prevLoc.lat + (Math.random() - 0.5) * 0.0005; // Smaller steps
            const newLng = prevLoc.lng + (Math.random() - 0.5) * 0.0005;
            return { lat: newLat, lng: newLng };
          });
        }, 3000); // Update every 3 seconds

        return () => clearInterval(interval); // Cleanup interval
      } catch (err) {
        console.error("Failed to fetch ride details:", err);
        toast.error("Failed to load ride details.");
        navigateTo('MainApp'); // Go back on error
      } finally {
        setLoading(false);
      }
    };

    fetchRideDetails();
  }, [rideId, rideDetails, navigateTo]);

  const handleCancelRide = async () => {
    setIsCancelling(true);
    try {
      // Simulate API call for cancellation
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Ride cancelled successfully!");
      setIsCancelModalOpen(false);
      navigateTo('MyRides'); // Or back to MainApp
    } catch (error) {
      console.error("Cancellation failed:", error);
      toast.error("Failed to cancel ride. Please try again.");
    } finally {
      setIsCancelling(false);
    }
  };

  const handleCallDriver = (phoneNumber) => {
    // In a real app, this would initiate a phone call
    alert(`Calling driver: ${phoneNumber}`);
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleMessageDriver = (driverId) => {
    alert(`Messaging driver with ID: ${driverId} (Feature coming soon!)`);
  };

  if (loading || !rideData) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50 font-inter">
        <FaSpinner className="animate-spin text-green-500 text-4xl mb-4" />
        <p className="text-gray-700 text-lg">Loading ride details...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      {/* Header */}
      <div className="relative bg-white shadow-sm p-4 flex items-center">
        <button onClick={() => navigateTo(fromConfirmation ? 'MainApp' : 'MyRides')} className="p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 ml-4">Your Ride</h2>
      </div>

      {/* Map Section */}
      <div className="flex-grow relative">
        <MapDisplay
          pickupLocation={rideData.pickupLocation}
          dropoffLocation={rideData.dropoffLocation}
          driverLocation={driverLocation}
          isMapsLoaded={isMapsLoaded}
          googleMapsApi={googleMapsApi}
          mapLoadError={mapLoadError}
          showRoute={true}
        />
      </div>

      {/* Ride Details Panel */}
      <div className="bg-white shadow-lg rounded-t-2xl p-6">
        <RideStatusTracker rideData={rideData} /> {/* Using new RideStatusTracker */}

        {rideData.driver && (
          <div className="mb-4">
            <DriverCard
              driver={rideData.driver}
              onCallDriver={handleCallDriver}
              onMessageDriver={handleMessageDriver}
            />
          </div>
        )}

        {/* Original ride summary details (can be simplified if RideStatusTracker covers enough) */}
        <div className="grid grid-cols-2 gap-y-3 mb-6 text-gray-700 text-sm">
          <div className="flex items-center">
            <FaCar className="text-gray-500 mr-2" />
            <span>{rideData.vehicleType}</span>
          </div>
          <div className="flex items-center">
            <span className="font-semibold mr-1">Fare:</span>
            <span className="text-green-600 font-bold">{rideData.estimatedFare}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {rideData.status !== 'Completed' && rideData.status !== 'Cancelled' && (
            <Button variant="danger" size="md" className="flex-1" onClick={() => setIsCancelModalOpen(true)}>
              Cancel Ride
            </Button>
          )}
          {rideData.status === 'Completed' && (
            <Button variant="primary" size="md" className="flex-1" onClick={() => navigateTo('RateDriver', { rideId: rideData.id, driverId: rideData.driver.id })}>
              Rate Driver
            </Button>
          )}
        </div>
      </div>

      <RideCancellationModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirmCancel={handleCancelRide}
        loading={isCancelling}
      />
    </div>
  );
}
