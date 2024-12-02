/**
 * @file src/api/types/places.ts
 * @description Type definitions for Google Places API responses and requests
 */

/** Represents geographical coordinates */
export interface LatLng {
  lat: number;
  lng: number;
}

/** Location boundaries for restricting search */
export interface LocationBounds {
  northeast: LatLng;
  southwest: LatLng;
}

/** Place prediction from autocomplete */
export interface PlacePrediction {
  description: string;
  place_id: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
  reference: string;
}

/** Parameters for place autocomplete request */
export interface AutocompleteParams {
  input: string;
  location?: LatLng;
  radius?: number;
  strictbounds?: boolean;
  components?: string;
  sessiontoken?: string;
}

/** Place details response */
export interface PlaceDetails {
  place_id: string;
  formatted_address: string;
  geometry: {
    location: LatLng;
    viewport?: LocationBounds;
  };
  name: string;
}

/** API response structure */
export interface ApiResponse<T> {
  data: T;
  status: string;
}

/**
 * @file src/components/PlacesAutocomplete/types.ts
 */

import type { ViewStyle } from 'react-native';

export interface PlacesAutocompleteProps {
  defaultPlace?: PlaceDetails;
  onPlaceSelect?: (place: PlaceDetails) => void;
  placeholder?: string;
  style?: ViewStyle;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
}
