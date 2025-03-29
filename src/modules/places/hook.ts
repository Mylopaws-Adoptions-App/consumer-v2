import { useState, useEffect, useRef, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createGooglePlacesApi } from './api-service';
import type {
  UseGooglePlacesAutocompleteProps,
  UseGooglePlacesAutocompleteReturn,
  PlaceAutocompleteResult,
  PlaceDetails,
  AutocompleteSessionToken,
  NearbyPlacesQueryConfig,
} from './types';

/**
 * A headless hook that provides Google Places Autocomplete functionality
 * without any UI components, supporting both React and React Native.
 */
export function useGooglePlacesAutocomplete({
  apiKey,
  debounce: debounceMs = 300,
  minLength = 2,
  language = 'en',
  region,
  requestConfig,
  defaultValue = '',
}: UseGooglePlacesAutocompleteProps): UseGooglePlacesAutocompleteReturn {
  const [value, setValue] = useState<string>(defaultValue);
  const [debouncedValue, setDebouncedValue] = useState<string>(defaultValue);
  const [sessionToken, setSessionToken] = useState<AutocompleteSessionToken>({
    id: '',
  });
  const queryClient = useQueryClient();

  // Create API instance
  const googlePlacesApi = useRef(createGooglePlacesApi(apiKey, requestConfig));

  // Reset the session token
  const resetSessionToken = useCallback(() => {
    setSessionToken(googlePlacesApi.current.createSessionToken());
  }, []);

  // Initialize session token on mount
  useEffect(() => {
    resetSessionToken();
  }, [resetSessionToken]);

  // Handle debounced input value
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, debounceMs);

    return () => {
      clearTimeout(handler);
    };
  }, [value, debounceMs]);

  // Query for place predictions
  const {
    data: suggestions = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: [
      'googlePlacesPredictions',
      debouncedValue,
      language,
      region,
      sessionToken.id,
    ],
    queryFn: async () => {
      if (!debouncedValue || debouncedValue.length < minLength) {
        return [] as PlaceAutocompleteResult[];
      }

      return await googlePlacesApi.current.getPlacePredictions(
        `${debouncedValue} in Bangalore`,
        {
          sessiontoken: sessionToken.id,
          language,
          region,
        }
      );
    },
    enabled: debouncedValue.length >= minLength,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Function to get place details
  const getPlaceDetails = useCallback(
    async (placeId: string): Promise<PlaceDetails | null> => {
      try {
        const details = await googlePlacesApi.current.getPlaceDetails(placeId, {
          sessiontoken: sessionToken.id,
          language,
          fields:
            'address_component,adr_address,formatted_address,geometry,icon,name,place_id,plus_code,reference,type,url,utc_offset,vicinity,website,price_level,rating,review,opening_hours,photo',
        });

        // After getting place details, reset the session token as per Google's guidelines
        resetSessionToken();

        return details;
      } catch (error) {
        console.error('Error fetching place details:', error);
        return null;
      }
    },
    [language, resetSessionToken, sessionToken.id]
  );

  // Function to get nearby places
  const getNearbyPlaces = useCallback(
    async (
      params: Omit<NearbyPlacesQueryConfig, 'key'>
    ): Promise<PlaceDetails[]> => {
      try {
        return await googlePlacesApi.current.getNearbyPlaces(params);
      } catch (error) {
        console.error('Error fetching nearby places:', error);
        return [];
      }
    },
    []
  );

  // Function to get current location using navigator.geolocation
  const getCurrentLocation =
    useCallback(async (): Promise<GeolocationPosition | null> => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        console.warn('Geolocation is not supported by this environment');
        return null;
      }

      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve(position);
          },
          (error) => {
            console.error('Error getting current location:', error);
            resolve(null);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      });
    }, []);

  // Function to clear suggestions
  const clearSuggestions = useCallback(() => {
    queryClient.setQueryData(
      [
        'googlePlacesPredictions',
        debouncedValue,
        language,
        region,
        sessionToken.id,
      ],
      []
    );
  }, [debouncedValue, language, queryClient, region, sessionToken.id]);

  return {
    value,
    setValue,
    suggestions,
    isLoading,
    error: error as Error | null,
    getPlaceDetails,
    getNearbyPlaces,
    getCurrentLocation,
    clearSuggestions,
    sessionToken,
    resetSessionToken,
  };
}
