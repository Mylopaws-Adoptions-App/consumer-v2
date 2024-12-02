/**
 * @file src/store/placesStore.ts
 * @description Zustand store for managing places state
 */

import { create } from 'zustand';
import { GoogleMapsPlacesService } from '../data/places.service';
import type {
  PlacePrediction,
  PlaceDetails,
  LatLng,
} from '../types/places.types';

interface PlacesState {
  searchTerm: string;
  predictions: PlacePrediction[];
  selectedPlace: PlaceDetails | null;
  isLoading: boolean;
  currentLocation?: LatLng;
  error: string | null;
  setSearchTerm: (value: string) => void;
  searchPlaces: (query: string, location?: LatLng) => Promise<void>;
  selectPlace: (placeId: string) => Promise<PlaceDetails | undefined>;
  setCurrentLocation: (location: LatLng) => void;
  selectCurrentLocation: () => Promise<void>;
  clearPredictions: () => void;
  reset: () => void;
}

export const usePlacesStore = create<PlacesState>((set, get) => ({
  searchTerm: '',
  predictions: [],
  selectedPlace: null,
  isLoading: false,
  currentLocation: undefined,
  error: null,
  setSearchTerm: (value: string) => {
    set({ searchTerm: value });
    if (value.length >= 2) {
      get().searchPlaces(value);
    } else {
      set({ predictions: [] });
    }
  },

  searchPlaces: async (query: string, location?: LatLng) => {
    if (query.length < 2) {
      set({ predictions: [], error: null });
      return;
    }

    try {
      set({ isLoading: true, error: null });
      const predictions = await GoogleMapsPlacesService.getPlacePredictions({
        input: query,
        location,
      });
      set({ predictions, isLoading: false });
    } catch (error) {
      console.error('Failed to fetch predictions', error);
      set({
        error: 'Failed to fetch predictions',
        isLoading: false,
        predictions: [],
      });
    }
  },

  selectPlace: async (placeId: string) => {
    try {
      set({ isLoading: true, error: null });
      const details = await GoogleMapsPlacesService.getPlaceDetails(placeId);
      if (!details) {
        set({
          isLoading: false,
          error: 'Place not found',
        });
        return;
      }
      set({
        selectedPlace: details,
        isLoading: false,
        searchTerm: details.name,
      });
      return details;
    } catch (error) {
      console.log('Failed to fetch place details', error);
      set({
        error: 'Failed to fetch place details',
        isLoading: false,
      });
    }
  },

  setCurrentLocation: (location: LatLng) => {
    set({ currentLocation: location });
  },

  selectCurrentLocation: async () => {
    const { currentLocation } = get();
    if (!currentLocation) return;

    try {
      const details =
        await GoogleMapsPlacesService.getPlaceDetailsByLatLng(currentLocation);
      if (!details) return;

      set({
        selectedPlace: details,
        searchTerm: details.name,
        predictions: [],
      });
    } catch (error) {
      console.error('Error selecting current location:', error);
      set({
        error: error instanceof Error ? error?.message : 'Unknown',
      });
    }
  },

  clearPredictions: () => {
    set({ predictions: [] });
  },

  reset: () => {
    set({
      predictions: [],
      searchTerm: '',
      selectedPlace: null,
      isLoading: false,
      error: null,
    });
  },
}));
