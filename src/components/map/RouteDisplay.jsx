import React from 'react';
import { FaRoad, FaClock } from 'react-icons/fa';

/**
 * Displays textual summary of a route, such as distance and duration.
 * This component works in conjunction with a map component that handles visual route rendering.
 * @param {object} props - Component props.
 * @param {string} [props.distance] - The total distance of the route (e.g., "10 km").
 * @param {string} [props.duration] - The total estimated duration of the route (e.g., "20 min").
 * @param {string} [props.className=''] - Additional Tailwind CSS classes.
 */
export function RouteDisplay({ distance, duration, className = '' }) {
  if (!distance && !duration) return null;

  return (
    <div
      className={`flex items-center gap-4 bg-white rounded-lg shadow px-4 py-2 text-gray-800 ${className}`}
      aria-label="Route summary"
    >
      {distance && (
        <span className="flex items-center gap-1" title="Distance">
          <FaRoad className="text-blue-500" aria-hidden="true" />
          <span>{distance}</span>
        </span>
      )}
      {duration && (
        <span className="flex items-center gap-1" title="Estimated duration">
          <FaClock className="text-green-500" aria-hidden="true" />
          <span>{duration}</span>
        </span>
      )}
    </div>
  );
}
