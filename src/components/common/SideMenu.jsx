'use client';

import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaHistory, FaWallet, FaCog, FaSignOutAlt, FaHome, FaBell, FaGift, FaChevronRight } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { getUserProfile } from '@/services/getUserProfile';

// SideMenu is now a regular client component, not async
export const SideMenu = ({ showMenu, toggleMenu, navigateTo, handleLogout, user }) => {
  // Use state to store the fetched profile data
  const [profileData, setProfileData] = useState({ profile: null, user: null });
  const [loading, setLoading] = useState(true);

  // Use useEffect to fetch data asynchronously when the component mounts
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getUserProfile();
        setProfileData(data);
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
        toast.error("Failed to load user profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []); // Empty dependency array means this runs only once on mount

  if (!showMenu) return null;

  const handleMenuItemClick = (route) => {
    toggleMenu(); // Close menu on item click
    navigateTo(route);
  };

  // Display a loading state while fetching data
  if (loading) {
    return (
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-black bg-opacity-50">
        <div className="text-white">Loading profile...</div>
      </div>
    );
  }

  // Use the state variable to get the user's name and balance
  const userDisplayName = profileData.user?.firstName || profileData.user?.lastName || profileData.user?.email || profileData.user?.phoneNumber || 'Guest User';
  const userCashBalance = profileData.user?.wallet.balance !== undefined ? profileData.user?.wallet.balance.toFixed(2) : '0.00';
  
  return (
    <div className="fixed inset-0 z-20 flex">
      {/* Overlay background */}
      <div className="fixed inset-0 bg-black opacity-50" onClick={toggleMenu}></div>

      {/* Menu content */}
      <div className="relative w-64 bg-white shadow-xl flex flex-col h-full animate-slide-in-from-left">
        {/* Profile Section */}
        <div className="p-6 bg-green-700 text-white flex flex-col items-center justify-center rounded-br-3xl">
          <img
            src={user?.avatar || "https://placehold.co/80x80/FFFFFF/000000?text=U"}
            alt="User Avatar"
            className="w-20 h-20 rounded-full border-4 border-white shadow-md mb-3 object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/80x80/FFFFFF/000000?text=U";
            }}
          />
          <h3 className="text-xl font-semibold mb-1">{userDisplayName}</h3>
          <button
            onClick={() => handleMenuItemClick('Wallet')}
            className="flex items-center bg-white text-green-800 bg-opacity-20 rounded-full px-4 py-1 text-sm font-bold hover:bg-opacity-30 transition-colors"
          >
            Cash {userCashBalance} <FaChevronRight className="ml-2 text-xs text-green-800" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow overflow-y-auto">
          <ul className="py-2">
            <li>
              <button
                onClick={() => handleMenuItemClick('MainApp')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaHome className="mr-4 text-lg" /> Home
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick('Wallet')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaWallet className="mr-4 text-lg" /> My Wallet
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick('MyRides')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaHistory className="mr-4 text-lg" /> History
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick('NotificationsScreen')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaBell className="mr-4 text-lg" /> Notifications
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick('InviteFriendsScreen')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaGift className="mr-4 text-lg" /> Invite Friends
              </button>
            </li>
            <li>
              <button
                onClick={() => handleMenuItemClick('Settings')}
                className="flex items-center w-full p-4 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <FaCog className="mr-4 text-lg" /> Settings
              </button>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center w-full p-4 text-red-600 hover:bg-red-50 transition-colors"
              >
                <FaSignOutAlt className="mr-4 text-lg" /> Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};
