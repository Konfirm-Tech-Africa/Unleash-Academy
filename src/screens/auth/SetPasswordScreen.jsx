import React, { useState } from 'react';
import { FaLock, FaChevronLeft } from 'react-icons/fa';
import {Button} from '../../components/common/Button';
import {InputField} from '../../components/common/InputField';
import { toast } from 'react-hot-toast';
import authService from '../../services/authService';

export default function SetPasswordScreen({ navigateTo, routeParams }) {
  const userId = routeParams?.userId || 'tempUser';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.setPassword(userId, password);
      if (result.success) {
        toast.success(result.message);
        navigateTo('SignIn');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Set password failed:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white p-6 font-inter animate-fade-in">
      <div className="w-full max-w-md">
        <button onClick={() => navigateTo('PhoneVerification')} className="absolute top-6 left-6 p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Set Your Password</h2>
        <p className="text-gray-600 mb-8 text-center">Create a strong password for your Quiqerr account.</p>

        <form onSubmit={handleSubmit} className="w-full">
          <InputField
            id="newPassword"
            label="New Password"
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={<FaLock className="text-gray-400" />}
          />
          <InputField
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            icon={<FaLock className="text-gray-400" />}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            disabled={!password || !confirmPassword || loading}
            className="w-full mb-6 mt-4"
          >
            Set Password
          </Button>
        </form>
      </div>
    </div>
  );
}