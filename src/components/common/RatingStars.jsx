import React from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

/**
 * Renders a star rating component.
 * @param {object} props - Component props.
 * @param {number} props.rating - The current rating value (e.g., 3.5).
 * @param {number} [props.maxRating=5] - The maximum possible rating.
 * @param {boolean} [props.editable=false] - If true, allows user to click to change rating.
 * @param {function} [props.onRatingChange] - Callback when rating changes (only if editable).
 * @param {string} [props.starClassName='text-yellow-400'] - Tailwind class for filled stars.
 * @param {string} [props.emptyStarClassName='text-gray-300'] - Tailwind class for empty stars.
 * @param {string} [props.size='text-xl'] - Tailwind class for star icon size.
 */
export function RatingStars({
  rating,
  maxRating = 5,
  editable = false,
  onRatingChange,
  starClassName = 'text-yellow-400',
  emptyStarClassName = 'text-gray-300',
  size = 'text-xl',
}) {
  const stars = [];
  for (let i = 1; i <= maxRating; i++) {
    const isFilled = i <= rating;
    const isHalf = !isFilled && i - 0.5 === rating; // Simple half-star logic (can be more complex)

    stars.push(
      <span
        key={i}
        className={`cursor-pointer ${editable ? 'hover:scale-110 transition-transform' : ''}`}
        onClick={() => editable && onRatingChange && onRatingChange(i)}
      >
        {isFilled ? (
          <FaStar className={`${starClassName} ${size}`} />
        ) : isHalf ? (
          // For simplicity, we'll just show a full star or empty star.
          // Real half-star might need a custom SVG or more complex logic.
          <FaStar className={`${starClassName} ${size} opacity-50`} /> // Visual cue for half
        ) : (
          <FaRegStar className={`${emptyStarClassName} ${size}`} />
        )}
      </span>
    );
  }
  return <div className="flex items-center space-x-0.5">{stars}</div>;
}
