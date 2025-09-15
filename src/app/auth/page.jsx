"use client";
import AuthRouter from '../../app/auth/AuthRouter';

export default function AuthApp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Wrap the AuthRouter component in a Suspense boundary */}
      <Suspense fallback={<div>Loading authentication...</div>}>
        <AuthRouter />
      </Suspense>
    </div>
  );
}