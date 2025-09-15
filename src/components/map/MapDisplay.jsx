'use client';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Markers } from '../map/Marker';
import { OSMProvider } from '../OSMProvider';
import { useMapEvents } from 'react-leaflet';
import { toast } from 'react-hot-toast';

// ✅ Validate [lat, lng]
function isValidLatLng(coord) {
  return (
    Array.isArray(coord) &&
    coord.length === 2 &&
    Number.isFinite(coord[0]) &&
    Number.isFinite(coord[1])
  );
}

// ✅ Auto-fit bounds safely
function FitBounds({ pickup, dropoffs, driver, userLocation }) {
  const map = useMapEvents({
    moveend: () => {
      // This is a placeholder; the POI fetching logic is in MapControlWrapper
    },
  });
  const prevBoundsRef = useRef(null);

  const bounds = useMemo(() => {
    let arr = [];
    if (isValidLatLng(pickup)) arr.push(pickup);
    dropoffs.forEach((d) => isValidLatLng(d) && arr.push(d));
    if (isValidLatLng(driver)) arr.push(driver);
    if (isValidLatLng(userLocation)) arr.push(userLocation);
    return arr;
  }, [pickup, driver, userLocation, JSON.stringify(dropoffs)]);

  useEffect(() => {
    if (bounds.length === 0) return;

    const boundsKey = JSON.stringify(bounds);
    if (prevBoundsRef.current === boundsKey) return;
    prevBoundsRef.current = boundsKey;

    try {
      if (bounds.length === 1) {
        map.flyTo(bounds[0], 15, { animate: true, duration: 1.5 });
      } else {
        map.flyToBounds(bounds, {
          padding: [50, 50],
          animate: true,
          duration: 1.5,
        });
      }
    } catch (err) {
      console.error('Leaflet fitBounds error:', err);
    }
  }, [bounds, map]);

  return null;
}

function POIFetcher({ map, showPOIs, setPoiData }) {
  const prevCenter = useRef(null);

  useEffect(() => {
    if (!map || !showPOIs) return;

    const fetchPOIs = async () => {
      const center = map.getCenter();
      const currentCenterKey = `${center.lat.toFixed(4)},${center.lng.toFixed(4)}`;
      if (prevCenter.current === currentCenterKey) return;
      prevCenter.current = currentCenterKey;

      try {
        // ✅ Backend handles radius fallback internally
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/geo?lat=${center.lat}&lon=${center.lng}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!res.ok) throw new Error(`Failed to fetch POIs: ${res.statusText}`);
        const data = await res.json();

        if (data.length === 0) {
          console.warn("⚠️ No POIs found even after fallback.");
        }

        setPoiData(data);
      } catch (err) {
        console.error("Error fetching POIs:", err);
      }
    };

    const handler = () => {
      const timeout = setTimeout(fetchPOIs, 500);
      return () => clearTimeout(timeout);
    };

    map.on("moveend", handler);
    fetchPOIs();

    return () => {
      map.off("moveend", handler);
    };
  }, [map, showPOIs, setPoiData]);

  return null;
}


// ✅ Corrected: Moved MapControlWrapper outside MapDisplay
function MapControlWrapper({ children, showPOIs, setPoiData }) {
  const map = useMapEvents({});
  return (
    <>
      <POIFetcher map={map} showPOIs={showPOIs} setPoiData={setPoiData} />
      {children}
    </>
  );
}

// ----------------------------------------------------

export function MapDisplay({
  pickup = null,
  dropoffs = [],
  driver = null,
  vehicleType = 'car',
  showRoute = false,
  userLocation = null,
  showPOIs = true,
}) {
  const [routeCoords, setRouteCoords] = useState([]);
  const [poiData, setPoiData] = useState([]);
  const prevCoordsRef = useRef(null);

  // Stable coordinate arrays
  const pickupCoord = useMemo(
    () => (pickup?.lat && pickup?.lng ? [pickup.lat, pickup.lng] : null),
    [pickup]
  );
  const dropoffCoords = useMemo(
    () =>
      dropoffs
        .map((d) => (d?.lat && d?.lng ? [d.lat, d.lng] : null))
        .filter(Boolean),
    [JSON.stringify(dropoffs)]
  );
  const driverCoord = useMemo(
    () => (driver?.lat && driver?.lng ? [driver.lat, driver.lng] : null),
    [driver]
  );
  const userCoord = useMemo(
    () => (userLocation?.lat && userLocation?.lng ? [userLocation.lat, userLocation.lng] : null),
    [userLocation]
  );

  // Fetch route (supports multiple dropoffs)
  useEffect(() => {
    async function fetchRoute() {
      if (!showRoute || !pickupCoord || dropoffCoords.length === 0) {
        setRouteCoords([]);
        return;
      }
      const waypoints = [pickupCoord, ...dropoffCoords]
        .map(([lat, lng]) => `${lng},${lat}`)
        .join(';');
      const coordsKey = waypoints;
      if (prevCoordsRef.current === coordsKey) return;
      prevCoordsRef.current = coordsKey;

      try {
        const res = await fetch(
          `https://us1.locationiq.com/v1/directions/driving/${waypoints}?key=${process.env.NEXT_PUBLIC_LOCATIONIQ_KEY}&overview=full&geometries=geojson`
        );
        if (res.status === 429) {
          toast.error('🚦 Too many map requests. Please try again later.');
          return;
        }
        if (!res.ok) {
          toast.error('❌ Failed to fetch route');
          return;
        }
        const data = await res.json();
        if (data.routes?.length > 0) {
          const coords = data.routes[0].geometry.coordinates.map(
            ([lng, lat]) => [lat, lng]
          );
          setRouteCoords(coords);
        } else {
          setRouteCoords([]);
        }
      } catch (err) {
        console.error('Error fetching route:', err);
        toast.error('⚠️ Route fetch failed.');
      }
    }
    fetchRoute();
  }, [pickupCoord, dropoffCoords, showRoute]);

  return (
    <div className="relative h-screen w-full">
      <OSMProvider>
        {() => (
          <MapControlWrapper showPOIs={showPOIs} setPoiData={setPoiData}>
            <Markers
              pickup={pickupCoord}
              pickupAddress={pickup?.address || ''}
              dropoffs={dropoffCoords}
              dropoffAddresses={dropoffs.map((d) => d?.address || '')}
              driverPos={driverCoord}
              userLocation={userCoord}
              vehicleType={vehicleType}
              directions={showRoute ? routeCoords : []}
              isOnline={!!driverCoord}
              poiData={showPOIs ? poiData : []}
            />
            <FitBounds
              pickup={pickupCoord}
              dropoffs={dropoffCoords}
              driver={driverCoord}
              userLocation={userCoord}
            />
          </MapControlWrapper>
        )}
      </OSMProvider>
    </div>
  );
}