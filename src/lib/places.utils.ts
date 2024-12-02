/**
 * @file src/utils/location.ts
 * @description Location helper functions
 */

import * as Location from 'expo-location';
import type { LatLng } from '../types/places.types';

/**
 * Checks if coordinates are within Bangalore or Mysore bounds
 */
export const isWithinAllowedCities = (coords: LatLng): boolean => {
  const BANGALORE_BOUNDS = {
    north: 13.0234,
    south: 12.8651,
    east: 77.7274,
    west: 77.4601,
  };

  const MYSORE_BOUNDS = {
    north: 12.3374,
    south: 12.0827,
    east: 76.7089,
    west: 76.6297,
  };

  return (
    (coords.lat >= BANGALORE_BOUNDS.south &&
      coords.lat <= BANGALORE_BOUNDS.north &&
      coords.lng >= BANGALORE_BOUNDS.west &&
      coords.lng <= BANGALORE_BOUNDS.east) ||
    (coords.lat >= MYSORE_BOUNDS.south &&
      coords.lat <= MYSORE_BOUNDS.north &&
      coords.lng >= MYSORE_BOUNDS.west &&
      coords.lng <= MYSORE_BOUNDS.east)
  );
};

/**
 * Gets current device location if permissions are granted
 */
export const getCurrentLocation = async (): Promise<LatLng | null> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    const coords = {
      lat: location.coords.latitude,
      lng: location.coords.longitude,
    };

    return isWithinAllowedCities(coords) ? coords : null;
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
};
