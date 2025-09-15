"use client";

import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

/**
 * DirectionsPanel
 * @param {Array} steps - Array of OSM route instructions (strings or objects)
 */
export function DirectionsPanel({ steps }) {
  const [isOpen, setIsOpen] = useState(false);

  // Handle no directions
  if (!steps || !Array.isArray(steps) || steps.length === 0) return null;

  return (
    <div className="absolute top-4 right-4 z-10 sm:w-72">
      {/* Toggle button (mobile only) */}
      <button
        className="block sm:hidden bg-white p-3 rounded-full shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close directions" : "Open directions"}
      >
        {isOpen ? (
          <FaTimes className="text-gray-700 text-xl" />
        ) : (
          <FaBars className="text-gray-700 text-xl" />
        )}
      </button>

      {/* Directions list */}
      <div
        className={`bg-white shadow-lg p-4 rounded-lg text-sm transition-all duration-300 ease-in-out
          ${isOpen ? "block" : "hidden"} sm:block sm:max-h-[65vh] overflow-y-auto`}
      >
        <h4 className="font-semibold mb-3 text-lg">Route Directions</h4>
        <ol className="space-y-2 list-decimal list-inside">
          {steps.map((step, i) => {
            // ORS/OSRM steps usually come as objects with "instruction" property
            const instruction =
              typeof step === "string"
                ? step
                : step.instruction || step.text || JSON.stringify(step);

            return (
              <li
                key={i}
                className="text-gray-700 leading-snug"
                dangerouslySetInnerHTML={{ __html: instruction }}
              />
            );
          })}
        </ol>
      </div>
    </div>
  );
}










// import React, { useState } from "react";
// import { FaBars, FaTimes } from "react-icons/fa";

// export function DirectionsPanel({ steps }) {
//   const [isOpen, setIsOpen] = useState(false);

//   if (!steps || !Array.isArray(steps) || steps.length === 0) return null;

//   return (
//     <div className="absolute top-4 right-4 z-10 sm:w-64">
//       <button
//         className="block sm:hidden bg-white p-3 rounded-full shadow-lg"
//         onClick={() => setIsOpen(!isOpen)}
//         aria-label={isOpen ? "Close directions" : "Open directions"}
//       >
//         {isOpen ? (
//           <FaTimes className="text-gray-700 text-xl" />
//         ) : (
//           <FaBars className="text-gray-700 text-xl" />
//         )}
//       </button>

//       <div
//         className={`bg-white shadow-lg p-4 rounded-lg text-sm transition-all duration-300 ease-in-out
//           ${isOpen ? "block" : "hidden"} sm:block sm:max-h-[60vh] overflow-y-auto`}
//       >
//         <h4 className="font-semibold mb-2 text-lg">Directions</h4>
//         <ol className="space-y-1 list-decimal list-inside">
//           {steps.map((step, i) => (
//             <li
//               key={typeof step === "string" ? step.slice(0, 32) + i : i}
//               dangerouslySetInnerHTML={{ __html: step }}
//             />
//           ))}
//         </ol>
//       </div>
//     </div>
//   );
// }