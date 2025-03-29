import { z } from 'zod';
import type {
  Language,
  AutocompleteRequestType,
  SearchType,
  PlaceType,
} from './types';

// Zod schema for the language parameter
export const languageSchema = z.enum([
  'af',
  'am',
  'ar',
  'az',
  'be',
  'bg',
  'bn',
  'bs',
  'ca',
  'cs',
  'da',
  'de',
  'el',
  'en-AU',
  'en-GB',
  'en',
  'es-419',
  'es',
  'et',
  'eu',
  'fa',
  'fi',
  'fil',
  'fr-CA',
  'fr',
  'gl',
  'gu',
  'hi',
  'hr',
  'hu',
  'hy',
  'id',
  'is',
  'it',
  'iw',
  'ja',
  'ka',
  'kk',
  'km',
  'kn',
  'ko',
  'ky',
  'lo',
  'lt',
  'lv',
  'mk',
  'ml',
  'mn',
  'mr',
  'ms',
  'my',
  'ne',
  'nl',
  'no',
  'pa',
  'pl',
  'pt-BR',
  'pt-PT',
  'pt',
  'ro',
  'ru',
  'si',
  'sk',
  'sl',
  'sq',
  'sr',
  'sv',
  'sw',
  'ta',
  'te',
  'th',
  'tr',
  'uk',
  'ur',
  'uz',
  'vi',
  'zh-CN',
  'zh-HK',
  'zh-TW',
  'zh',
  'zu',
] as [Language, ...Language[]]);

// Zod schema for autocomplete request type
export const autocompleteRequestTypeSchema = z.enum([
  '(regions)',
  '(cities)',
  'geocode',
  'address',
  'establishment',
] as [AutocompleteRequestType, ...AutocompleteRequestType[]]);

// Zod schema for search type
export const searchTypeSchema = z.union([
  z.enum([
    'accounting',
    'airport',
    'amusement_park',
    'aquarium',
    'art_gallery',
    'atm',
    'bakery',
    'bank',
    'bar',
    'beauty_salon',
    'bicycle_store',
    'book_store',
    'bowling_alley',
    'bus_station',
    'campground',
    'car_dealer',
    'car_rental',
    'car_repair',
    'car_wash',
    'casino',
    'cemetery',
    'church',
    'city_hall',
    'clothing_store',
    'convenience_store',
    'courthouse',
    'dentist',
    'department_store',
    'doctor',
    'drugstore',
    'electrician',
    'electronics_store',
    'embassy',
    'fire_station',
    'florist',
    'funeral_home',
    'furniture_store',
    'gas_station',
    'gym',
    'hair_care',
    'hardware_store',
    'hindu_temple',
    'home_goods_store',
    'hospital',
    'insurance_agency',
    'jewelry_store',
    'laundry',
    'lawyer',
    'library',
    'light_rail_station',
    'liquor_store',
    'local_government_office',
    'locksmith',
    'lodging',
    'meal_delivery',
    'meal_takeaway',
    'mosque',
    'movie_rental',
    'movie_theater',
    'moving_company',
    'museum',
    'night_club',
    'painter',
    'park',
    'parking',
    'pet_store',
    'pharmacy',
    'physiotherapist',
    'plumber',
    'police',
    'post_office',
    'primary_school',
    'real_estate_agency',
    'restaurant',
    'roofing_contractor',
    'rv_park',
    'school',
    'secondary_school',
    'shoe_store',
    'shopping_mall',
    'spa',
    'stadium',
    'storage',
    'store',
    'subway_station',
    'supermarket',
    'synagogue',
    'taxi_stand',
    'tourist_attraction',
    'train_station',
    'transit_station',
    'travel_agency',
    'university',
    'veterinary_care',
    'zoo',
  ] as [SearchType, ...SearchType[]]),
  z.string(),
]);

// Zod schema for the Place Type
export const placeTypeSchema = z.union([
  z.enum([
    'administrative_area_level_1',
    'administrative_area_level_2',
    'administrative_area_level_3',
    'administrative_area_level_4',
    'administrative_area_level_5',
    'archipelago',
    'colloquial_area',
    'continent',
    'country',
    'establishment',
    'finance',
    'floor',
    'food',
    'general_contractor',
    'geocode',
    'health',
    'intersection',
    'locality',
    'natural_feature',
    'neighborhood',
    'place_of_worship',
    'plus_code',
    'point_of_interest',
    'political',
    'post_box',
    'postal_code',
    'postal_code_prefix',
    'postal_code_suffix',
    'postal_town',
    'premise',
    'room',
    'route',
    'street_address',
    'street_number',
    'sublocality',
    'sublocality_level_1',
    'sublocality_level_2',
    'sublocality_level_3',
    'sublocality_level_4',
    'sublocality_level_5',
    'subpremise',
    'town_square',
  ] as [PlaceType, ...PlaceType[]]),
  z.string(),
]);
// Schema for Point (location)
export const pointSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

// Schema for MatchedSubString
export const matchedSubStringSchema = z.object({
  length: z.number(),
  offset: z.number(),
});

// Schema for Term
export const termSchema = z.object({
  offset: z.number(),
  value: z.string(),
});

