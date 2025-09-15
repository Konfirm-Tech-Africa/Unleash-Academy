// components/notifications/NotificationCard.js
import React from 'react';
import { FaBell, FaCar, FaGift, FaInfoCircle } from 'react-icons/fa';

/**
 * NotificationCard Component
 * Displays a single notification with an icon, title, message, and timestamp.
 *
 * @param {object} props - The component props.
 * @param {object} props.notification - Notification object.
 * @param {string} props.notification.type - Type of notification (e.g., 'ride_update', 'promotion', 'info').
 * @param {string} props.notification.title - Title of the notification.
 * @param {string} props.notification.message - Message content of the notification.
 * @param {string} props.notification.timestamp - Timestamp of the notification.
 * @param {boolean} [props.notification.read=false] - Whether the notification has been read.
 */
export function NotificationCard({ notification }) {
  const getIcon = (type) => {
    switch (type) {
      case 'ride_update':
        return <FaCar className="text-blue-500" />;
      case 'promotion':
        return <FaGift className="text-purple-500" />;
      case 'info':
        return <FaInfoCircle className="text-gray-500" />;
      default:
        return <FaBell className="text-yellow-500" />;
    }
  };

  return (
    <div className="flex items-start p-4 bg-white border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
      <div className="p-2 rounded-full bg-gray-100 mr-3 mt-1">{getIcon(notification.type)}</div>
      <div className="flex-grow">
        <p className="font-semibold text-gray-800">{notification.title}</p>
        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
        <p className="text-xs text-gray-400 mt-1">{notification.timestamp}</p>
      </div>
      {!notification.read && (
        <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2 ml-2" title="Unread"></span>
      )}
    </div>
  );
}

