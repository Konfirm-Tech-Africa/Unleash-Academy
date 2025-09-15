import React, { useState } from 'react';
import { FaChevronLeft, FaStar, FaUserCircle } from 'react-icons/fa';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/common/InputField';
import { RatingStars } from '../../components/common/RatingStars'; // Import RatingStars
import { toast } from 'react-hot-toast';
import rideService from '../../services/rideService';

export function RateDriverScreen({ navigateTo, routeParams }) {
  const { rideId, driverId } = routeParams || {};
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock driver info for display purposes
  const mockDriver = {
    name: "Akinwale Ola",
    profilePic: "https://placehold.co/80x80/007bff/ffffff?text=AO",
    vehicle: "Toyota Corolla",
    licensePlate: "ABC-123-NG"
  };

  const handleSubmitRating = async () => {
    if (rating === 0) {
      toast.error("Please select a star rating.");
      return;
    }

    setLoading(true);
    try {
      const result = await rideService.submitDriverRating(rideId, driverId, rating, comment);
      if (result.success) {
        toast.success(result.message);
        navigateTo('MainApp'); // Or navigate to ride history/details
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      console.error("Error submitting rating:", err);
      toast.error(err.message || "Failed to submit rating.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter animate-slide-up">
      {/* Header */}
      <div className="relative bg-white shadow-sm p-4 flex items-center">
        <button onClick={() => navigateTo('MainApp')} className="p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 ml-4">Rate Your Driver</h2>
      </div>

      <div className="flex-grow p-6 flex flex-col items-center justify-center">
        <img
          src={mockDriver.profilePic}
          alt="Driver"
          className="w-24 h-24 rounded-full object-cover shadow-md mb-4"
        />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{mockDriver.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{mockDriver.vehicle} - {mockDriver.licensePlate}</p>

        <div className="mb-6">
          <p className="text-lg text-gray-700 mb-2">How was your ride?</p>
          <RatingStars
            rating={rating}
            editable={true}
            onRatingChange={setRating}
            size="text-4xl"
            starClassName="text-yellow-500"
            emptyStarClassName="text-gray-300"
          />
        </div>

        <InputField
          id="comment"
          label="Add a comment (optional)"
          type="text"
          placeholder="e.g., 'Great driver, very friendly!'"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          containerClassName="w-full max-w-md mb-6"
          className="h-24 resize-none"
          rows="4"
        />

        <Button
          variant="primary"
          size="lg"
          onClick={handleSubmitRating}
          loading={loading}
          disabled={rating === 0 || loading}
          className="w-full max-w-md"
        >
          {loading ? 'Submitting...' : 'Submit Rating'}
        </Button>
      </div>
    </div>
  );
}