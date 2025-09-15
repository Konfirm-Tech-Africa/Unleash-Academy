// src/screens/auth/SignUpScreen.jsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaPhone } from "react-icons/fa";
import { InputField } from "../../components/common/InputField";
import { Button } from "../../components/common/Button";
import { toast } from "react-hot-toast";

export function SignUpScreen({ navigateTo }) {
  const router = useRouter();

  // Steps: register → verify
  const [step, setStep] = useState("register");

  // States for registration
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  // OTP verification
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(60);

  // UI states
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isEmail = (value) => /\S+@\S+\.\S+/.test(value);
  const currentContactInfo = isEmail(email) ? email : phoneNumber;

  // Countdown timer
  useEffect(() => {
    let timer;
    if (step === "verify" && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  // Handle customer registration
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!agreed) {
      setError("You must agree to the terms and conditions.");
      toast.error("You must agree to the terms and conditions.");
      setLoading(false);
      return;
    }

    if (!currentContactInfo || !password || !confirmPassword) {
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
      userType: "customer",
      ...(isEmail(currentContactInfo)
        ? { email: currentContactInfo }
        : { phoneNumber: currentContactInfo }),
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
        setStep("verify");
        setCountdown(60);
      } else {
        setError(data.message || "Registration failed.");
        toast.error(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("An unexpected error occurred.");
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      otp,
      ...(isEmail(currentContactInfo)
        ? { email: currentContactInfo }
        : { phoneNumber: currentContactInfo }),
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
          localStorage.setItem("userType", "customer");
          toast.success("Account verified successfully!");
          router.push(`/dashboard`);
        } else {
          toast.success("Verified! Please sign in.");
          if (navigateTo) {
            navigateTo("SignIn");
          } else {
            router.push("/dashboard/auth?screen=SignIn");
          }
        }
      } else {
        setError(data.message || "Invalid OTP.");
        toast.error(data.message || "Invalid OTP.");
      }
    } catch (err) {
      console.error("OTP error:", err);
      setError("An unexpected error occurred.");
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    setLoading(true);
    setError("");
    setCountdown(60);

    const payload = isEmail(currentContactInfo)
      ? { email: currentContactInfo }
      : { phoneNumber: currentContactInfo };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/otp/resend`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "OTP resent!");
      } else {
        setError(data.message || "Failed to resend OTP.");
        toast.error(data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      console.error("Resend error:", err);
      setError("An unexpected error occurred.");
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Reset form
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
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter animate-fade-in">
      <div className="flex-grow flex items-center justify-center p-6 overflow-y-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">
              {error}
            </div>
          )}

          {/* Register Step */}
          {step === "register" && (
            <form className="space-y-4" onSubmit={handleRegister}>
              
              <h2 className="text-ml font-bold mb-6 text-gray-800 text-center">
                Quiqerr Customer
              </h2>

              {/* Email or Phone */}
              <InputField
              id="contactInfo"
              label="Email (required)"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              icon={<FaEnvelope />}
              />
              <InputField
              id="contactInfo"
              label="Phone (optional)"
              type="text"
              placeholder="Enter phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              icon={<FaPhone />}
              />

              {/* Password */}
              <InputField
                id="password"
                label="Password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                icon={<FaLock className="text-gray-400" />}
              />

              {/* Confirm Password */}
              <InputField
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                icon={<FaLock className="text-gray-400" />}
              />

              {/* Terms */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mr-2 h-4 w-4 text-green-600 border-gray-300 rounded"
                />
                <label className="text-sm text-gray-700">
                  I agree to the{" "}
                  <span className="text-green-600 hover:underline cursor-pointer">
                    Terms and Conditions
                  </span>
                </label>
              </div>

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

              {/* Already have account */}
              <p className="text-center text-gray-600 text-sm mt-4">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() =>
                    navigateTo
                      ? navigateTo("SignIn")
                      : router.push("/dashboard/auth?screen=SignIn")
                  }
                  className="text-green-600 hover:underline font-semibold"
                >
                  Sign In
                </button>
              </p>
            </form>
          )}

          {/* Verify Step */}
          {step === "verify" && (
            <form className="space-y-4" onSubmit={handleVerify}>
              <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
                Verify Your Account
              </h2>
              <p className="text-sm text-gray-600 text-center">
                OTP sent to <strong>{currentContactInfo}</strong>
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