// Schema for StructuredFormatting
export const structuredFormattingSchema = z.object({
  main_text: z.string().optional(),
  main_text_matched_substrings: z.array(matchedSubStringSchema).optional(),
  secondary_text: z.string().optional(),
  secondary_text_matched_substrings: z.array(matchedSubStringSchema).optional(),
});

// Schema for PlaceAutocompleteResult
export const placeAutocompleteResultSchema = z.object({
  description: z.string().optional(),
  place_id: z.string().optional(),
  reference: z.string().optional(),
  structured_formatting: structuredFormattingSchema.optional(),
  terms: z.array(termSchema).optional(),
  types: z.array(placeTypeSchema).optional(),
  matched_substrings: z.array(matchedSubStringSchema).optional(),
});

// Schema for AddressComponent
export const addressComponentSchema = z.object({
  long_name: z.string().optional(),
  short_name: z.string().optional(),
  types: z.array(placeTypeSchema).optional(),
});

// Schema for Geometry
export const geometrySchema = z.object({
  location: pointSchema,
  viewport: z.object({
    northeast: pointSchema,
    southwest: pointSchema,
  }),
});

// Schema for PlaceDetails
export const placeDetailsSchema = z.object({
  address_components: z.array(addressComponentSchema).optional(),
  adr_address: z.string().optional(),
  formatted_address: z.string().optional(),
  geometry: geometrySchema.optional(),
  icon: z.string().optional(),
  name: z.string().optional(),
  place_id: z.string().optional(),
  reference: z.string().optional(),
  types: z.array(placeTypeSchema).optional(),
  url: z.string().optional(),
  utc_offset: z.number().optional(),
  vicinity: z.string().optional(),
  html_attributions: z.array(z.string()).optional(),
  website: z.string().optional(),
  price_level: z.number().optional(),
  rating: z.number().optional(),
  reviews: z
    .array(
      z.object({
        author_name: z.string(),
        rating: z.number(),
        text: z.string(),
        time: z.number(),
      })
    )
    .optional(),
  opening_hours: z
    .object({
      open_now: z.boolean(),
      periods: z.array(
        z.object({
          close: z.object({ day: z.number(), time: z.string() }),
          open: z.object({ day: z.number(), time: z.string() }),
        })
      ),
      weekday_text: z.array(z.string()),
    })
    .optional(),
  photos: z
    .array(
      z.object({
        height: z.number(),
        width: z.number(),
        html_attributions: z.array(z.string()),
        photo_reference: z.string(),
      })
    )
    .optional(),
  plus_code: z
    .object({
      compound_code: z.string(),
      global_code: z.string(),
    })
    .optional(),
});

// Schema for PlaceAutocompleteResponse
export const placeAutocompleteResponseSchema = z.object({
  predictions: z.array(placeAutocompleteResultSchema),
  status: z.string(),
  error_message: z.string().optional(),
});

// Schema for PlaceDetailsResponse
export const placeDetailsResponseSchema = z.object({
  result: placeDetailsSchema,
  status: z.string(),
  error_message: z.string().optional(),
  html_attributions: z.array(z.string()).optional(),
});

// Schema for NearbyPlacesResponse
export const nearbyPlacesResponseSchema = z.object({
  results: z.array(placeDetailsSchema),
  status: z.string(),
  error_message: z.string().optional(),
  html_attributions: z.array(z.string()).optional(),
  next_page_token: z.string().optional(),
});

// Schema for the autocomplete query configuration
export const googlePlacesQueryConfigSchema = z.object({
  key: z.string(),
  sessiontoken: z.string().optional(),
  language: languageSchema.optional(),
  region: z.string().optional(),
  location: z.string().optional(),
  radius: z.number().optional(),
  offset: z.number().optional(),
  components: z.string().optional(),
  strictbounds: z.boolean().optional(),
  type: autocompleteRequestTypeSchema.optional(),
});

// Schema for the place details query configuration
export const googlePlacesDetailQueryConfigSchema = z.object({
  key: z.string(),
  placeid: z.string(),
  sessiontoken: z.string().optional(),
  language: languageSchema.optional(),
  region: z.string().optional(),
  fields: z.string().optional(),
});

// Schema for nearby places query configuration
export const nearbyPlacesQueryConfigSchema = z.object({
  key: z.string(),
  location: z.string(),
  radius: z.number().optional(),
  rankby: z.enum(['prominence', 'distance']).optional(),
  type: z.string().optional(),
  keyword: z.string().optional(),
  language: languageSchema.optional(),
  maxprice: z.number().optional(),
  minprice: z.number().optional(),
  opennow: z.boolean().optional(),
  pagetoken: z.string().optional(),
});

// Schema for reverse geocoding query configuration
export const reverseGeocodingQueryConfigSchema = z.object({
  key: z.string(),
  latlng: z.string(),
  language: languageSchema.optional(),
  result_type: z.string().optional(),
  location_type: z.string().optional(),
});

// Schema for request configuration
export const requestConfigSchema = z.object({
  baseURL: z.string().optional(),
  headers: z.record(z.string()).optional(),
});

// Schema for useGooglePlacesAutocomplete props
export const useGooglePlacesAutocompletePropsSchema = z.object({
  apiKey: z.string(),
  debounce: z.number().optional(),
  minLength: z.number().optional(),
  language: languageSchema.optional(),
  region: z.string().optional(),
  requestConfig: requestConfigSchema.optional(),
  defaultValue: z.string().optional(),
});
