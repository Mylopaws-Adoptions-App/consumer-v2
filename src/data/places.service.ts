/**
 * @file src/api/googlePlaces.ts
 * @description Google Places API service layer using axios
 */

import axios, { AxiosError } from 'axios';
import { v4 as uuidv4 } from 'uuid';
import type {
  AutocompleteParams,
  PlacePrediction,
  PlaceDetails,
  LatLng,
} from '../types/places.types';
import 'react-native-get-random-values';

const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_PLACES_API_KEY;
if (!GOOGLE_MAPS_API_KEY) {
  throw new Error('Missing API KEY for Google Places');
}

/** Bangalore and Mysore boundaries */
const BANGALORE = {
  lat: 12.967929384545318,
  lng: 77.59182943285902,
  radius: 40000, // 40km
};

const googleMapsPlacesApi = axios.create({
  baseURL: 'https://maps.googleapis.com/maps/api',
  params: {
    key: GOOGLE_MAPS_API_KEY,
  },
  timeout: 1000,
  timeoutErrorMessage: 'Someting WOng',
  validateStatus: (status) => status >= 200 && status < 300,
});

/**
 * Fetches place predictions for autocomplete
 * @param params - Autocomplete request parameters
 * @returns Promise with place predictions
 */
const getPlacePredictions = async (
  params: AutocompleteParams
): Promise<PlacePrediction[]> => {
  try {
    const sessionToken = uuidv4();

    // Log full URL and params
    const fullParams = {
      input: params.input,
      key: GOOGLE_MAPS_API_KEY,
      sessiontoken: sessionToken,
      components: 'country:in',
      location: `${BANGALORE.lat},${BANGALORE.lng}`,
      radius: BANGALORE.radius,
      strictbounds: true,
    };

    const response = await googleMapsPlacesApi.get<{
      predictions: PlacePrediction[];
      status: string;
    }>('/place/autocomplete/json', {
      params: fullParams,
    });

    return response.data.predictions;
  } catch (error) {
    if (error instanceof AxiosError)
      console.error('API Error:', error.response?.data || error.message);
    else console.error('UNKNOWN TYPE', error);
    throw error;
  }
};

/**
 * Fetches detailed information about a place ny place Id
 * @param placeId - Google Place ID
 * @returns Promise with place details
 */
const getPlaceDetails = async (
  placeId: string
): Promise<PlaceDetails | undefined> => {
  try {
    const response = await googleMapsPlacesApi.get('/place/details/json', {
      params: {
        place_id: placeId,
        fields: 'formatted_address,name,geometry,place_id',
      },
    });
    return response.data?.result as PlaceDetails;
  } catch (error) {
    console.error('Error fetching place details by place_id:', error);
    return undefined;
  }
};

/**
 * Fetches detailed information about a place by LatLng
 * @param location - LatLng
 * @returns Promise with place details
 */
const getPlaceDetailsByLatLng = async (
  location: LatLng
): Promise<PlaceDetails | undefined> => {
  try {
    // First get place_id via reverse geocoding
    const geocodeResponse = await googleMapsPlacesApi('/geocode/json', {
      params: {
        latlng: `${location.lat},${location.lng}`,
        fields: 'formatted_address,geometry,place_id,name',
      },
    });
    if (!geocodeResponse.data) return;

    const { place_id, formatted_address, geometry, name } =
      geocodeResponse.data.results[0];
    return {
      place_id,
      formatted_address,
      geometry,
      name: name ?? geocodeResponse.data?.plus_code?.compound_code,
    };
  } catch (error) {
    console.error('Error fetching place details by coordinates:', error);
    return undefined;
  }
};

export const GoogleMapsPlacesService = {
  getPlaceDetails,
  getPlacePredictions,
  getPlaceDetailsByLatLng,
};
