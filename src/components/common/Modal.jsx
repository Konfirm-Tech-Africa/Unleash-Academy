"use client";
import React from 'react';
import { FaTimes } from 'react-icons/fa';
import { Button } from './Button'; // Assuming Button is in the same common folder

/**
 * A reusable modal component.
 * @param {object} props - Component props.
 * @param {boolean} props.isOpen - Controls the visibility of the modal.
 * @param {function} props.onClose - Callback function when the modal is requested to be closed.
 * @param {React.ReactNode} props.children - The content to be displayed inside the modal.
 * @param {string} [props.title] - Optional title for the modal.
 * @param {string} [props.size='md'] - Size of the modal ('sm', 'md', 'lg').
 * @param {string} [props.className=''] - Additional Tailwind classes for the modal content.
 * @param {boolean} [props.showCloseButton=true] - Whether to show the close button.
 */
export function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = 'md',
  className = '',
  showCloseButton = true,
}) {
  if (!isOpen) return null;

  let modalWidthClass;
  switch (size) {
    case 'sm':
      modalWidthClass = 'max-w-sm';
      break;
    case 'lg':
      modalWidthClass = 'max-w-2xl';
      break;
    case 'md':
    default:
      modalWidthClass = 'max-w-md';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in">
      <div
        className={`bg-white rounded-lg shadow-xl p-6 relative w-full ${modalWidthClass} animate-slide-up ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
            aria-label="Close modal"
          >
            <FaTimes className="text-xl" />
          </button>
        )}
        {title && (
          <h3 id="modal-title" className="text-2xl font-bold text-gray-800 mb-4 pr-10">
            {title}
          </h3>
        )}
        {children}
      </div>
    </div>
  );
}