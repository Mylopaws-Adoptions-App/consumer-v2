import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import {
  placeAutocompleteResponseSchema,
  placeDetailsResponseSchema,
  nearbyPlacesResponseSchema,
} from './schemas';
import type {
  AutocompleteSessionToken,
  GooglePlacesQueryConfig,
  GooglePlacesDetailQueryConfig,
  NearbyPlacesQueryConfig,
  PlaceAutocompleteResult,
  PlaceDetails,
  RequestConfig,
  ReverseGeocodingQueryConfig,
  PlaceType,
} from './types';

export class GooglePlacesApiError extends Error {
  status?: string;
  constructor(message: string, status?: string) {
    super(message);
    this.name = 'GooglePlacesApiError';
    this.status = status;
  }
}

export class GooglePlacesApi {
  private api: AxiosInstance;
  private apiKey: string;

  constructor(apiKey: string, config?: RequestConfig) {
    this.apiKey = apiKey;

    const baseURL = config?.baseURL || 'https://maps.googleapis.com/maps/api';

    this.api = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...(config?.headers || {}),
      },
    });

    // Add response interceptor to validate responses
    this.api.interceptors.response.use(
      (response) => {
        if (
          response.data.status === 'OK' ||
          response.data.status === 'ZERO_RESULTS'
        ) {
          return response;
        }

        throw new GooglePlacesApiError(
          response.data.error_message ||
            `Google Places API error: ${response.data.status}`,
          response.data.status
        );
      },
      (error) => {
        throw new GooglePlacesApiError(
          error.response?.data?.error_message ||
            error.message ||
            'Google Places API request failed'
        );
      }
    );
  }

  /**
   * Create a new session token for place autocomplete and place details requests
   */
  createSessionToken(): AutocompleteSessionToken {
    return { id: uuidv4() };
  }

  /**
   * Fetch place suggestions based on input text
   */
  async getPlacePredictions(
    input: string,
    config: Omit<GooglePlacesQueryConfig, 'key'>
  ): Promise<PlaceAutocompleteResult[]> {
    try {
      const params: GooglePlacesQueryConfig = {
        key: this.apiKey,
        ...config,
      };

      const response = await this.api.get('/place/autocomplete/json', {
        params: {
          input,
          ...params,
        } as AxiosRequestConfig['params'],
      });

      // Validate the response with Zod schema
      const validatedResponse = placeAutocompleteResponseSchema.parse(
        response.data
      );

      // Process and return the validated predictions with required properties
      return validatedResponse.predictions.map((prediction) => ({
        description: prediction.description || '',
        place_id: prediction.place_id || '',
        reference: prediction.reference || '',
        structured_formatting: {
          main_text: prediction.structured_formatting?.main_text || '',
          main_text_matched_substrings:
            prediction.structured_formatting?.main_text_matched_substrings?.map(
              (substr) => ({
                length: substr.length || 0,
                offset: substr.offset || 0,
              })
            ) || [],
          secondary_text:
            prediction.structured_formatting?.secondary_text || '',
          secondary_text_matched_substrings:
            prediction.structured_formatting?.secondary_text_matched_substrings?.map(
              (substr) => ({
                length: substr.length || 0,
                offset: substr.offset || 0,
              })
            ) || [],
        },
        terms:
          prediction.terms?.map((term) => ({
            offset: term.offset || 0,
            value: term.value || '',
          })) || [],
        types: (prediction.types as PlaceType[]) || [],
        matched_substrings:
          prediction.matched_substrings?.map((substr) => ({
            length: substr.length || 0,
            offset: substr.offset || 0,
          })) || [],
      }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new GooglePlacesApiError(
          `Invalid response format: ${error.message}`
        );
      }

      if (error instanceof GooglePlacesApiError) {
        throw error;
      }

      throw new GooglePlacesApiError(
        `Failed to get place predictions: ${(error as Error).message}`
      );
    }
  }

  /**
   * Fetch details for a specific place by place_id
   */
  async getPlaceDetails(
    placeId: string,
    config: Omit<GooglePlacesDetailQueryConfig, 'key' | 'placeid'>
  ): Promise<PlaceDetails> {
    try {
      const params: GooglePlacesDetailQueryConfig = {
        key: this.apiKey,
        placeid: placeId,
        ...config,
      };

      const response = await this.api.get('/place/details/json', {
        params: params as AxiosRequestConfig['params'],
      });

      // Validate the response with Zod schema
      const validatedResponse = placeDetailsResponseSchema.parse(response.data);

      // Process and return the validated result with required properties
      const result = validatedResponse.result;
      return {
        address_components:
          result.address_components?.map((component) => ({
            long_name: component.long_name || '',
            short_name: component.short_name || '',
            types: (component.types as PlaceType[]) || [],
          })) || [],
        adr_address: result.adr_address || '',
        formatted_address: result.formatted_address || '',
        geometry: {
          location: {
            lat: result.geometry?.location?.lat || 0,
            lng: result.geometry?.location?.lng || 0,
          },
          viewport: {
            northeast: {
              lat: result.geometry?.viewport?.northeast?.lat || 0,
              lng: result.geometry?.viewport?.northeast?.lng || 0,
            },
            southwest: {
              lat: result.geometry?.viewport?.southwest?.lat || 0,
              lng: result.geometry?.viewport?.southwest?.lng || 0,
            },
          },
        },
        icon: result.icon || '',
        name: result.name || '',
        place_id: result.place_id || '',
        plus_code: {
          compound_code: result.plus_code?.compound_code || '',
          global_code: result.plus_code?.global_code || '',
        },
        reference: result.reference || '',
        types: (result.types as PlaceType[]) || [],
        url: result.url || '',
        utc_offset: result.utc_offset,
        vicinity: result.vicinity || '',
        html_attributions: result.html_attributions || [],
        website: result.website || '',
        price_level: result.price_level,
        rating: result.rating,
        reviews:
          result.reviews?.map((review) => ({
            author_name: review.author_name || '',
            rating: review.rating || 0,
            text: review.text || '',
            time: review.time || 0,
          })) || [],
        opening_hours: result.opening_hours
          ? {
              open_now: result.opening_hours.open_now || false,
              periods:
                result.opening_hours.periods?.map((period) => ({
                  close: period.close
                    ? {
                        day: period.close.day || 0,
                        time: period.close.time || '',
                      }
                    : { day: 0, time: '' },
                  open: period.open
                    ? {
                        day: period.open.day || 0,
                        time: period.open.time || '',
                      }
                    : { day: 0, time: '' },
                })) || [],
              weekday_text: result.opening_hours.weekday_text || [],
            }
          : undefined,
        photos:
          result.photos?.map((photo) => ({
            height: photo.height || 0,
            width: photo.width || 0,
            html_attributions: photo.html_attributions || [],
            photo_reference: photo.photo_reference || '',
          })) || [],
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new GooglePlacesApiError(
          `Invalid response format: ${error.message}`
        );
      }

      if (error instanceof GooglePlacesApiError) {
        throw error;
      }

      throw new GooglePlacesApiError(
        `Failed to get place details: ${(error as Error).message}`
      );
    }
  }

  /**
   * Find nearby places based on location and other parameters
   */
  async getNearbyPlaces(
    config: Omit<NearbyPlacesQueryConfig, 'key'>
  ): Promise<PlaceDetails[]> {
    try {
      const params: NearbyPlacesQueryConfig = {
        key: this.apiKey,
        ...config,
      };

      const response = await this.api.get('/place/nearbysearch/json', {
        params: params as AxiosRequestConfig['params'],
      });

      // Validate the response with Zod schema
      const validatedResponse = nearbyPlacesResponseSchema.parse(response.data);

      // Process and return the validated results with required properties
      return validatedResponse.results.map((result) => ({
        address_components:
          result.address_components?.map((component) => ({
            long_name: component.long_name || '',
            short_name: component.short_name || '',
            types: (component.types as PlaceType[]) || [],
          })) || [],
        adr_address: result.adr_address || '',
        formatted_address: result.formatted_address || '',
        geometry: {
          location: {
            lat: result.geometry?.location?.lat || 0,
            lng: result.geometry?.location?.lng || 0,
          },
          viewport: {
            northeast: {
              lat: result.geometry?.viewport?.northeast?.lat || 0,
              lng: result.geometry?.viewport?.northeast?.lng || 0,
            },
            southwest: {
              lat: result.geometry?.viewport?.southwest?.lat || 0,
              lng: result.geometry?.viewport?.southwest?.lng || 0,
            },
          },
        },
        icon: result.icon || '',
        name: result.name || '',
        place_id: result.place_id || '',
        plus_code: {
          compound_code: result.plus_code?.compound_code || '',
          global_code: result.plus_code?.global_code || '',
        },
        reference: result.reference || '',
        types: (result.types as PlaceType[]) || [],
        url: result.url || '',
        utc_offset: result.utc_offset,
        vicinity: result.vicinity || '',
        html_attributions: result.html_attributions || [],
        website: result.website || '',
        price_level: result.price_level,
        rating: result.rating,
        reviews:
          result.reviews?.map((review) => ({
            author_name: review.author_name || '',
            rating: review.rating || 0,
            text: review.text || '',
            time: review.time || 0,
          })) || [],
        opening_hours: result.opening_hours
          ? {
              open_now: result.opening_hours.open_now || false,
              periods:
                result.opening_hours.periods?.map((period) => ({
                  close: period.close
                    ? {
                        day: period.close.day || 0,
                        time: period.close.time || '',
                      }
                    : { day: 0, time: '' },
                  open: period.open
                    ? {
                        day: period.open.day || 0,
                        time: period.open.time || '',
                      }
                    : { day: 0, time: '' },
                })) || [],
              weekday_text: result.opening_hours.weekday_text || [],
            }
          : undefined,
        photos:
          result.photos?.map((photo) => ({
            height: photo.height || 0,
            width: photo.width || 0,
            html_attributions: photo.html_attributions || [],
            photo_reference: photo.photo_reference || '',
          })) || [],
      }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new GooglePlacesApiError(
          `Invalid response format: ${error.message}`
        );
      }

      if (error instanceof GooglePlacesApiError) {
        throw error;
      }

      throw new GooglePlacesApiError(
        `Failed to get nearby places: ${(error as Error).message}`
      );
    }
  }

  /**
   * Reverse geocode a location to get address details
   */
  async reverseGeocode(
    config: Omit<ReverseGeocodingQueryConfig, 'key'>
  ): Promise<PlaceDetails[]> {
    try {
      const params: ReverseGeocodingQueryConfig = {
        key: this.apiKey,
        ...config,
      };

      const response = await this.api.get('/geocode/json', {
        params: params as AxiosRequestConfig['params'],
      });

      // Since the response format is similar to nearby places, we can reuse the schema
      const validatedResponse = nearbyPlacesResponseSchema.parse(response.data);

      // Process and return the validated results with required properties
      return validatedResponse.results.map((result) => ({
        address_components:
          result.address_components?.map((component) => ({
            long_name: component.long_name || '',
            short_name: component.short_name || '',
            types: (component.types as PlaceType[]) || [],
          })) || [],
        adr_address: result.adr_address || '',
        formatted_address: result.formatted_address || '',
        geometry: {
          location: {
            lat: result.geometry?.location?.lat || 0,
            lng: result.geometry?.location?.lng || 0,
          },
          viewport: {
            northeast: {
              lat: result.geometry?.viewport?.northeast?.lat || 0,
              lng: result.geometry?.viewport?.northeast?.lng || 0,
            },
            southwest: {
              lat: result.geometry?.viewport?.southwest?.lat || 0,
              lng: result.geometry?.viewport?.southwest?.lng || 0,
            },
          },
        },
        icon: result.icon || '',
        name: result.name || '',
        place_id: result.place_id || '',
        plus_code: {
          compound_code: result.plus_code?.compound_code || '',
          global_code: result.plus_code?.global_code || '',
        },
        reference: result.reference || '',
        types: (result.types as PlaceType[]) || [],
        url: result.url || '',
        utc_offset: result.utc_offset,
        vicinity: result.vicinity || '',
        html_attributions: result.html_attributions || [],
        website: result.website || '',
        price_level: result.price_level,
        rating: result.rating,
        reviews:
          result.reviews?.map((review) => ({
            author_name: review.author_name || '',
            rating: review.rating || 0,
            text: review.text || '',
            time: review.time || 0,
          })) || [],
        opening_hours: result.opening_hours
          ? {
              open_now: result.opening_hours.open_now || false,
              periods:
                result.opening_hours.periods?.map((period) => ({
                  close: period.close
                    ? {
                        day: period.close.day || 0,
                        time: period.close.time || '',
                      }
                    : { day: 0, time: '' },
                  open: period.open
                    ? {
                        day: period.open.day || 0,
                        time: period.open.time || '',
                      }
                    : { day: 0, time: '' },
                })) || [],
              weekday_text: result.opening_hours.weekday_text || [],
            }
          : undefined,
        photos:
          result.photos?.map((photo) => ({
            height: photo.height || 0,
            width: photo.width || 0,
            html_attributions: photo.html_attributions || [],
            photo_reference: photo.photo_reference || '',
          })) || [],
      }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new GooglePlacesApiError(
          `Invalid response format: ${error.message}`
        );
      }

      if (error instanceof GooglePlacesApiError) {
        throw error;
      }

      throw new GooglePlacesApiError(
        `Failed to reverse geocode: ${(error as Error).message}`
      );
    }
  }
}

/**
 * Creates and returns a new GooglePlacesApi instance
 */
export const createGooglePlacesApi = (
  apiKey: string,
  config?: RequestConfig
): GooglePlacesApi => {
  return new GooglePlacesApi(apiKey, config);
};
