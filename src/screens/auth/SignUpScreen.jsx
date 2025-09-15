// src/screens/auth/SignUpScreen.jsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaIdCard, FaCar, FaCreditCard } from 'react-icons/fa';
import { InputField } from '../../components/common/InputField';
import { Button } from '../../components/common/Button';
import { Header } from '../../components/common/Header';
import { toast } from 'react-hot-toast';

export function SignUpScreen({ navigateTo }) {
  const router = useRouter();

  // State to manage the current step of the signup process
  const [step, setStep] = useState("register"); // 'register', 'riderDetails', 'verify'

  // States for general registration
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userType, setUserType] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  // States for OTP verification
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(60);

  // States for Rider/Driver specific details (including name moved here)
  const [riderFirstName, setRiderFirstName] = useState('');
  const [riderLastName, setRiderLastName] = useState('');
  const [driversLicenseNumber, setDriversLicenseNumber] = useState('');
  const [vehiclePlateNumber, setVehiclePlateNumber] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');

  // General UI states
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Helper to determine if the input value is an email
  const isEmail = (value) => /\S+@\S+\.\S+/.test(value);

  // Dynamically determine current contact info for API calls and UI display
  const currentContactInfo = isEmail(email) ? email : phoneNumber;

  // Effect for OTP countdown timer
  useEffect(() => {
    let timer;
    if (step === "verify" && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  // Handles the initial registration submission (Step 1)
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // --- Client-side Validations ---
    if (!agreed) {
      setError("You must agree to the terms and conditions.");
      toast.error("You must agree to the terms and conditions.");
      setLoading(false);
      return;
    }

    if (!currentContactInfo || !password || !confirmPassword || !userType) {
      setError("All fields are required.");
      toast.error("All fields are required.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      toast.error("Passwords do not match.");
      setLoading(false);
      return;
    }

    const payload = {
      password,
      userType,
      ...(isEmail(currentContactInfo) ? { email: currentContactInfo } : { phoneNumber: currentContactInfo }),
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Registration successful!");
        if (userType === 'rider') {
          // If rider, move to rider specific details collection
          setStep("verify");
        } else {
          // For customers, proceed directly to OTP verification
          setStep("verify");
          setCountdown(60);
        }
      } else {
        setError(data.message || "Registration failed. Please try again.");
        toast.error(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("An unexpected error occurred during registration.");
      toast.error("An unexpected error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  // Handles the submission of rider/driver specific details
  const handleRiderDetailsSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Client-side validation for rider specific fields
    if (!riderFirstName || !riderLastName || !driversLicenseNumber || !vehiclePlateNumber || !bankAccountNumber) {
      setError("All rider verification fields are required.");
      toast.error("All rider verification fields are required.");
      setLoading(false);
      return;
    }

    const riderDetailsPayload = {
      firstName: riderFirstName,
      lastName: riderLastName,
      driversLicenseNumber,
      vehiclePlateNumber,
      bankAccountNumber,
      ...(isEmail(currentContactInfo) ? { email: currentContactInfo } : { phoneNumber: currentContactInfo }),
      userType: 'rider'
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/rider/update-details`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(riderDetailsPayload),
        }
      );

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Rider details submitted successfully! Please verify OTP.");
        setStep("verify");
        setCountdown(60);
      } else {
        setError(data.message || "Failed to submit rider details. Please try again.");
        toast.error(data.message || "Failed to submit rider details.");
      }
    } catch (err) {
      console.error("Rider details submission error:", err);
      setError("An unexpected error occurred during rider details submission.");
      toast.error("An unexpected error occurred during rider details submission.");
    } finally {
      setLoading(false);
    }
  };

  // Handles OTP verification submission
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      otp,
      ...(isEmail(currentContactInfo) ? { email: currentContactInfo } : { phoneNumber: currentContactInfo }),
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/otp/verify`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (res.ok) {
        if (data.accessToken && data.refreshToken) {
          localStorage.setItem("token", data.accessToken);
          localStorage.setItem("refreshToken", data.refreshToken);
          localStorage.setItem("userType", userType);
          toast.success("Account verified and registered successfully!");
          router.push(`/dashboard`);
        } else {
          toast.success("Account verified successfully! Please sign in.");
          if (navigateTo) {
            navigateTo('SignIn');
          } else {
            router.push("/dashboard/auth?screen=SignIn");
          }
        }
      } else {
        setError(data.message || "Invalid OTP. Please try again.");
        toast.error(data.message || "Invalid OTP.");
      }
    } catch (err) {
      console.error("OTP verification error:", err);
      setError("An unexpected error occurred during OTP verification.");
      toast.error("An unexpected error occurred during OTP verification.");
    } finally {
      setLoading(false);
    }
  };

  // Handles OTP resend request
  const handleResend = async () => {
    setLoading(true);
    setError('');
    setCountdown(60);

    const payload = isEmail(currentContactInfo)
      ? { email: currentContactInfo }
      : { phoneNumber: currentContactInfo };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/otp/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "OTP resent successfully!");
      } else {
        setError(data.message || "Failed to resend OTP.");
        toast.error(data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      console.error("Resend OTP error:", err);
      setError("An unexpected error occurred during resend.");
      toast.error("Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Handles Google OAuth registration
  const handleGoogleRegister = () => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
      toast.error("Google registration is not available. Please contact support.");
      return;
    }
    window.location.href = `${backendUrl}/auth/google`;
  };

  // Function to reset all relevant states and go back to registration
  const handleBackToRegistration = () => {
    setStep("register");
    setError("");
    setCountdown(0);
    setEmail("");
    setPhoneNumber("");
    setOtp("");
    setPassword("");
    setConfirmPassword("");
    setAgreed(false);
    setUserType("");
    setRiderFirstName("");
    setRiderLastName("");
    setDriversLicenseNumber("");
    setVehiclePlateNumber("");
    setBankAccountNumber("");
  };

  // Dynamic header title based on current step
  const getHeaderTitle = () => {
    switch (step) {
      case "register":
        return "Sign Up";
      case "riderDetails":
        return "Rider/Driver Details";
      case "verify":
        return "Verify Your Account";
      default:
        return "Sign Up";
    }
  };

  // Dynamic back button logic for header
  const handleHeaderBack = () => {
    if (step === "riderDetails" || step === "verify") {
      handleBackToRegistration();
    } else {
      if (navigateTo) {
        navigateTo('SignIn');
      } else {
        router.push('/dashboard/auth?screen=SignIn');
      }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter animate-fade-in">

      <div className="flex-grow flex items-center justify-center p-6 overflow-y-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
            {step === "register" && "Join Quiqerr"}
            {step === "riderDetails" && "Provide Your Details"}
            {step === "verify" && "Verify Your Account"}
          </h2>

          {/* Render Registration Form */}
          {step === "register" && (
            <form className="space-y-4 w-full" onSubmit={handleRegister}>
              {/* Email or Phone Input */}
              <InputField
                id="contactInfo"
                label="Email Address or Phone Number"
                type="text"
                placeholder="Enter email or phone number"
                value={currentContactInfo}
                onChange={(e) => {
                  const value = e.target.value;
                  if (isEmail(value)) {
                    setEmail(value);
                    setPhoneNumber("");
                  } else {
                    if (/^\d*$/.test(value) && value.length <= 15) {
                      setPhoneNumber(value);
                      setEmail("");
                    } else if (value.length === 0) {
                      setEmail("");
                      setPhoneNumber("");
                    } else {
                      setEmail(value);
                      setPhoneNumber("");
                    }
                  }
                }}
                required
                icon={isEmail(currentContactInfo) ? <FaEnvelope className="text-gray-400" /> : <FaPhone className="text-gray-400" />}
              />

              {/* User Type Selection */}
              <div className="mb-4">
                <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-1">Select your role</label>
                <select
                  id="userType"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 bg-white text-gray-900"
                  required
                >
                  <option value="">Select your role</option>
                  <option value="customer">Customer</option>
                  <option value="rider">Rider/Driver</option>
                </select>
              </div>

              {/* Password Input */}
              <InputField
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                icon={<FaLock className="text-gray-400" />}
              />
              {/* Confirm Password Input */}
              <InputField
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                icon={<FaLock className="text-gray-400" />}
              />

              {/* Terms and Conditions Checkbox */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="agreed"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mr-2 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="agreed" className="text-sm text-gray-700">
                  I agree to the{" "}
                  <span className="text-green-600 hover:underline cursor-pointer">
                    Terms and Conditions
                  </span>
                  .
                </label>
              </div>

              {/* Sign Up Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={!agreed || loading}
                className="w-full mt-6"
              >
                {loading ? "Registering..." : "Sign Up"}
              </Button>

              {/* "Or" Separator */}
              <div className="relative my-4 flex items-center justify-center text-xs text-gray-500">
                <span className="absolute left-0 right-0 h-px bg-gray-300"></span>
                <span className="bg-white px-2 z-10">Or</span>
              </div>

              {/* Sign Up with Google Button */}
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleGoogleRegister}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2"
              >
                <img src="/google-logo.svg" alt="Google" className="h-5 w-5" />
                Google
              </Button>

              {/* Already have an account? */}
              <p className="text-center text-gray-600 text-sm mt-4">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigateTo ? navigateTo('SignIn') : router.push('/dashboard/auth?screen=SignIn')}
                  className="text-green-600 hover:underline font-semibold"
                >
                  Sign In
                </button>
              </p>
            </form>
          )}

          {/* Render Rider/Driver Details Form */}
          {step === "riderDetails" && (
            <form className="space-y-4 w-full" onSubmit={handleRiderDetailsSubmit}>
              <p className="text-sm text-gray-600 text-center mb-4">
                As a Rider/Driver, please provide your personal and vehicle details.
              </p>

              {/* Rider First Name */}
              <InputField
                id="riderFirstName"
                label="First Name"
                type="text"
                placeholder="Enter your first name"
                value={riderFirstName}
                onChange={(e) => setRiderFirstName(e.target.value)}
                required
                icon={<FaUser className="text-gray-400" />}
              />
              {/* Rider Last Name */}
              <InputField
                id="riderLastName"
                label="Last Name"
                type="text"
                placeholder="Enter your last name"
                value={riderLastName}
                onChange={(e) => setRiderLastName(e.target.value)}
                required
                icon={<FaUser className="text-gray-400" />}
              />

              {/* Driver's License Number */}
              <InputField
                id="driversLicenseNumber"
                label="Driver's License Number"
                type="text"
                placeholder="Enter your driver's license number"
                value={driversLicenseNumber}
                onChange={(e) => setDriversLicenseNumber(e.target.value)}
                required
                icon={<FaIdCard className="text-gray-400" />}
              />

              {/* Vehicle Plate Number */}
              <InputField
                id="vehiclePlateNumber"
                label="Vehicle Plate Number"
                type="text"
                placeholder="Enter your vehicle plate number"
                value={vehiclePlateNumber}
                onChange={(e) => setVehiclePlateNumber(e.target.value)}
                required
                icon={<FaCar className="text-gray-400" />}
              />

              {/* Bank Account Number */}
              <InputField
                id="bankAccountNumber"
                label="Bank Account Number"
                type="text"
                placeholder="Enter your bank account number"
                value={bankAccountNumber}
                onChange={(e) => setBankAccountNumber(e.target.value)}
                required
                icon={<FaCreditCard className="text-gray-400" />}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-6"
              >
                {loading ? "Submitting..." : "Submit Details"}
              </Button>

              <button
                type="button"
                onClick={handleBackToRegistration}
                className="w-full text-sm text-gray-600 mt-2 hover:underline"
              >
                Back to Registration
              </button>
            </form>
          )}

          {/* Render OTP Verification Form */}
          {step === "verify" && (
            <form className="space-y-4 w-full" onSubmit={handleVerify}>
              <p className="text-sm text-gray-600 text-center">
                We've sent an OTP to <strong>{currentContactInfo}</strong>.
              </p>
              <InputField
                id="otp"
                label="Enter OTP"
                type="text"
                placeholder="e.g., 123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                icon={<FaLock className="text-gray-400" />}
              />
              <p className="text-sm text-gray-500 text-center">
                {countdown > 0 ? (
                  `Resend OTP in ${countdown}s`
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-green-600 hover:underline"
                    disabled={loading}
                  >
                    Resend OTP
                  </button>
                )}
              </p>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading || otp.length < 4}
                className="w-full"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </Button>
              <button
                type="button"
                onClick={handleBackToRegistration}
                className="w-full text-sm text-gray-600 mt-2 hover:underline"
              >
                Back to Registration
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}