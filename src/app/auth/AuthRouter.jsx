'use client';
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation'; // For Next.js App Router navigation
import { FaPhone } from 'react-icons/fa';
// Import your authentication screens
import { SplashScreen } from '../../screens/auth/SplashScreen'; // Assuming path
import { OnboardingScreen } from '../../screens/auth/OnboardingScreen';
import { SignInScreen } from '../../screens/auth/SignInScreen';
import { SignUpScreen } from '../../screens/auth/SignUpScreen';
import { PhoneVerificationScreen } from '../../screens/auth/PhoneVerificationScreen';
import  SetPasswordScreen from '../../screens/auth/SetPasswordScreen';
// You might also have a ForgotPasswordScreen
// import { ForgotPasswordScreen } from '../../screens/auth/ForgotPasswordScreen';

export default function AuthRouter({navigateTo}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRoute = searchParams.get('screen') || 'SignIn'; // Default to SignIn, or use 'screen' query param

  const [currentAuthRoute, setCurrentAuthRoute] = useState(initialRoute);
  const [routeParams, setRouteParams] = useState({});

  useEffect(() => {
    // Update URL query param when route changes
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('screen', currentAuthRoute);
    router.replace(`?${newSearchParams.toString()}`, { shallow: true }); // Use replace to avoid polluting history for each screen change
  }, [currentAuthRoute, router, searchParams]);


  const navigateToAuthScreen = (route, params = {}) => {
    setCurrentAuthRoute(route);
    setRouteParams(params);
  };

  // Define which screens belong to the authentication flow
  const authScreenComponents = {
    SignIn: SignInScreen,
    SignUp: SignUpScreen,
    PhoneVerification: PhoneVerificationScreen,
    SetPassword: SetPasswordScreen,
    SplashScreen: SplashScreen, // If you want a splash screen specifically within the auth flow
    OnboardingScreen: OnboardingScreen, // If you want onboarding specifically within the auth flow
    ForgotPassword: () => (
      <div className="flex flex-col items-center justify-center h-full min-h-screen bg-gray-100 p-4">
        <p className="text-lg text-gray-700 mb-4">Forgot Password Screen (Coming Soon!)</p>
        <button onClick={() => navigateToAuthScreen('SignIn')} className="px-4 py-2 bg-green-950 text-white rounded hover:bg-green-800 transition">Back to Sign In</button>
      </div>
    ),
  };

  const ComponentToRender = authScreenComponents[currentAuthRoute];

  if (!ComponentToRender) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-100 text-red-700">
        <p>Error: Unknown authentication route "{currentAuthRoute}".</p>
        <button onClick={() => navigateToAuthScreen('SignIn')} className="ml-4 px-4 py-2 bg-blue-500 text-white rounded">Go to Sign In</button>
      </div>
    );
  }

  // Render the current authentication screen
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50"> {/* Or a suitable background */}
      <ComponentToRender
        navigateTo={navigateToAuthScreen} // Pass the navigation function specific to auth screens
        routeParams={routeParams}
        // You might pass other props like an onAuthSuccess callback here
      />
    </div>
  );
}