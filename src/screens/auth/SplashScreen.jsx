"use client";
import React, { useEffect } from 'react';
import Image from 'next/image';

export function SplashScreen({ navigateTo }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localStorage.getItem('token')) {
        navigateTo('MainApp');   // ✅ go to app if token exists
      } else {
        navigateTo('Onboarding'); // ✅ else go to onboarding
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-600 text-white font-inter">
      <Image
        src="https://placehold.co/150x150/FFFFFF/000000?text=Quiqerr+Logo"
        alt="Quiqerr Logo"
        width={150}
        height={150}
        className="mb-4 animate-fade-in"
      />
      <h1 className="text-4xl font-bold animate-fade-in">Quiqerr</h1>
      <p className="text-lg mt-2 animate-fade-in">Your Ride, Instantly.</p>
    </div>
  );
}
