// components/navigation/MainTabs.jsx
'use client';

import React from 'react';
// Import all screen components that MainTabs will render using @/ alias
import { HomeScreen } from '@/screens/main/HomeScreen';
import { MyRidesScreen } from '@/screens/main/MyRidesScreen';
import { WalletScreen } from '@/screens/main/WalletScreen';
import { ProfileScreen } from '@/screens/main/ProfileScreen';
import { SettingsScreen } from '@/screens/main/SettingsScreen';
import { NotificationsScreen } from '@/screens/main/NotificationsScreen';
import { PaymentMethodScreen } from '@/screens/main/PaymentMethodScreen';
import { TipsScreen } from '@/screens/main/TipsScreen';
import { InviteFriendsScreen } from '@/screens/main/InviteFriendsScreen';
import { ChooseLocationScreen } from '@/screens/main/ChooseLocationScreen';
import { FareEstimationScreen } from '@/screens/main/FareEstimationScreen';
import { BookingConfirmationScreen } from '@/screens/main/BookingConfirmationScreen';
import { RideDetailsScreen } from '@/screens/main/RideDetailsScreen';
import { RateDriverScreen } from '@/screens/main/RateDriverScreen';
import { VerificationsScreen } from '@/screens/main/VerificationsScreen';
import { ProfileEditScreen } from '@/screens/main/ProfileEditScreen'
import { DriverHomeScreen } from '@/screens/main/Rider/DriverHomeScreen';
import AddFundsScreen from '@/screens/main/AddFundsScreen';


export function MainTabs({
  currentRoute,
  navigateTo,
  isMapsLoaded,
  googleMapsApi,
  mapLoadError,
  routeParams,
  user, // Pass user down from DashboardPage -> AppNavigator -> MainTabs
  profile // Pass profile down
}) {
  // Define a map for components that render *within* MainTabs
  const mainTabbedRouteComponents = {
    MainApp: HomeScreen,
    HomeScreen: HomeScreen,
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

  const ComponentToRender = mainTabbedRouteComponents[currentRoute];

  if (!ComponentToRender) {
    // Fallback for unhandled routes within MainTabs context
    return (
      <div className="flex items-center justify-center h-screen bg-red-100 text-red-700">
        <p>Error: MainTabs: Unknown sub-route "{currentRoute}".</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Render the current screen component */}
      <div className="flex-1 p-4 overflow-y-auto">
        <ComponentToRender
          navigateTo={navigateTo}
          isMapsLoaded={isMapsLoaded}
          googleMapsApi={googleMapsApi}
          mapLoadError={mapLoadError}
          routeParams={routeParams}
          user={user} // Pass user down
          profile={profile} // Pass profile down
        />
      </div>
    </div>
  );
}