import { useState, useEffect } from 'react';

export interface Location {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
}

export function useLocation() {
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setLoading(false);
      return;
    }

    const success = async (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;

      try {
        // Try to get city/country from reverse geocoding
        const response = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
        );
        const data = await response.json();

        setLocation({
          lat: latitude,
          lng: longitude,
          city: data.city || data.locality,
          country: data.countryName,
        });
      } catch (err) {
        // Fallback to just coordinates if geocoding fails
        setLocation({
          lat: latitude,
          lng: longitude,
        });
      }
      setLoading(false);
    };

    const error = (err: GeolocationPositionError) => {
      setError(`Unable to retrieve location: ${err.message}`);
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(success, error, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000, // 5 minutes
    });
  }, []);

  return { location, loading, error };
}