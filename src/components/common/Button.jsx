"use client"; 
import React from 'react';
import { FaSpinner } from 'react-icons/fa';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  className = '',
  type = 'button',
  ...rest
}) => {
  let baseStyles = "flex items-center justify-center font-semibold rounded-lg transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";
  let variantStyles = "";
  let sizeStyles = "";

  switch (variant) {
    case 'primary':
      variantStyles = "bg-green-500 text-white hover:bg-green-600 focus:ring-green-500";
      break;
    case 'secondary':
      variantStyles = "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500";
      break;
    case 'outline':
      variantStyles = "border border-gray-300 text-gray-700 hover:bg-gray-100 focus:ring-gray-300";
      break;
    case 'text':
      variantStyles = "text-blue-600 hover:text-blue-800 focus:ring-blue-600";
      break;
    case 'danger':
      variantStyles = "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500";
      break;
    default:
      variantStyles = "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-200";
  }

  switch (size) {
    case 'sm':
      sizeStyles = "px-3 py-1 text-sm";
      break;
    case 'md':
      sizeStyles = "px-4 py-2 text-base";
      break;
    case 'lg':
      sizeStyles = "px-6 py-3 text-lg";
      break;
    default:
      sizeStyles = "px-4 py-2 text-base";
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className} ${
        (disabled || loading) ? 'opacity-70 cursor-not-allowed' : ''
      }`}
      {...rest}
    >
      {loading && <FaSpinner className="animate-spin mr-2" />}
      {children}
    </button>
  );
};