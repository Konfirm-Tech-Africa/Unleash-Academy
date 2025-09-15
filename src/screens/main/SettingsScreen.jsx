import React from 'react';
import { FaChevronLeft, FaUser, FaBell, FaGlobe, FaQuestionCircle, FaShieldAlt, FaInfoCircle, FaLightbulb, FaUserPlus } from 'react-icons/fa';
import { Header } from '../../components/common/Header';
import { ProfileMenuItem } from '../../components/profile/ProfileMenuItem';
import { Button } from '../../components/common/Button';
import toast from 'react-hot-toast'; // Corrected: Changed to default import for toast

export function SettingsScreen({ navigateTo }) {
  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter">
      <Header title="Settings" onBack={() => navigateTo('MainApp')} />

      <div className="flex-grow overflow-y-auto mt-4 bg-white shadow-md rounded-lg mx-4 mb-4">
        <ProfileMenuItem
          icon={<FaUser />}
          title="Account Settings"
          onClick={() => navigateTo('Profile')}
        />
        <ProfileMenuItem
          icon={<FaBell />}
          title="Verifications"
          onClick={() => navigateTo('VerificationsScreen')}
        />
        <ProfileMenuItem
          icon={<FaGlobe />}
          title="Language"
          onClick={() => toast.info("Change language functionality coming soon!")}
        />
        <ProfileMenuItem
          icon={<FaShieldAlt />}
          title="Privacy Policy"
          onClick={() => toast.info("View Privacy Policy functionality coming soon!")}
        />
        <ProfileMenuItem
          icon={<FaQuestionCircle />}
          title="Help & Support"
          onClick={() => toast.info("Help & Support functionality coming soon!")}
        />
        <ProfileMenuItem
          icon={<FaLightbulb />}
          title="Tips for Riders"
          onClick={() => navigateTo('TipsScreen')}
        />
        <ProfileMenuItem
          icon={<FaUserPlus />}
          title="Invite Friends"
          onClick={() => navigateTo('InviteFriendsScreen')}
        />
        <ProfileMenuItem
          icon={<FaInfoCircle />}
          title="App Version"
          onClick={() => toast.info("App Version: 1.0.0")}
          className="cursor-default"
        />
      </div>

      <div className="p-4 bg-white shadow-lg">
        <Button
          variant="outline"
          size="lg"
          onClick={() => toast.info("Check for updates functionality coming soon!")}
          className="w-full"
        >
          Check for Updates
        </Button>
      </div>
    </div>
  );
}
