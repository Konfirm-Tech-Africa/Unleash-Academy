'use client';
import React, { useState } from 'react';
import AppNavigator from '@/navigation/AppNavigator';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState('Splash');
  const [routeParams, setRouteParams] = useState({});

  const navigateTo = (route, params = {}) => {
    setCurrentRoute(route);
    setRouteParams(params);
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <Toaster position="top-center" reverseOrder={false} />

      <AppNavigator
        currentRoute={currentRoute}
        navigateTo={navigateTo}
        routeParams={routeParams}
      />
    </div>
  );
}


















// 'use client';
// import React, { useState } from 'react';
// import { GoogleMapsProvider } from '@/components/GoogleMapsProvider';
// import AppNavigator from '@/navigation/AppNavigator';
// import { Toaster } from 'react-hot-toast';

// export default function App() {
//   const [currentRoute, setCurrentRoute] = useState('Splash');
//   const [routeParams, setRouteParams] = useState({});

//   const navigateTo = (route, params = {}) => {
//     setCurrentRoute(route);
//     setRouteParams(params);
//   };

//   return (
//     <>
//       <div className="w-full h-screen flex flex-col">
//         <Toaster position="top-center" reverseOrder={false} />

        
//           {({ isLoaded, googleMapsApi, loadError }) => (
//             <AppNavigator
//               currentRoute={currentRoute}
//               navigateTo={navigateTo}
//               isMapsLoaded={isLoaded}
//               googleMapsApi={googleMapsApi}
//               mapLoadError={loadError}
//               routeParams={routeParams}
//             />
//           )}
        
//       </div>
//     </>
//   );
// }