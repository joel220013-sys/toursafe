import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { MapPin, Navigation, AlertCircle } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { useLocation } from "../hooks/useLocation";
import L from "leaflet";

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Location {
  lat: number;
  lng: number;
}

function LocationMarker() {
  const map = useMap();

  useEffect(() => {
    map.locate().on("locationfound", function (e) {
      map.flyTo(e.latlng, map.getZoom());
      const radius = e.accuracy;
      const circle = L.circle(e.latlng, radius);
      circle.addTo(map);
    });
  }, [map]);

  return null;
}

export function MapWidget() {
  const { location, loading, error } = useLocation();
  const [isTracking, setIsTracking] = useState(false);
  const [trackedLocation, setTrackedLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const success = (position: GeolocationPosition) => {
      if (isTracking) {
        setTrackedLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      }
    };

    const error = (err: GeolocationPositionError) => {
      console.error('Tracking error:', err);
    };

    let watchId: number | null = null;

    if (isTracking) {
      watchId = navigator.geolocation.watchPosition(success, error, {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      });
    }

    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [isTracking]);

  const currentLocation = trackedLocation || (location ? { lat: location.lat, lng: location.lng } : null);

  return (
    <GlassCard hover={false}>
      <div className="relative h-64 rounded-2xl overflow-hidden">
        {currentLocation ? (
          <MapContainer
            center={[currentLocation.lat, currentLocation.lng]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
            className="rounded-2xl"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker />
          </MapContainer>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
            <div className="text-center">
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <MapPin className="w-8 h-8 text-cyan-400 animate-pulse" />
                  <p className="text-white text-sm">Getting your location...</p>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center space-x-2">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                  <p className="text-white text-sm">{error}</p>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <MapPin className="w-8 h-8 text-cyan-400 animate-pulse" />
                  <p className="text-white text-sm">Location unavailable</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="absolute top-4 right-4 flex space-x-2">
          <button
            onClick={() => setIsTracking(!isTracking)}
            className={`p-2 rounded-lg transition-colors ${
              isTracking
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-emerald-500 hover:bg-emerald-600 text-white"
            }`}
            title={isTracking ? "Stop tracking" : "Start live tracking"}
          >
            <Navigation className={`w-4 h-4 ${isTracking ? "animate-pulse" : ""}`} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center justify-between">
            <p className="text-white text-sm">
              {isTracking ? "Live Location Tracking Active" : "Live Location Tracking"}
            </p>
            {currentLocation && (
              <p className="text-cyan-400 text-xs">
                {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
              </p>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
