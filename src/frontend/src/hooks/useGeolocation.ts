import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | undefined;
  longitude: number | undefined;
  loading: boolean;
  error: string | null;
  permissionStatus: 'granted' | 'denied' | 'prompt' | 'unknown';
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    latitude: undefined,
    longitude: undefined,
    loading: true,
    error: null,
    permissionStatus: 'unknown',
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setState({
        latitude: undefined,
        longitude: undefined,
        loading: false,
        error: 'Geolocation is not supported by your browser',
        permissionStatus: 'denied',
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          loading: false,
          error: null,
          permissionStatus: 'granted',
        });
      },
      (error) => {
        let errorMessage = 'Unable to retrieve your location';
        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = 'Location permission denied. Please enable location access to find nearby mosques.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = 'Location information is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          errorMessage = 'Location request timed out.';
        }
        
        setState({
          latitude: undefined,
          longitude: undefined,
          loading: false,
          error: errorMessage,
          permissionStatus: error.code === error.PERMISSION_DENIED ? 'denied' : 'unknown',
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  }, []);

  return state;
}
