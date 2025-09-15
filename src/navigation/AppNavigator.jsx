// src/navigation/AppNavigator.jsx
"use client"; // This component uses client-side hooks (useState, useEffect)
import React, { useState, useEffect } from 'react';
import { AuthStack } from './AuthStack'; // Assuming this is a component that renders auth screens
import { MainTabs } from './MainTabs'; // Assuming this is a component that renders main app screens

// Import all screens for the navigator to map
import { SplashScreen } from '../screens/auth/SplashScreen';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { SignInScreen } from '../screens/auth/SignInScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { PhoneVerificationScreen } from '../screens/auth/PhoneVerificationScreen';
import SetPasswordScreen from '../screens/auth/SetPasswordScreen';
import { HomeScreen } from '../screens/main/HomeScreen';
import { ChooseLocationScreen } from '../screens/main/ChooseLocationScreen';
import { FareEstimationScreen } from '../screens/main/FareEstimationScreen';
import { BookingConfirmationScreen } from '../screens/main/BookingConfirmationScreen';
import { RideDetailsScreen } from '../screens/main/RideDetailsScreen';
import { MyRidesScreen } from '../screens/main/MyRidesScreen';
import { RateDriverScreen } from '../screens/main/RateDriverScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { WalletScreen } from '../screens/main/WalletScreen';
import { SettingsScreen } from '../screens/main/SettingsScreen';
import { NotificationsScreen } from '../screens/main/NotificationsScreen';
import { PaymentMethodScreen } from '../screens/main/PaymentMethodScreen';
import { TipsScreen } from '../screens/main/TipsScreen';
import { InviteFriendsScreen } from '../screens/main/InviteFriendsScreen';
import { VerificationsScreen } from '@/screens/main/VerificationsScreen';
import {ProfileEditScreen} from "@/screens/main/ProfileEditScreen"
import { DriverHomeScreen } from '@/screens/main/Rider/DriverHomeScreen';
import AddFundsScreen from '@/screens/main/AddFundsScreen';

export default function AppNavigator({ currentRoute, navigateTo, isMapsLoaded, googleMapsApi, mapLoadError, routeParams }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      // If already authenticated and on an auth-related route, redirect to main app
      const authRoutes = ['Splash', 'Onboarding', 'SignIn', 'SignUp', 'PhoneVerification', 'SetPassword', 'ForgotPassword'];
      if (authRoutes.includes(currentRoute)) {
        console.log(`AppNavigator: Authenticated, redirecting from auth route (${currentRoute}) to MainApp.`);
        setTimeout(() => navigateTo('MainApp'), 0); // Defer navigation
      }
    } else {
      setIsAuthenticated(false);
      // If not authenticated and trying to access a main app route, redirect to sign in
      const mainAppTabbedRoutes = [
        'MainApp', 'ChooseLocation', 'FareEstimation', 'BookingConfirmation', 'RideDetails', 'MyRides',
        'RateDriver', 'Profile', 'Wallet', 'Settings', 'NotificationsScreen', 'PaymentMethodScreen',
        'TipsScreen', 'InviteFriendsScreen', "VerificationsScreen", "ProfileEditScreen", "DriverHomeScreen", "AddFundsScreen"
      ];
      if (mainAppTabbedRoutes.includes(currentRoute)) {
        console.log(`AppNavigator: Not authenticated, redirecting from app route (${currentRoute}) to SignIn.`);
        setTimeout(() => navigateTo('Auth'), 0); // Defer navigation
      }
    }
  }, [currentRoute, navigateTo]);

  // Define which routes belong to the authentication flow
  const authRoutes = [
    'Splash', 'Onboarding', 'SignIn', 'SignUp', 'PhoneVerification', 'SetPassword', 'ForgotPassword'
  ];

  const isAuthRoute = authRoutes.includes(currentRoute);

  // Prevent rendering main app content before redirect takes effect
  if (!isAuthenticated && !isAuthRoute) {
    return null;
  }

  // Map of all possible routes to their components.
  const routeComponents = {
    Splash: SplashScreen,
    Onboarding: OnboardingScreen,
    SignIn: SignInScreen,
    SignUp: SignUpScreen,
    PhoneVerification: PhoneVerificationScreen,
    SetPassword: SetPasswordScreen,
    ForgotPassword: () => (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700">Forgot Password Screen (Coming Soon!)</p>
        <button onClick={() => navigateTo('SignIn')} className="ml-4 px-4 py-2 bg-blue-500 text-white rounded">Back to Sign In</button>
      </div>
    ),
    MainApp: HomeScreen,
    ChooseLocation: ChooseLocationScreen,
    FareEstimation: FareEstimationScreen,
    BookingConfirmation: BookingConfirmationScreen,
    RideDetails: RideDetailsScreen,
    MyRides: MyRidesScreen,
    RateDriver: RateDriverScreen,
    Profile: ProfileScreen,
    Wallet: WalletScreen,
    Settings: SettingsScreen,
    NotificationsScreen: NotificationsScreen,
    PaymentMethodScreen: PaymentMethodScreen,
    TipsScreen: TipsScreen,
    InviteFriendsScreen: InviteFriendsScreen,
    VerificationsScreen: VerificationsScreen,
    ProfileEditScreen: ProfileEditScreen,
    DriverHomeScreen: DriverHomeScreen,
    AddFundsScreen: AddFundsScreen
  };

  const ComponentToRender = routeComponents[currentRoute];

  if (!ComponentToRender) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-100 text-red-700">
        <p>Error: Unknown route "{currentRoute}".</p>
      </div>
    );
  }

  // Routes that should be rendered within the MainTabs layout
  const mainAppTabbedRoutes = [
    'MainApp', 'ChooseLocation', 'FareEstimation', 'BookingConfirmation', 'RideDetails', 'MyRides',
    'RateDriver', 'Profile', 'Wallet', 'Settings', 'NotificationsScreen', 'PaymentMethodScreen',
    'TipsScreen', 'InviteFriendsScreen', 'VerificationsScreen', "ProfileEditScreen", "DriverHomeScreen", "AddFundsScreen",
  ];

  if (mainAppTabbedRoutes.includes(currentRoute)) {
    return (
      <MainTabs
        currentRoute={currentRoute}
        navigateTo={navigateTo}
        isMapsLoaded={isMapsLoaded}
        googleMapsApi={googleMapsApi}
        mapLoadError={mapLoadError}
        routeParams={routeParams}
      />
    );
  } else {
    // Auth routes or any other non-tabbed routes are rendered directly
    return (
      <ComponentToRender
        navigateTo={navigateTo}
        isMapsLoaded={isMapsLoaded}
        googleMapsApi={googleMapsApi}
        mapLoadError={mapLoadError}
        routeParams={routeParams}
      />
    );
  }
}
