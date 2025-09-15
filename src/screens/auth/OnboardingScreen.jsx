"use client"; 
import React, { useState } from 'react';
import { Button } from '@/components/common/Button';
import { OnboardingSlide } from '@/components/onboarding/OnboardingSlide';
import { OnboardingPagination } from '@/components/onboarding/OnboardingPagination';

const onboardingSlides = [
  {
    image: "https://placehold.co/300x200/e0ffe0/000000?text=Request+Ride",
    title: "Request a Ride",
    description: "Easily find and book a ride with just a few taps.",
  },
  {
    image: "https://placehold.co/300x200/e0ffe0/000000?text=Track+Driver",
    title: "Track Your Driver",
    description: "See your driver's location in real-time on the map.",
  },
  {
    image: "https://placehold.co/300x200/e0ffe0/000000?text=Enjoy+Ride",
    title: "Enjoy Your Ride",
    description: "Reach your destination safely and comfortably.",
  },
];

export function OnboardingScreen({ navigateTo }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigateTo('SignIn');
    }
  };

  const handleSkip = () => {
    navigateTo('SignIn');
  };

  const slide = onboardingSlides[currentSlide];

  return (
    <div className="flex flex-col items-center justify-between h-screen bg-white p-6 font-inter animate-fade-in">
      <div className="text-center mt-8">
        <OnboardingSlide
          image={slide.image}
          title={slide.title}
          description={slide.description}
        />
      </div>

      <div className="w-full flex justify-center space-x-2 mb-8">
        <OnboardingPagination
          totalSlides={onboardingSlides.length}
          currentSlide={currentSlide}
        />
      </div>

      <div className="w-full flex flex-col space-y-4 mb-8">
        <Button
          onClick={handleNext}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {currentSlide < onboardingSlides.length - 1 ? 'Next' : 'Get Started'}
        </Button>
        {currentSlide < onboardingSlides.length - 1 && (
          <Button
            onClick={handleSkip}
            variant="outline"
            size="lg"
            className="w-full"
          >
            Skip
          </Button>
        )}
      </div>
    </div>
  );
}
