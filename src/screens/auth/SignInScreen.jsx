// src/screens/auth/SignInScreen.jsx
"use client";
import React, { useState, useEffect } from "react";
import { FaEnvelope, FaLock, FaPhone, FaKey, FaGoogle } from "react-icons/fa";
import { InputField } from "../../components/common/InputField";
import { Button } from "../../components/common/Button";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";
import { getUserProfile } from "../../services/getUserProfile";
import { useRouter } from "next/navigation";
import { connectSocket } from "@/utils/socket";

export function SignInScreen({ navigateTo }) {
  const router = useRouter();
  const [step, setStep] = useState("login");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(0);

  const isEmail = (value) => /\S+@\S+\.\S+/.test(value);
  const isPhoneNumber = (value) => /^\+?[0-9\s-()]{7,20}$/.test(value);

  useEffect(() => {
    let timer;
    if (step === "verify" && countdown > 0) {
      timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  // --- Central auth success handler ---
  const handleSuccessfulAuth = async (userData) => {
    try {
      localStorage.setItem("token", userData.accessToken);
      localStorage.setItem("refreshToken", userData.refreshToken);
      localStorage.setItem("userType", userData.user.userType || "customer");
      localStorage.setItem(
        "userName",
        `${userData.user.firstName ?? ""} ${userData.user.lastName ?? ""}`.trim()
      );

      const mergedUser = {
        ...userData.user,
        accessToken: userData.accessToken,
        refreshToken: userData.refreshToken,
      };
      localStorage.setItem("user", JSON.stringify(mergedUser));

      const isKycVerified =
        userData.user.verificationStatus === "approved" ? "true" : "false";
      localStorage.setItem("isKycVerified", isKycVerified);
      localStorage.setItem("isProfileComplete", "false");

      toast.success("Login successful! Checking profile...");

      // Connect Socket.IO after login
      connectSocket(userData.accessToken);

      let redirectPath = "/dashboard";
      try {
        const profileData = await getUserProfile();
        if (!profileData) {
          toast("Please complete your profile!", {
            icon: "ℹ️",
            duration: 5000,
          });
          redirectPath = "/dashboard/settings";
          localStorage.setItem("isProfileComplete", "false");
        } else {
          localStorage.setItem("isProfileComplete", "true");

          if (userData.user.userType === "rider") {
            redirectPath = "/dashboard/rider";
          } else if (userData.user.userType === "customer") {
            redirectPath = "/dashboard/customer";
          }

          if (isKycVerified === "false") {
            toast("Verify your KYC to unlock full features!", {
              icon: "⚠️",
              duration: 7000,
            });
          }
        }
      } catch {
        toast.error("Could not fetch profile. Redirecting to settings.");
        redirectPath = "/dashboard/settings";
        localStorage.setItem("isProfileComplete", "false");
      }

      router.push(redirectPath);
    } catch (err) {
      console.error("Error storing user data:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const trimmedIdentifier = emailOrPhone.trim();
      const response = await authService.verifyOtp(trimmedIdentifier, otp);

      if (response.success && response.accessToken && response.user) {
        await handleSuccessfulAuth(response);
      } else if (response.success) {
        toast.success("OTP verified! Please sign in again.");
        setStep("login");
      } else {
        toast.error(response.message || "Invalid OTP");
        setError(response.message || "Invalid OTP");
      }
    } catch (err) {
      console.error("OTP verification error:", err);
      toast.error("Error verifying OTP.");
      setError("Error verifying OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setCountdown(60);
      setLoading(true);
      const response = await authService.requestOtp(emailOrPhone.trim());
      if (response.success) {
        toast.success(response.message || "OTP resent!");
      } else {
        toast.error(response.message || "Failed to resend OTP.");
      }
    } catch (err) {
      console.error("Resend OTP error:", err);
      toast.error("Could not resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const trimmedIdentifier = emailOrPhone.trim();

    if (!trimmedIdentifier || !password) {
      setError("Please enter your email/phone and password.");
      toast.error("Please enter your email/phone and password.");
      setLoading(false);
      return;
    }

    try {
      const response = await authService.signIn(
        isEmail(trimmedIdentifier) ? trimmedIdentifier : null,
        password,
        isPhoneNumber(trimmedIdentifier) ? trimmedIdentifier : null
      );

      if (response.success) {
        await handleSuccessfulAuth(response);
      } else if (
        response.statusCode === 403 &&
        response.message?.includes("Account not verified")
      ) {
        setStep("verify");
        setCountdown(60);
        toast.error("Account not verified. Please verify with OTP.");
      } else {
        setError(response.message || "Invalid credentials.");
        toast.error(response.message || "Invalid credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Error during login. Please try again.");
      toast.error("Error during login.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordRequest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const trimmedIdentifier = emailOrPhone.trim();
      const response = await authService.forgotPassword(
        isEmail(trimmedIdentifier) ? trimmedIdentifier : null,
        isPhoneNumber(trimmedIdentifier) ? trimmedIdentifier : null
      );
      if (response.success) {
        toast.success(response.message || "Password reset sent!");
        setStep("login");
        setPassword("");
      } else {
        toast.error(response.message || "Failed to send reset link.");
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      toast.error("Error requesting password reset.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
      toast.error("Google login not available.");
      return;
    }
    window.location.href = `${backendUrl}/auth/google`;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-inter animate-fade-in">
      <div className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          {error && (
            <div
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
              role="alert"
            >
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {/* Login Form */}
          {step === "login" && (
            <form onSubmit={handleSubmit}>
              <InputField
                id="emailOrPhone"
                label="Email or Phone Number"
                type="text"
                placeholder="Enter your email or phone"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                required
                icon={isEmail(emailOrPhone) ? <FaEnvelope /> : <FaPhone />}
              />
              <InputField
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                icon={<FaLock />}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-6"
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setStep("forgotPassword")}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full mb-4"
              >
                <FaGoogle className="mr-2" /> Google
              </Button>

              <p className="text-center text-gray-600 text-sm">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() =>
                    navigateTo
                      ? navigateTo("SignUp")
                      : router.push("/auth?screen=SignUp")
                  }
                  className="text-green-600 hover:underline font-semibold"
                >
                  Sign Up
                </button>
              </p>
            </form>
          )}

          {/* OTP Verify Form */}
          {step === "verify" && (
            <form onSubmit={handleVerify}>
              <p className="text-center text-gray-600 mb-4">
                An OTP has been sent to <strong>{emailOrPhone}</strong>.
              </p>
              <InputField
                id="otp"
                label="OTP"
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                icon={<FaKey />}
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-6"
              >
                {loading ? "Verifying..." : "Verify Account"}
              </Button>
              <div className="text-center mt-4">
                {countdown > 0 ? (
                  <p className="text-gray-500 text-sm">
                    Resend OTP in {countdown}s
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={loading}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Forgot Password Form */}
          {step === "forgotPassword" && (
            <form onSubmit={handleForgotPasswordRequest}>
              <p className="text-center text-gray-600 mb-4">
                Enter your registered email or phone number.
              </p>
              <InputField
                id="forgotIdentifier"
                label="Email or Phone Number"
                type="text"
                placeholder="Enter your email or phone"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                required
                icon={isEmail(emailOrPhone) ? <FaEnvelope /> : <FaPhone />}
              />
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-6"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setStep("login")}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
