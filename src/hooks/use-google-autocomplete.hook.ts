import {
  GoogleService,
  type GoogleLocationResult,
} from '@/data/places.service';
import { useDebounce } from 'use-debounce';
import { Platform } from 'react-native';

import { useEffect, useState } from 'react';
import { useIsMounted } from './use-mounted.hook';
import { PlaceDetails } from '@/types';

const googlePlacesApiKey = process.env.EXPO_PUBLIC_PLACES_API_KEY;

const isWeb = Platform.OS === 'web';

interface Options {
  /**
   * Minimun length of the input before start fetching - default: 2
   */
  minLength?: number;

  /**
   * Debounce request time in ms - default: 300
   */
  debounce?: number;

  /**
   * Language for Google query - default: en
   */
  language?: string;

  /**
   * A grouping of places to which you would like to restrict your results
   */
  components?: string;

  /**
   * See https://developers.google.com/places/web-service/autocomplete#place_types = default: address
   */
  queryTypes?:
    | 'address'
    | 'geocode'
    | '(cities)'
    | 'establishment'
    | 'geocode|establishment';

  /**
   * The distance (in meters) within which to return place results.
   * Note that setting a radius biases results to the indicated area,
   * but may not fully restrict results to the specified area.
   */
  radius?: string;

  /**
   * The latitude to retrieve place information
   */
  lat?: number;

  /**
   * The longitude to retrieve place information
   */
  lng?: number;

  /**
   * Enable strict mode to return search result only in the area defined by radius, lat and lng
   */
  strictBounds?: boolean;

  /**
   * Proxy url if you want to use the web, this is needed cause of CORS issue
   */
  proxyUrl?: string;

  /**
   * Callback when a place is selected
   */
  onPlaceSelect?: (place: GoogleLocationResult) => void;
}

export const useGoogleAutocomplete = (opts: Options = {}) => {
  if (!googlePlacesApiKey) throw Error('Invalid EXPO_PUBLIC_PLACES_API_KEY');
  const {
    minLength = 2,
    debounce = 300,
    language = 'en',
    queryTypes = 'geocode|establishment',
    onPlaceSelect,
  } = opts;

  const isMounted = useIsMounted();
  const [isSearching, setIsSearching] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm] = useDebounce(searchTerm, debounce);
  const [locationResults, setLocationResults] =
    useState<GoogleLocationResult[]>();
  const [selectedPlace, setSelectedPlace] = useState<GoogleLocationResult>();
  const [selectedPlaceDetails, setSelectedPlaceDetails] =
    useState<PlaceDetails>();
  const [searchError, setSearchError] = useState<Error>();

  const search = async (value: string) => {
    if (isWeb && !opts.proxyUrl) {
      throw new Error('A proxy url is needed for web');
    }

    setIsSearching(true);
    setSearchError(undefined);

    try {
      const results = await GoogleService.search(
        value,
        {
          key: googlePlacesApiKey,
          language,
          types: queryTypes,
          strictBounds: opts.strictBounds,
          lat: opts.lat,
          lng: opts.lng,
          radius: opts.radius,
          components: opts.components,
        },
        opts.proxyUrl
      );

      if (isMounted()) {
        setLocationResults(results.predictions);
      }
    } catch (error) {
      if (error instanceof Error) {
        setSearchError(error);
      }
    } finally {
      if (isMounted()) {
        setIsSearching(false);
      }
    }
  };

  const handleSearchDetails = async (placeId: string) => {
    setIsSearching(true);
    setSearchError(undefined);

    try {
      const details = await GoogleService.searchDetails(placeId, {
        key: googlePlacesApiKey,
        language,
        types: queryTypes,
        components: opts.components,
      });

      if (isMounted()) {
        setSelectedPlaceDetails(details);
        return details;
      }
    } catch (error) {
      if (error instanceof Error) {
        setTimeout(() => {
          setSearchError(error);
        }, 2000);
      }
    } finally {
      if (isMounted()) {
        setIsSearching(false);
      }
    }
  };

  const handleSelectPlace = (place: GoogleLocationResult) => {
    setSelectedPlace(place);
    setSearchTerm(place.description);
    setLocationResults([]); // Ensure dropdown closes
    handleSearchDetails(place.place_id); // Trigger details fetch
  };

  const clearSearch = () => {
    if (isMounted()) {
      setLocationResults([]); // Ensure this is an empty array
      setIsSearching(false);
      setSearchError(undefined);
      setSelectedPlace(undefined);
      setSelectedPlaceDetails(undefined);
      setSearchTerm('');
    }
  };

  const searchDetailsAndSetValue = async () => {
    if (selectedPlace) {
      const placeDetails = await handleSearchDetails(selectedPlace?.id);
      if (!placeDetails) {
        setSearchError({
          name: 'Place Details not found error',
          message: 'Place Details not found error',
        });
      }
      setSelectedPlaceDetails(placeDetails);
    } else {
      setSelectedPlaceDetails(undefined);
    }
  };

  useEffect(() => {
    if (debouncedTerm.length >= minLength) {
      console.log(debouncedTerm);
      search(debouncedTerm);
    }

    if (debouncedTerm.length < minLength) {
      setLocationResults([]);
    }
  }, [debouncedTerm]);

  useEffect(() => {
    if (searchTerm !== debouncedTerm && selectedPlaceDetails) {
      setSelectedPlaceDetails(undefined);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (selectedPlace) {
      searchDetailsAndSetValue();
    }
  }, [selectedPlace]);

  return {
    searchTerm,
    isSearching,
    searchError,
    locationResults,
    selectedPlace,
    selectedPlaceDetails,
    clearSearch,
    setSearchTerm,
    handleSearchDetails,
    handleSelectPlace,
  };
};
