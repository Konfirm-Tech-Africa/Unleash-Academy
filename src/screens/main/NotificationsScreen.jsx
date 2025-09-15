import React, { useState, useEffect } from 'react';
import  {Header} from '../../components/common/Header';
import { NotificationCard } from '../../components/notifications/NotificationCard'; // Import new component
import { LoadingSpinner } from '../../components/common/LoadingSpinner'; // Import LoadingSpinner
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';

export function NotificationsScreen({ navigateTo }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      setError(null);
      try {
        // Simulate API call for notifications
        await new Promise(resolve => setTimeout(resolve, 1000));
        setNotifications([
          { id: 'n1', type: 'ride_update', title: 'Ride Completed', message: 'Your ride with John Doe to Osun Mall is complete.', timestamp: '2 hours ago', read: false },
          { id: 'n2', type: 'promotion', title: 'Weekend Discount!', message: 'Get 15% off your next 3 rides. Use code WEEKEND15.', timestamp: 'Yesterday', read: false },
          { id: 'n3', type: 'info', title: 'App Update Available', message: 'New features and bug fixes are here! Update now.', timestamp: '2 days ago', read: true },
          { id: 'n4', type: 'ride_update', title: 'Driver Arrived', message: 'Your driver, Jane Smith, has arrived at your pickup location.', timestamp: '3 days ago', read: true },
        ]);
      } catch (err) {
        setError("Failed to load notifications.");
        toast.error("Failed to load notifications.");
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success("All notifications marked as read!");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header
        title="Notifications"
        onBack={() => navigateTo('MainApp')}
        rightContent={
          notifications.length > 0 && (
            <Button variant="text" size="sm" onClick={handleMarkAllAsRead}>
              Mark All Read
            </Button>
          )
        }
      />

      <div className="flex-grow overflow-y-auto mt-4 bg-white shadow-md rounded-lg mx-4 mb-4">
        {loading ? (
          <div className="p-8 flex justify-center items-center">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="text-center text-red-600 p-8">
            <p>{error}</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center text-gray-600 p-8">
            <p>No new notifications.</p>
          </div>
        ) : (
          <div>
            {notifications.map(notification => (
              <NotificationCard key={notification.id} notification={notification} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}