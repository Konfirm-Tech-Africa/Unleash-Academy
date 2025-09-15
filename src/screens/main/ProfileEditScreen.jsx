"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { MessageBox } from '@/components/common/MessageBox';
import { getUserProfile } from '@/services/getUserProfile';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
// We will replace this import with a local, more robust version for demonstration.
// In your actual project, you would update the logic in the external service file.
// import { getUserProfile } from '@/services/getUserProfile';

// This is the ProfileEditPage component, which allows a user to view and update their profile.
export function ProfileEditScreen({navigateTo}) {
  const router = useRouter();

  // State to hold the user's profile data
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dob: '',
    gender: '',
    phoneNumber: '',
    address: '',
    avatar: '', // Initial state for the avatar URL
  });

  // UI state management for loading and saving
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // State for a message box to show success or error notifications
  const [messageBox, setMessageBox] = useState({ isVisible: false, title: '', message: '' });

  // Placeholder for a file object if a new avatar is selected
  const [newAvatarFile, setNewAvatarFile] = useState(null);

  const fetchCurrentProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use our new, more robust fetch function
      const data = await getUserProfile();
     
      console.log("After fetchUserProfile:", data);

      if (data) {
        // Here's the key part: if data.profile is null or undefined, we use an empty object `{}`.
        // This prevents errors when trying to access properties like firstName, which won't exist yet.
        const profileData = data.user || {};
        console.log("Profile data to be set:", profileData);
        console.log("User data to be set:", data.user);
        
        // Populate the form fields with data from both the user and profile objects.
        setUser({
          firstName: profileData?.firstName || '',
          lastName: profileData?.lastName || '',
          email: data.user?.email || '',
          phoneNumber: data.user?.phoneNumber || '',
          address: data.user?.address || '',
          dob: data.user?.dob || '',
          gender: data.user?.gender || '',
          avatar: data.user?.avatar || 'https://placehold.co/100x100/A7F3D0/047857?text=User',
        });
      } else {
        console.warn("No valid user data received from fetchUserProfile. Redirecting to signin.");
        router.push('/auth');
      }
    } catch (err) {
      console.error("Profile edit fetch error:", err);
      setError("An error occurred while fetching the profile. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentProfile();
  }, [router]); // Add router to the dependency array to satisfy ESLint warnings.

  /**
   * Handles changes to the form input fields and updates the user state.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} e - The change event.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  /**
   * Handles the file input change for the avatar.
   * Creates a preview URL for the selected image.
   * @param {React.ChangeEvent<HTMLInputElement>} e - The file input change event.
   */
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAvatarFile(file);
      // Create a local URL for the image to display a preview
      const previewUrl = URL.createObjectURL(file);
      setUser(prevUser => ({
        ...prevUser,
        avatar: previewUrl,
      }));
    }
  };

  /**
   * Displays a message box with the given title and message.
   * @param {string} title - The title of the message box.
   * @param {string} message - The message content.
   */
  const showMessageBox = (title, message) => {
    setMessageBox({ isVisible: true, title, message });
  };

  /**
   * Closes the message box.
   */
  const closeMessageBox = () => {
    setMessageBox({ ...messageBox, isVisible: false });
  };

  /**
   * Handles the form submission to save the profile.
   * @param {React.FormEvent} e - The form submission event.
   */
  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        showMessageBox('Error', 'Authentication token missing. Please sign in again.');
        router.push('/auth');
        return;
      }

      // The payload for the API call. Include fields only if they have a value.
      const updatePayload = {
        email: user.email,
        phoneNumber: user.phoneNumber,
        firstName: user.firstName,
        lastName: user.lastName,
      };

      if (user.address) updatePayload.address = user.address;
      if (user.dob) updatePayload.dob = user.dob;
      if (user.gender) updatePayload.gender = user.gender;
      if (user.avatar) updatePayload.avatar = user.avatar;

      const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

      // First, try to update the profile with a PUT request
      let res = await fetch(`${baseUrl}/profile/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatePayload),
      });

      let result = await res.json();
      console.log("PUT request response:", result);

      // If the PUT request is successful, the profile was updated.
      if (res.ok) {
        showMessageBox('Success', 'Profile updated successfully!');
        // Update the state with the new data from the PUT response
        setUser(prevUser => ({
          ...prevUser,
          ...result.profile, // assuming the response contains the updated profile data
        }));
        setIsSaving(false);
        return; // Exit the function after success
      }

      // If PUT failed, it's likely because the profile doesn't exist. Attempt to create it with a POST request.
      console.log("PUT request failed, attempting to create profile with POST request.");
      res = await fetch(`${baseUrl}/profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatePayload),
      });

      result = await res.json();
      console.log("POST request response:", result);

      if (res.ok) {
        // Handle successful POST response
        showMessageBox('Success', 'Profile created successfully!');
        // Update the state with the new data from the POST response
        setUser(prevUser => ({
          ...prevUser,
          ...result.profile, // assuming the response contains the newly created profile data
        }));
      } else {
        // If both PUT and POST fail, throw an error
        throw new Error(result.message || `Failed to save profile with status ${res.status}`);
      }
    } catch (err) {
      setError(err.message);
      showMessageBox('Error', `Failed to save profile: ${err.message}`);
      console.error("Profile save error:", err);
    } finally {
      setIsSaving(false);
    }
  };

  // --- Render Logic ---

  if (loading) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gray-50 font-inter">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gray-50 font-inter">
        <p className="text-red-500 text-lg">Error: {error}</p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="Edit Profile" onBack={() => navigateTo('Profile')} />
      <div className="flex-grow overflow-y-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
          <div className="flex flex-col items-center mb-8">
            <img
              src={user.avatar}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-green-200 shadow-lg"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/100x100/A7F3D0/047857?text=User';
              }}
            />
            <label htmlFor="avatar-upload" className="mt-4 text-green-600 font-medium hover:underline cursor-pointer">
              Change Photo
              <input
                type="file"
                id="avatar-upload"
                name="avatar-upload"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden" // Hide the file input
              />
            </label>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label htmlFor="firstName" className="block text-gray-700 text-sm font-bold mb-2">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={user.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-gray-700 text-sm font-bold mb-2">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={user.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="phoneNumber" className="block text-gray-700 text-sm font-bold mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={user.phoneNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
                required
              />
            </div>
            <div>
              <label htmlFor="dob" className="block text-gray-700 text-sm font-bold mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                id="dob"
                name="dob"
                value={user.dob}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
              />
            </div>
            <div>
              <label htmlFor="gender" className="block text-gray-700 text-sm font-bold mb-2">
                Gender
              </label>
              <select
                id="gender"
                name="gender"
                value={user.gender}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg bg-white"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={user.address}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-lg"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </div>
      </div>

      <MessageBox
        isVisible={messageBox.isVisible}
        title={messageBox.title}
        message={messageBox.message}
        onClose={closeMessageBox}
      />
    </div>
  );
}
