'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/common/Button';
import { InputField } from '@/components/common/InputField';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Navbar from '@/navigation/HomeNavbar';
import Footer from '@/navigation/HomeFooter'
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaIdCard,
  FaCar,
  FaCreditCard,
  FaCity,
} from 'react-icons/fa';

export default function DriverRegisterPage() {
  const router = useRouter();

  // Step control
  const [step, setStep] = useState('register');

  // Form state
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  // OTP state
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(60);

  // Driver details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [city, setCity] = useState('');
  const [driversLicenseNumber, setDriversLicenseNumber] = useState('');
  const [vehiclePlateNumber, setVehiclePlateNumber] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');

  const [loading, setLoading] = useState(false);

  // Countdown
  useEffect(() => {
    let timer;
    if (step === 'verify' && countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!agreed) {
      toast.error('You must agree to the terms.');
      return;
    }
    if (!email || !password || !confirmPassword) {
      toast.error('Email, password and confirmation are required.');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        password,
        userType: 'rider',
        email,
        ...(phoneNumber ? { phoneNumber } : {}),
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Registered. Provide driver details.');
        setStep('driverDetails');
      } else {
        toast.error(data.message || 'Registration failed.');
      }
    } catch {
      toast.error('Unexpected error during registration.');
    } finally {
      setLoading(false);
    }
  };

  // Driver details
  const handleDriverDetailsSubmit = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !city || !driversLicenseNumber || !vehiclePlateNumber || !bankAccountNumber) {
      toast.error('All fields required.');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        firstName,
        lastName,
        city,
        driversLicenseNumber,
        vehiclePlateNumber,
        bankAccountNumber,
        email,
        ...(phoneNumber ? { phoneNumber } : {}),
        userType: 'driver',
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/driver/update-details`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Details submitted, verify OTP.');
        setStep('verify');
        setCountdown(60);
      } else {
        toast.error(data.message || 'Failed to submit details.');
      }
    } catch {
      toast.error('Unexpected error submitting driver details.');
    } finally {
      setLoading(false);
    }
  };

  // OTP verify
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Enter OTP');
      return;
    }
    setLoading(true);
    try {
      const payload = { otp, email, ...(phoneNumber ? { phoneNumber } : {}) };
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Verified successfully!');
        router.push('/driver-verification');
      } else {
        toast.error(data.message || 'Invalid OTP');
      }
    } catch {
      toast.error('Unexpected error verifying OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setCountdown(60);
    const payload = { email, ...(phoneNumber ? { phoneNumber } : {}) };
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/otp/resend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) toast.success('OTP resent!');
      else toast.error('Failed to resend OTP.');
    } catch {
      toast.error('Unexpected error resending OTP.');
    }
  };

  return (
    <>
    <Navbar/>
    
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* Hero with background image + overlay form */}
      <section className="relative bg-black text-white flex flex-col md:flex-row md:h-[500px] pt-10 pb-10 mt-15">
        <div className="absolute inset-0">
          <img
            src="/assets/images/driving.jpg"
            alt="Driving background"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row mx-auto px-4 md:px-10 py-0 md:py-0 md:gap-8 gap-6">
          {/* Left hero text */}
          <div className="flex-1 flex flex-col justify-center text-center md:text-left md:pr-20 pr-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Make money with <br /> <span className="text-green-400">Quiqerr</span> in Nigeria
            </h1>
            <p className="text-base md:text-lg">
              Become a driver or a rider, set your schedule <br/>and earn money on your terms.
            </p>
          </div>
        <div>
          {/* Right form */}
          <div className="flex-1 bg-white text-gray-800 rounded-xl shadow-xl p-6 max-w-md mx-auto w-full">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Register as Rider</h2>
            {step === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <InputField
                  label="Email (required)"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  icon={<FaEnvelope />}
                />
                <InputField
                  label="Phone (optional)"
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  icon={<FaPhone />}
                />
                <InputField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  icon={<FaLock />}
                />
                <InputField
                  label="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  icon={<FaLock />}
                />
                <label className="flex items-start space-x-2 text-xs">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  <span>
                    By registering, you agree to our{' '}
                    <a href="#" className="underline">Terms of Service</a> and{' '}
                    <a href="#" className="underline">Privacy Policy</a>.
                  </span>
                </label>
                <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                  {loading ? 'Registering...' : 'Register as Rider/Driver'}
                </Button>
                
                <p className="text-center text-xs md:text-sm mt-2">
                Already have an account?{" "}
                <a href="/auth" className="text-green-600 underline">Log in</a>
              </p>
              </form>
            )}

            {step === 'driverDetails' && (
              <form onSubmit={handleDriverDetailsSubmit} className="space-y-4">
                <InputField label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} icon={<FaUser />} required />
                <InputField label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} icon={<FaUser />} required />
                <InputField label="City" value={city} onChange={(e) => setCity(e.target.value)} icon={<FaCity />} required />
                <InputField label="Driver's License" value={driversLicenseNumber} onChange={(e) => setDriversLicenseNumber(e.target.value)} icon={<FaIdCard />} required />
                <InputField label="Vehicle Plate Number" value={vehiclePlateNumber} onChange={(e) => setVehiclePlateNumber(e.target.value)} icon={<FaCar />} required />
                <InputField label="Bank Account Number" value={bankAccountNumber} onChange={(e) => setBankAccountNumber(e.target.value)} icon={<FaCreditCard />} required />
                <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                  {loading ? 'Submitting...' : 'Submit Details'}
                </Button>
              </form>
            )}

            {step === 'verify' && (
              <form onSubmit={handleVerify} className="space-y-4">
                <InputField label="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
                <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                  {loading ? 'Verifying...' : 'Verify & Continue'}
                </Button>
                <p className="text-center text-sm mt-2">
                  Didn’t get OTP?{' '}
                  <button type="button" onClick={handleResend} disabled={countdown > 0} className="text-green-600 underline">
                    Resend {countdown > 0 && `(${countdown}s)`}
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
        </div>
      </section>

      {/* Why Quiqerr */}
      <section className="container mx-auto px-4 md:px-10 py-12 text-center mt-20">
        <h2 className="text-2xl font-bold mb-8">Why drive with Quiqerr?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div><h3 className="font-semibold text-lg">Drive when you like</h3><p>Earn during evenings, weekends, or full-time.</p></div>
          <div><h3 className="font-semibold text-lg">Reliable income</h3><p>Get trips from a large rider network anytime.</p></div>
          <div><h3 className="font-semibold text-lg">Weekly payouts</h3><p>Receive your earnings weekly, no hidden fees.</p></div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 md:px-10 text-center">
          <h2 className="text-2xl font-bold mb-8">Get started in 3 steps</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div><span className="text-green-600 text-3xl font-bold">1</span><h3 className="font-semibold mt-2">Register</h3><p>Fill in your details and submit.</p></div>
            <div><span className="text-green-600 text-3xl font-bold">2</span><h3 className="font-semibold mt-2">Upload documents</h3><p>Provide the required driver documents.</p></div>
            <div><span className="text-green-600 text-3xl font-bold">3</span><h3 className="font-semibold mt-2">Start earning</h3><p>Accept trips and get paid weekly.</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 md:px-10 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">FAQ</h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          <details className="border rounded-lg p-4 bg-white"><summary>Can I use Quiqerr in my city?</summary><p className="mt-2 text-sm">We are expanding across Nigeria. Check the cities page.</p></details>
          <details className="border rounded-lg p-4 bg-white"><summary>Do I need a car?</summary><p className="mt-2 text-sm">If you don’t own one, Quiqerr can connect you with fleet partners.</p></details>
          <details className="border rounded-lg p-4 bg-white"><summary>How do I get paid?</summary><p className="mt-2 text-sm">Payments are made weekly to your bank account.</p></details>
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
}
