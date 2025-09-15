"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DriverHomeScreen } from '@/screens/main/Rider/DriverHomeScreen';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { getUserProfile } from '@/services/getUserProfile';
import { toast } from 'react-hot-toast';

export default function RiderPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getUserProfile();

        // ✅ Only allow drivers here
        if (data.user.userType !== "rider") {
          setError("Access Denied: You are not a rider.");
          toast.error("You are logged in as a rider.");
          router.push("/auth");
          return;
        }

        setUser(data.user);
      } catch (err) {
        setError("Failed to load profile: " + err.message);
        console.error("Profile fetch error:", err);
        router.push("/auth");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-4 text-red-600">Error: {error}</div>;
  }

  if (!user) {
    return <div className="p-4 text-center">No user found.</div>;
  }

  // ✅ Extract rider coordinates safely
  const coords = user?.profile?.location?.coordinates || [];
  const driverLocation = {
    lat: Number.isFinite(coords[1]) ? coords[1] : 6.5244, // Lagos default
    lng: Number.isFinite(coords[0]) ? coords[0] : 3.3792, // Lagos default
  };

  return (
    <DriverHomeScreen
      navigateTo={(route) => {
        window.location.href = `/${route}`;
      }}
      user={user}
      profile={user.profile}
      driverLocation={driverLocation} // ✅ always valid
    />
  );
}
