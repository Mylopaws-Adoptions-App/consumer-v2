/**
 * TypeScript interfaces and types for the headless Google Places implementation
 */

/** @see https://developers.google.com/maps/faq#languagesupport */
export type Language =
  | 'af'
  | 'am'
  | 'ar'
  | 'az'
  | 'be'
  | 'bg'
  | 'bn'
  | 'bs'
  | 'ca'
  | 'cs'
  | 'da'
  | 'de'
  | 'el'
  | 'en-AU'
  | 'en-GB'
  | 'en'
  | 'es-419'
  | 'es'
  | 'et'
  | 'eu'
  | 'fa'
  | 'fi'
  | 'fil'
  | 'fr-CA'
  | 'fr'
  | 'gl'
  | 'gu'
  | 'hi'
  | 'hr'
  | 'hu'
  | 'hy'
  | 'id'
  | 'is'
  | 'it'
  | 'iw'
  | 'ja'
  | 'ka'
  | 'kk'
  | 'km'
  | 'kn'
  | 'ko'
  | 'ky'
  | 'lo'
  | 'lt'
  | 'lv'
  | 'mk'
  | 'ml'
  | 'mn'
  | 'mr'
  | 'ms'
  | 'my'
  | 'ne'
  | 'nl'
  | 'no'
  | 'pa'
  | 'pl'
  | 'pt-BR'
  | 'pt-PT'
  | 'pt'
  | 'ro'
  | 'ru'
  | 'si'
  | 'sk'
  | 'sl'
  | 'sq'
  | 'sr'
  | 'sv'
  | 'sw'
  | 'ta'
  | 'te'
  | 'th'
  | 'tr'
  | 'uk'
  | 'ur'
  | 'uz'
  | 'vi'
  | 'zh-CN'
  | 'zh-HK'
  | 'zh-TW'
  | 'zh'
  | 'zu';

/** @see https://developers.google.com/places/web-service/supported_types#table1 */
export type SearchType =
  | 'accounting'
  | 'airport'
  | 'amusement_park'
  | 'aquarium'
  | 'art_gallery'
  | 'atm'
  | 'bakery'
  | 'bank'
  | 'bar'
  | 'beauty_salon'
  | 'bicycle_store'
  | 'book_store'
  | 'bowling_alley'
  | 'bus_station'
  | 'cafe'
  | 'campground'
  | 'car_dealer'
  | 'car_rental'
  | 'car_repair'
  | 'car_wash'
  | 'casino'
  | 'cemetery'
  | 'church'
  | 'city_hall'
  | 'clothing_store'
  | 'convenience_store'
  | 'courthouse'
  | 'dentist'
  | 'department_store'
  | 'doctor'
  | 'drugstore'
  | 'electrician'
  | 'electronics_store'
  | 'embassy'
  | 'fire_station'
  | 'florist'
  | 'funeral_home'
  | 'furniture_store'
  | 'gas_station'
  | 'gym'
  | 'hair_care'
  | 'hardware_store'
  | 'hindu_temple'
  | 'home_goods_store'
  | 'hospital'
  | 'insurance_agency'
  | 'jewelry_store'
  | 'laundry'
  | 'lawyer'
  | 'library'
  | 'light_rail_station'
  | 'liquor_store'
  | 'local_government_office'
  | 'locksmith'
  | 'lodging'
  | 'meal_delivery'
  | 'meal_takeaway'
  | 'mosque'
  | 'movie_rental'
  | 'movie_theater'
  | 'moving_company'
  | 'museum'
  | 'night_club'
  | 'painter'
  | 'park'
  | 'parking'
  | 'pet_store'
  | 'pharmacy'
  | 'physiotherapist'
  | 'plumber'
  | 'police'
  | 'post_office'
  | 'primary_school'
  | 'real_estate_agency'
  | 'restaurant'
  | 'roofing_contractor'
  | 'rv_park'
  | 'school'
  | 'secondary_school'
  | 'shoe_store'
  | 'shopping_mall'
  | 'spa'
  | 'stadium'
  | 'storage'
  | 'store'
  | 'subway_station'
  | 'supermarket'
  | 'synagogue'
  | 'taxi_stand'
  | 'tourist_attraction'
  | 'train_station'
  | 'transit_station'
  | 'travel_agency'
  | 'university'
  | 'veterinary_care'
  | 'zoo';

/** @see https://developers.google.com/places/web-service/supported_types#table2 */
export type PlaceType =
  | 'administrative_area_level_1'
  | 'administrative_area_level_2'
  | 'administrative_area_level_3'
  | 'administrative_area_level_4'
  | 'administrative_area_level_5'
  | 'archipelago'
  | 'colloquial_area'
  | 'continent'
  | 'country'
  | 'establishment'
  | 'finance'
  | 'floor'
  | 'food'
  | 'general_contractor'
  | 'geocode'
  | 'health'
  | 'intersection'
  | 'locality'
  | 'natural_feature'
  | 'neighborhood'
  | 'place_of_worship'
  | 'plus_code'
  | 'point_of_interest'
  | 'political'
  | 'post_box'
  | 'postal_code'
  | 'postal_code_prefix'
  | 'postal_code_suffix'
  | 'postal_town'
  | 'premise'
  | 'room'
  | 'route'
  | 'street_address'
  | 'street_number'
  | 'sublocality'
  | 'sublocality_level_1'
  | 'sublocality_level_2'
  | 'sublocality_level_3'
  | 'sublocality_level_4'
  | 'sublocality_level_5'
  | 'subpremise'
  | 'town_square';

