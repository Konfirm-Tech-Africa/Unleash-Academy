"use client";
import React from "react";
import { MapPin } from "lucide-react";

/**
 * Displays a list of clickable suggestion chips (works with OSM/Nominatim).
 * @param {object} props - Component props.
 * @param {{display_name: string, lat: string, lon: string, osm_id: string}[]} props.suggestions - An array of suggestion objects.
 * @param {function} props.onSelectSuggestion - Callback function when a chip is clicked.
 */
export const SuggestionChips = ({ suggestions, onSelectSuggestion }) => (
  <div className="flex flex-wrap gap-2">
    {suggestions.map((suggestion, index) => (
      <button
        key={`${suggestion.osm_id}-${suggestion.lat}-${suggestion.lon}-${index}`}
        onClick={() => onSelectSuggestion(suggestion)}
        className="flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
      >
        <MapPin size={14} className="text-blue-500" />
        {suggestion.display_name}
      </button>
    ))}
  </div>
);








// "use client"; 
// import React from 'react';

// /**
//  * Displays a list of clickable suggestion chips.
//  * @param {object} props - Component props.
//  * @param {{description: string, placeId: string}[]} props.suggestions - An array of suggestion objects.
//  * @param {function} props.onSelectSuggestion - Callback function when a chip is clicked.
//  */
// export const SuggestionChips = ({ suggestions, onSelectSuggestion }) => (
//   <div className="flex flex-wrap gap-2">
//     {suggestions.map((suggestion) => (
//       <button
//         key={suggestion.placeId}
//         onClick={() => onSelectSuggestion(suggestion)}
//         className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
//       >
//         {suggestion.description}
//       </button>
//     ))}
//   </div>
// );
