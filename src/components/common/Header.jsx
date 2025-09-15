// components/common/Header.js
"use client"; // This directive is essential for client-side hooks like useRouter
import React from 'react';
import { useRouter, useNa } from 'next/navigation'; // <--- THIS MUST BE 'next/navigation' for App Router
import { FaArrowLeft } from 'react-icons/fa';

/**
 * Header Component
 * A reusable header component for pages, with a title and an optional back button.
 *
 * @param {object} props - The component props.
 * @param {string} props.title - The title to display in the header.
 * @param {function} [props.onBack] - Callback function for the back button. If not provided, router.back() is used.
 */
export const Header = ({ title, onBack }) => {
  const router = useRouter();

  const handleBackClick = () => {
    if (onBack) {
      onBack(); // Call the provided onBack function
    } else {
      router.back(); // Use Next.js router.back() as default for App Router
    }
  };

  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
      {/* Back button, always rendered as it's common for sub-pages */}
      <button
        onClick={handleBackClick}
        className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
        aria-label="Go back"
      >
        <FaArrowLeft className="text-gray-600 text-xl" />
      </button>

      <h1 className="text-2xl font-bold text-gray-800 flex-grow text-center">{title}</h1>
      <div className="w-8"></div> {/* Placeholder for right alignment, adjust as needed */}
    </header>
  );
};

