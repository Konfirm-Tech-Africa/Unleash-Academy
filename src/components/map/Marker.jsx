'use client';
import React, { useRef, useEffect, useState, forwardRef } from 'react';
import dynamic from 'next/dynamic';

const Marker = dynamic(
  () =>
    import('react-leaflet').then((mod) =>
      forwardRef((props, ref) => <mod.Marker ref={ref} {...props} />)
    ),
  { ssr: false }
);

const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);

// -------------------
// Bearing helpers
// -------------------
const getBearing = ([lat1, lon1], [lat2, lon2]) => {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const toDeg = (rad) => (rad * 180) / Math.PI;

  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);

  let brng = toDeg(Math.atan2(y, x));
  return (brng + 360) % 360;
};

const lerpAngle = (start, end, t) => {
  let delta = ((end - start + 540) % 360) - 180;
  return (start + delta * t + 360) % 360;
};

// -------------------
// Address shortener
// -------------------
const ABBREVIATIONS = {
  Boulevard: "Blvd",
  Avenue: "Ave",
  Street: "St",
  Road: "Rd",
  Drive: "Dr",
  Court: "Ct",
  Lane: "Ln",
  Highway: "Hwy",
  Parkway: "Pkwy",
  Place: "Pl",
  Terrace: "Ter",
  Circle: "Cir",
  Square: "Sq",
  International: "Intl",
  Business: "Biz",
};

const shortenAddress = (address, wordCount = 2, maxLen = 10) => {
  if (!address) return "";
  const words = address.split(/\s+/).slice(0, wordCount);

  return words
    .map((word) => {
      const clean = word.replace(/[,.;]/g, "");
      let replaced = ABBREVIATIONS[clean] || clean;
      if (replaced.length > maxLen) replaced = replaced.slice(0, maxLen);
      return replaced;
    })
    .join(" ");
};

// -------------------
// Custom divIcon
// -------------------
const createLabeledIcon = (
  faClass,
  label,
  address,
  color,
  pulse,
  rotation
) => {
  if (typeof window === "undefined") return null;
  const L = require("leaflet");

  const shortAddress = shortenAddress(address, 2);

  return L.divIcon({
    html: `
      <div style="position:relative; display:flex; flex-direction:column; align-items:center; text-align:center;">
        ${
          label
            ? `<div style="background:${color}; color:white; padding:4px 8px;
          border-radius:8px; font-size:12px; font-weight:500;
          box-shadow:0 2px 6px rgba(0,0,0,0.2); max-width:160px;
          white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-bottom:4px;">
          <strong>${label}</strong>
          <br/>
          ${shortAddress || ""}
        </div>`
            : ""
        }

        <div style="position:relative; display:inline-flex; align-items:center; justify-content:center;">
          ${
            pulse
              ? `<div style="
                  position:absolute; width:40px; height:40px;
                  border-radius:50%; background:${color};
                  opacity:0.4; animation:pulse 2s infinite;"></div>`
              : ""
          }
          <i class="fa-solid ${faClass}"
              style="font-size:28px; color:${color}; transform:rotate(${rotation}deg);"></i>
        </div>
      </div>
      <style>
        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 0.6; }
          50% { transform: scale(1.4); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0.6; }
        }
      </style>
    `,
    className: '',
    iconAnchor: [15, 45],
  });
};

// -------------------
// Main Markers Component
// -------------------
export function Markers({
  pickup,
  pickupAddress,
  dropoffs = [],
  dropoffAddresses = [],
  driverPos,
  vehicleType = 'car',
  directions,
  isOnline = true,
  userLocation,
}) {
  const prevDriverPos = useRef(null);
  const prevRotationRef = useRef(0);
  const driverMarkerRef = useRef(null);
  const [driverRotation, setDriverRotation] = useState(0);

  // Animate driver smoothly
  useEffect(() => {
    if (!driverPos || !driverMarkerRef.current) return;
    const marker = driverMarkerRef.current;
    const [newLat, newLng] = driverPos;

    if (prevDriverPos.current) {
      const [oldLat, oldLng] = prevDriverPos.current;
      if (oldLat !== newLat || oldLng !== newLng) {
        const targetRotation = getBearing([oldLat, oldLng], [newLat, newLng]);
        const startRotation = prevRotationRef.current;

        let start = null;
        const duration = 1000;

        const animate = (ts) => {
          if (!start) start = ts;
          const t = Math.min((ts - start) / duration, 1);

          const lat = oldLat + (newLat - oldLat) * t;
          const lng = oldLng + (newLng - oldLng) * t;
          marker.setLatLng([lat, lng]);

          const smoothRotation = lerpAngle(startRotation, targetRotation, t);
          setDriverRotation(smoothRotation);

          if (t < 1) requestAnimationFrame(animate);
          else prevRotationRef.current = targetRotation;
        };
        requestAnimationFrame(animate);
      }
    }
    prevDriverPos.current = driverPos;
  }, [driverPos]);

  // Build icons
  let pickupIcon,
    dropoffIcons = [],
    driverIcon,
    userIcon;
  if (typeof window !== 'undefined') {
    if (pickup)
      pickupIcon = createLabeledIcon(
        'fa-location-dot',
        'Pickup',
        pickupAddress || '',
        'green',
        true,
        0
      );

    dropoffIcons = dropoffs.map((_, i) =>
      createLabeledIcon(
        'fa-flag-checkered',
        'Dropoff',
        dropoffAddresses[i] || '',
        'red',
        true,
        0
      )
    );

    if (driverPos) {
      const driverColor = isOnline ? 'green' : 'gray';
      driverIcon = createLabeledIcon(
        vehicleType === 'bike' ? 'fa-motorcycle' : 'fa-car',
        vehicleType === 'bike' ? 'Rider (Bike)' : 'Driver (Car)',
        '',
        driverColor,
        false,
        driverRotation
      );
    }

    if (userLocation) {
      userIcon = createLabeledIcon(
        'fa-circle-user',
        '', // no label (just pulse icon)
        'You',
        '#2563eb',
        true, // pulsing enabled
        0
      );
    }
  }

  return (
    <>
      {pickup && pickupIcon && <Marker position={pickup} icon={pickupIcon} />}
      {dropoffs.map(
        (loc, i) =>
          dropoffIcons[i] && (
            <Marker key={`drop-${i}`} position={loc} icon={dropoffIcons[i]} />
          )
      )}
      {driverPos && driverIcon && (
        <Marker ref={driverMarkerRef} position={driverPos} icon={driverIcon} />
      )}
      {userLocation && userIcon && (
        <Marker position={userLocation} icon={userIcon} />
      )}
      {directions?.length > 0 && (
        <Polyline
          positions={directions}
          pathOptions={{ color: '#4285F4', weight: 5, opacity: 0.9 }}
        />
      )}
    </>
  );
}