/** @see https://developers.google.com/places/web-service/supported_types#table3 */
export type AutocompleteRequestType =
  | '(regions)'
  | '(cities)'
  | 'geocode'
  | 'address'
  | 'establishment';

export interface MatchedSubString {
  length: number;
  offset: number;
}

export interface Term {
  offset: number;
  value: string;
}

export interface StructuredFormatting {
  main_text: string;
  main_text_matched_substrings?: Array<{ length: number; offset: number }>;
  secondary_text?: string;
  secondary_text_matched_substrings?: Array<{ length: number; offset: number }>;
}

export interface PlaceAutocompleteResult {
  description: string;
  place_id: string;
  reference: string;
  structured_formatting: StructuredFormatting;
  terms: Term[];
  types: PlaceType[];
  matched_substrings?: MatchedSubString[];
}

export interface Point {
  lat: number;
  lng: number;
}

export interface Geometry {
  location: Point;
  viewport: {
    northeast: Point;
    southwest: Point;
  };
}

export interface AddressComponent {
  long_name: string;
  short_name: string;
  types: PlaceType[];
}

export interface PlusCode {
  compound_code: string;
  global_code: string;
}

export interface PlaceDetails {
  address_components: AddressComponent[];
  adr_address: string;
  formatted_address: string;
  geometry: Geometry;
  icon: string;
  name: string;
  place_id: string;
  plus_code?: PlusCode;
  reference: string;
  types: PlaceType[];
  url: string;
  utc_offset?: number;
  vicinity: string;
  html_attributions?: string[];
  website?: string;
  price_level?: number;
  rating?: number;
  reviews?: Array<{
    author_name: string;
    rating: number;
    text: string;
    time: number;
  }>;
  opening_hours?: {
    open_now: boolean;
    periods: Array<{
      close: { day: number; time: string };
      open: { day: number; time: string };
    }>;
    weekday_text: string[];
  };
  photos?: Array<{
    height: number;
    width: number;
    html_attributions: string[];
    photo_reference: string;
  }>;
}

export interface PlaceAutocompleteResponse {
  predictions: PlaceAutocompleteResult[];
  status: string;
  error_message?: string;
}

export interface PlaceDetailsResponse {
  result: PlaceDetails;
  status: string;
  error_message?: string;
  html_attributions: string[];
}

export interface AutocompleteSessionToken {
  id: string;
}

export interface GooglePlacesQueryConfig {
  key: string;
  sessiontoken?: string;
  language?: Language;
  region?: string;
  location?: string;
  radius?: number;
  offset?: number;
  components?: string;
  strictbounds?: boolean;
  type?: AutocompleteRequestType;
}

export interface GooglePlacesDetailQueryConfig {
  key: string;
  placeid: string;
  sessiontoken?: string;
  language?: Language;
  region?: string;
  fields?: string;
}

export interface NearbyPlacesQueryConfig {
  key: string;
  location: string;
  radius?: number;
  rankby?: 'prominence' | 'distance';
  type?: SearchType;
  keyword?: string;
  language?: Language;
  maxprice?: number;
  minprice?: number;
  opennow?: boolean;
  pagetoken?: string;
}

export interface NearbyPlacesResponse {
  results: PlaceDetails[];
  status: string;
  error_message?: string;
  html_attributions: string[];
  next_page_token?: string;
}

export interface ReverseGeocodingQueryConfig {
  key: string;
  latlng: string;
  language?: Language;
  result_type?: string;
  location_type?: string;
}

export interface ReverseGeocodingResponse {
  results: PlaceDetails[];
  status: string;
  error_message?: string;
}

export interface RequestConfig {
  baseURL?: string;
  headers?: Record<string, string>;
}

export interface UseGooglePlacesAutocompleteProps {
  apiKey: string;
  debounce?: number;
  minLength?: number;
  language?: Language;
  region?: string;
  requestConfig?: RequestConfig;
  defaultValue?: string;
}

export interface UseGooglePlacesAutocompleteReturn {
  value: string;
  setValue: (value: string) => void;
  suggestions: PlaceAutocompleteResult[];
  isLoading: boolean;
  error: Error | null;
  getPlaceDetails: (placeId: string) => Promise<PlaceDetails | null>;
  getNearbyPlaces: (
    params: Omit<NearbyPlacesQueryConfig, 'key'>
  ) => Promise<PlaceDetails[]>;
  getCurrentLocation: () => Promise<GeolocationPosition | null>;
  clearSuggestions: () => void;
  sessionToken: AutocompleteSessionToken;
  resetSessionToken: () => void;
}
