'use client';

import React, { useRef, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

let L;
if (typeof window !== "undefined") {
  L = require("leaflet");
}

// Dynamically import React-Leaflet components (client only)
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then(mod => mod.Polyline),
  { ssr: false }
);

export function OSMProvider({ children }) {
  const mapKey = useRef(Date.now());
  const [error, setError] = useState(null);

  // ✅ Create icons only once when window is available
  const icons = useMemo(() => {
    if (!L) return {};

    return {
      pickupIcon: new L.Icon({
        iconUrl: '/icons/pickup.png',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      }),
      dropoffIcon: new L.Icon({
        iconUrl: '/icons/dropoff.png',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      }),
      driverIcon: new L.Icon({
        iconUrl: '/icons/driver.png',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      }),
    };
  }, []);

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-100 text-red-700">
        Error loading maps: {error.message}
      </div>
    );
  }

  return (
    <MapContainer
      key={mapKey.current}
      center={[7.3775, 3.947]}
      zoom={13}
      style={{ height: '100vh', width: '100%' }}
      whenReady={() => console.log('✅ Map is ready')}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
      />
      
      {/* Children now get dynamic Marker/Polyline + icons */}
      {children({
        Marker,
        Polyline,
        ...icons
      })}
    </MapContainer>
  );
}
