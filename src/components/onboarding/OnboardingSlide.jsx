import React from 'react';

export function OnboardingSlide({ image, title, description }) {
  return (
    <div className="flex flex-col items-center text-center px-4">
      <img
        src={image}
        alt={title}
        className="w-full max-w-xs mx-auto mb-8 rounded-lg shadow-md"
      />
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
      <p className="text-gray-600 text-lg px-4">{description}</p>
    </div>
  );
}
