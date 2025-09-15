// components/common/MessageBox.js
import React from 'react';

/**
 * MessageBox Component
 * A custom modal component to display messages to the user,
 * replacing the native alert() function.
 *
 * @param {object} props - The component props.
 * @param {string} props.message - The message to display in the box.
 * @param {string} [props.title='Message'] - The title of the message box.
 * @param {function} props.onClose - Callback function when the message box is closed.
 * @param {boolean} props.isVisible - Controls the visibility of the message box.
 */
export const MessageBox = ({ message, title = 'Message', onClose, isVisible }) => {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all duration-300 scale-100 opacity-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">{title}</h3>
        <p className="text-gray-700 mb-6">{message}</p>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-green-500 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors duration-200 shadow-md"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

