// This component should ideally be named ProfilePage and located in pages/profile/index.js
// but is provided as ProfileScreen as per your request to modify the given code.
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCreditCard, FaLock, FaBell, FaInfoCircle, FaSignOutAlt, FaCalendarAlt, FaVenusMars } from 'react-icons/fa'; // Added FaCalendarAlt, FaVenusMars
import { Header } from '../../components/common/Header'; // Ensure named import
import { ProfileHeader } from '../../components/profile/ProfileHeader';
import { ProfileMenuItem } from '../../components/profile/ProfileMenuItem';
import { Button } from '../../components/common/Button';
import { MessageBox } from '../../components/common/MessageBox'; // Import MessageBox
import { getUserProfile } from '@/services/getUserProfile'; // Ensure correct path for getUserProfile
import { LoadingSpinner } from '@/components/common/LoadingSpinner';


export function ProfileScreen({navigateTo}) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [messageBox, setMessageBox] = useState({ isVisible: false, title: '', message: '' });

  useEffect(() => {
    const fetchUserProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getUserProfile();
        console.log(data)
        if (data) { // Always check for data.user
          setUser({
            firstName: data.user?.firstName || 'User', // Use optional chaining and fallback
            lastName: data.user?.lastName || 'Name',   // Use optional chaining and fallback
            email: data.user?.email || 'user@example.com',
            avatar: data.user?.avatar || 'https://placehold.co/100x100/A7F3D0/047857?text=User',
            phoneNumber: data.user?.phoneNumber || 'N/A',
            address: data.user?.address || 'Not set',
            dob: data.user?.dob || 'Not set', // Added dob
            gender: data.user?.gender || 'Not set', // Added gender
          });
        } else {
          // If no user data at all, or initial fetch fails to return user
          setError("Failed to load profile data. Please sign in.");
          router.push('/auth'); // Redirect to sign-in if no user data
        }
      } catch (err) {
        setError("Failed to load profile: " + err.message);
        console.error("Profile fetch error in component:", err);
        router.push('/auth'); // Redirect on severe fetch error
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []); // Empty dependency array means this runs once on mount

  const handleEditProfile = () => {
    navigateTo('ProfileEditScreen'); // Navigate to the profile edit page (assuming it's at /dashboard/settings)
  };

  const showMessageBox = (title, message) => {
    setMessageBox({ isVisible: true, title, message });
  };

  const closeMessageBox = () => {
    setMessageBox({ ...messageBox, isVisible: false });
  };

  const handleLogout = () => {
    showMessageBox('Logout', 'You have been logged out.'); // Show message box
    localStorage.removeItem("token"); // Clear token
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("userType");
    localStorage.removeItem("userName");
    localStorage.removeItem("isKycVerified");
    localStorage.removeItem("isProfileComplete");
    router.push('/auth'); // Redirect to /auth (which should lead to signin/onboarding)
  };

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

  if (!user) {
    // This case should ideally be handled by useEffect's redirect, but as a fallback
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gray-50 font-inter">
        <p className="text-gray-700 text-lg">No user data available. Please sign in.</p>
        <Button onClick={() => router.push('/signin')} className="mt-4">
          Go to Sign In
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="My Profile" onBack={() => navigateTo('Settings')} />

      <ProfileHeader user={user} onEditProfile={handleEditProfile} />

      <div className="flex-grow overflow-y-auto mt-4 bg-white shadow-md rounded-lg mx-4 mb-4">
        <ProfileMenuItem
          icon={<FaEnvelope />}
          title="Email"
          value={user.email}
          onClick={() => showMessageBox('Change Email', 'Email change functionality coming soon!')}
        />
        <ProfileMenuItem
          icon={<FaPhone />}
          title="Phone Number"
          value={user.phoneNumber}
          onClick={() => showMessageBox('Change Phone', 'Phone number change functionality coming soon!')}
        />
        <ProfileMenuItem
          icon={<FaMapMarkerAlt />}
          title="Address"
          value={user.address}
          onClick={() => showMessageBox('Address', 'Manage address functionality coming soon!')}
        />
        <ProfileMenuItem
          icon={<FaCalendarAlt />}
          title="Date of Birth"
          value={user.dob}
          onClick={() => showMessageBox('Date of Birth', 'Date of birth can be updated in profile edit.')}
        />
        <ProfileMenuItem
          icon={<FaVenusMars />}
          title="Gender"
          value={user.gender}
          onClick={() => showMessageBox('Gender', 'Gender can be updated in profile edit.')}
        />
        <ProfileMenuItem
          icon={<FaCreditCard />}
          title="Payment Methods"
          onClick={() => navigateTo('PaymentMethodScreen')} // Navigate to PaymentMethodScreen
        />
        <ProfileMenuItem
          icon={<FaLock />}
          title="Change Password"
          onClick={() => navigateTo('/auth/set-password?fromProfile=true')} // Navigate to SetPassword
        />
        <ProfileMenuItem
          icon={<FaInfoCircle />}
          title="About Quiqerr"
          onClick={() => showMessageBox('About Aber', 'Information about the Aber app.')}
        />
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="danger"
          size="lg"
          onClick={handleLogout}
          className="w-full"
        >
          <FaSignOutAlt className="mr-2" /> Logout
        </Button>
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
