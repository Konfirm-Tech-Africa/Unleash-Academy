"use client";
import React from 'react';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { SignInScreen } from '../screens/auth/SignInScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { PhoneVerificationScreen } from '../screens/auth/PhoneVerificationScreen';
import SetPasswordScreen from '../screens/auth/SetPasswordScreen';

/**
 * AuthStack handles navigation for authentication-related screens.
 * @param {object} props - Component props.
 * @param {string} props.currentRoute - The current route name.
 * @param {function} props.navigateTo - Function to navigate to a new route.
 * @param {object} props.routeParams - Parameters for the current route.
 */
export function AuthStack({ currentRoute, navigateTo, routeParams }) {
  // Map of route names to components for cleaner logic
  const routeComponents = {
    Splash: <SplashScreen navigateTo={navigateTo} />,
    Onboarding: <OnboardingScreen navigateTo={navigateTo} />,
    SignIn: <SignInScreen navigateTo={navigateTo} />,
    SignUp: <SignUpScreen navigateTo={navigateTo} />,
    PhoneVerification: <PhoneVerificationScreen navigateTo={navigateTo} routeParams={routeParams} />,
    SetPassword: <SetPasswordScreen navigateTo={navigateTo} routeParams={routeParams} />,
    ForgotPassword: (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700">Forgot Password Screen (Coming Soon!)</p>
        <button onClick={() => navigateTo('SignIn')} className="ml-4 px-4 py-2 bg-blue-500 text-white rounded">Back to Sign In</button>
      </div>
    ),
  };

  // Render the component for the current route, or fallback to SignInScreen
  return routeComponents[currentRoute] || <SignInScreen navigateTo={navigateTo} />;
}