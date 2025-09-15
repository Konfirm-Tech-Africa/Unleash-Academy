"use client";
import React from 'react';
import { FaSpinner } from 'react-icons/fa';

/**
 * A simple loading spinner component.
 * @param {object} props - Component props.
 * @param {string} [props.size='text-4xl'] - Tailwind class for the spinner size.
 * @param {string} [props.color='text-green-500'] - Tailwind class for the spinner color.
 * @param {string} [props.className=''] - Additional Tailwind classes.
 */
export function LoadingSpinner({ size = 'text-4xl', color = 'text-green-500', className = '' }) {
  return (
    <div className={`flex justify-center items-center ${className}`}>
      <FaSpinner className={`animate-spin ${size} ${color}`} />
    </div>
  );
}
