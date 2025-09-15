'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Import your authentication screens
import SplashScreen from './screens/auth/SplashScreen';
import OnboardingScreen from './screens/auth/OnboardingScreen';
import SignInScreen from './screens/auth/SignInScreen';
import SignUpScreen from './screens/auth/SignUpScreen';
import PhoneVerificationScreen from './screens/auth/PhoneVerificationScreen';
import SetPasswordScreen from './screens/auth/SetPasswordScreen';

export default function AuthRouter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize the route from the URL search params.
  // Use a default value if the 'screen' param is not present.
  const initialRoute = searchParams.get('screen') || 'SignIn';

  const [currentAuthRoute, setCurrentAuthRoute] = useState(initialRoute);
  const [routeParams, setRouteParams] = useState({});

  useEffect(() => {
    // This effect synchronizes our internal component state with the URL.
    // It's a great pattern for keeping state and URL in sync.
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('screen', currentAuthRoute);

    // Use router.replace() to change the URL without adding a new entry to the browser's history.
    // This prevents the user from having to press "back" multiple times to get out of the auth flow.
    router.replace(`?${newSearchParams.toString()}`, { shallow: true });
  }, [currentAuthRoute, router, searchParams]);


  const navigateToAuthScreen = (route, params = {}) => {
    setCurrentAuthRoute(route);
    setRouteParams(params);
  };

  // Define which screens belong to the authentication flow.
  // This object-based approach is clean, readable, and easily extensible.
  const authScreenComponents = {
    SignIn: SignInScreen,
    SignUp: SignUpScreen,
    PhoneVerification: PhoneVerificationScreen,
    SetPassword: SetPasswordScreen,
    SplashScreen: SplashScreen,
    OnboardingScreen: OnboardingScreen,
    ForgotPassword: () => (
      <div className="flex flex-col items-center justify-center h-full min-h-screen bg-gray-100 p-4">
        <p className="text-lg text-gray-700 mb-4">Forgot Password Screen (Coming Soon!)</p>
        <button onClick={() => navigateToAuthScreen('SignIn')} className="px-4 py-2 bg-green-950 text-white rounded hover:bg-green-800 transition">Back to Sign In</button>
      </div>
    ),
  };

  const ComponentToRender = authScreenComponents[currentAuthRoute];

  // A graceful way to handle unknown or invalid routes.
  if (!ComponentToRender) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-100 text-red-700">
        <p>Error: Unknown authentication route "{currentAuthRoute}".</p>
        <button onClick={() => navigateToAuthScreen('SignIn')} className="ml-4 px-4 py-2 bg-blue-500 text-white rounded">Go to Sign In</button>
      </div>
    );
  }

  // Render the current authentication screen, passing the navigation function as a prop.
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <ComponentToRender
        navigateTo={navigateToAuthScreen}
        routeParams={routeParams}
        // You can add other global props here, like an onAuthSuccess callback
      />
    </div>
  );
}
