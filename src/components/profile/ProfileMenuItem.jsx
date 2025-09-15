// components/profile/ProfileMenuItem.js
import React from 'react';
import { FaChevronRight } from 'react-icons/fa';

/**
 * ProfileMenuItem Component
 * A reusable component for individual items in the profile menu.
 *
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.icon - The icon to display on the left.
 * @param {string} props.title - The title of the menu item.
 * @param {string} [props.value] - An optional value to display on the right (e.g., email address).
 * @param {function} props.onClick - Callback function when the item is clicked.
 * @param {string} [props.className=''] - Additional CSS classes.
 */
export function ProfileMenuItem({ icon, title, value, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between w-full p-4 bg-white border-b border-gray-100 last:border-b-0
        hover:bg-gray-50 transition-colors duration-150 ${className}`}
    >
      <div className="flex items-center">
        {icon && <span className="mr-4 text-xl text-gray-600">{icon}</span>}
        <span className="text-gray-800 font-medium">{title}</span>
      </div>
      <div className="flex items-center">
        {value && <span className="text-gray-600 text-md mr-2">{value}</span>}
        <FaChevronRight className="text-gray-400 text-sm" />
      </div>
    </button>
  );
}

