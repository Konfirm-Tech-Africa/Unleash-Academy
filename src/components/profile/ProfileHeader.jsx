// components/profile/ProfileHeader.js
"use client"; // This component might contain client-side interactivity, so mark it as client
import React from 'react';
import { FaUserCircle, FaEdit } from 'react-icons/fa';
import { Button } from '../common/Button'; // Assuming Button is in common

/**
 * ProfileHeader Component
 * Displays the user's profile picture, name, email, and an edit profile button.
 * This component is presentational and receives user data via props.
 *
 * @param {object} props - The component props.
 * @param {object} props.user - User object containing name, email, and profilePic.
 * @param {string} props.user.firstName
 *  * @param {string} props.user.lastName
 * @param {string} props.user.email - The user's email.
 * @param {string} props.user.avatar - URL of the user's profile picture.
 * @param {function} props.onEditProfile - Callback function for the edit profile button.
 */
export function ProfileHeader({ user, onEditProfile }) {
  return (
    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-b-3xl shadow-md flex flex-col items-center">
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt="Profile"
          className="w-24 h-24 rounded-full border-4 border-white object-cover mb-3"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/100x100/A7F3D0/047857?text=User'; // Fallback
          }}
        />
      ) : (
        <FaUserCircle className="text-white text-8xl mb-3 opacity-80" />
      )}
      <h2 className="text-2xl font-bold mb-1">{user?.lastName || 'Guest User'}</h2>
      <p className="text-green-100 text-sm mb-4">{user?.email || 'N/A'}</p>
      <Button
        variant="outline"
        className="border-white text-white hover:bg-white hover:text-green-600"
        onClick={onEditProfile}
      >
        <FaEdit className="mr-2" /> Edit Profile
      </Button>
    </div>
  );
}

