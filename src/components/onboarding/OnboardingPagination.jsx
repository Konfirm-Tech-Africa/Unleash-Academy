import React from 'react';

export function OnboardingPagination({ totalSlides, currentSlide }) {
  return (
    <div className="flex justify-center space-x-2">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <span
          key={index}
          className={`block w-3 h-3 rounded-full ${
            index === currentSlide ? 'bg-green-500' : 'bg-gray-300'
          }`}
        ></span>
      ))}
    </div>
  );
}
