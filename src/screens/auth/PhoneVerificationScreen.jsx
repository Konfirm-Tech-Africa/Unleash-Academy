"use client";
import React, { useState, useEffect } from 'react';
import { FaMobileAlt, FaKey, FaChevronLeft, FaEnvelope } from 'react-icons/fa';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/common/InputField';
import { toast } from 'react-hot-toast';
import authService from '../../services/authService';

export function PhoneVerificationScreen({ navigateTo, routeParams }) {
  // Accept either email or phone from routeParams
  const initialEmail = routeParams?.email || '';
  const initialPhone = routeParams?.phoneNumber || '';
  const [email, setEmail] = useState(initialEmail);
  const [phoneNumber, setPhoneNumber] = useState(initialPhone);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);

  // Helper to determine if we are verifying by email or phone
  const isEmail = (value) => /\S+@\S+\.\S+/.test(value);
  const identifier = email ? email : phoneNumber;
  const isIdentifierEmail = isEmail(identifier);

  useEffect(() => {
    let timer;
    if (otpSent && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [otpSent, resendTimer]);

  const handleRequestOtp = async () => {
    setLoading(true);
    try {
      const result = await authService.requestOtp(identifier);
      if (result.success) {
        toast.success(result.message);
        setOtpSent(true);
        setResendTimer(60);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Request OTP failed:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await authService.verifyOtp(identifier, otp);
      if (result.success) {
        toast.success(result.message);
        navigateTo('SetPassword', { userId: result.user || identifier });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Verify OTP failed:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white p-6 font-inter animate-fade-in">
      <div className="w-full max-w-md">
        <button onClick={() => navigateTo('SignUp')} className="absolute top-6 left-6 p-2 rounded-full hover:bg-gray-100">
          <FaChevronLeft className="text-xl text-gray-700" />
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Verify Your {isIdentifierEmail ? "Email" : "Phone"}</h2>
        <p className="text-gray-600 mb-8 text-center">
          We need to verify your {isIdentifierEmail ? "email address" : "phone number"}. A verification code will be sent to you.
        </p>

        {!otpSent ? (
          <div className="w-full">
            {isIdentifierEmail ? (
              <InputField
                id="email"
                label="Email Address"
                type="email"
                placeholder="e.g., johndoe@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                icon={<FaEnvelope className="text-gray-400" />}
                className="mb-6"
              />
            ) : (
              <InputField
                id="phoneNumber"
                label="Phone Number"
                type="tel"
                placeholder="e.g., +2348012345678"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
                icon={<FaMobileAlt className="text-gray-400" />}
                className="mb-6"
              />
            )}
            <Button
              variant="primary"
              size="lg"
              loading={loading}
              disabled={!identifier || loading}
              onClick={handleRequestOtp}
              className="w-full"
            >
              Request OTP
            </Button>
          </div>
        ) : (
          <form onSubmit={handleVerifyOtp} className="w-full">
            <p className="text-center text-gray-700 mb-4">
              OTP sent to <span className="font-semibold">{identifier}</span>.
            </p>
            <InputField
              id="otp"
              label="Verification Code"
              type="text"
              placeholder="Enter 6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength="6"
              icon={<FaKey className="text-gray-400" />}
              className="mb-6 text-center tracking-widest"
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              disabled={!otp || otp.length !== 6 || loading}
              className="w-full mb-4"
            >
              Verify Code
            </Button>
            <Button
              variant="text"
              size="md"
              onClick={handleRequestOtp}
              disabled={resendTimer > 0 || loading}
              className="w-full"
            >
              {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : 'Resend Code'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}