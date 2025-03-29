declare namespace google.maps {
  namespace places {
    class Autocomplete {
      constructor(inputField: HTMLInputElement, options?: AutocompleteOptions);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
      addListener(eventName: string, handler: Function): void;
      getPlace(): PlaceResult;
    }

    interface AutocompleteOptions {
      bounds?: LatLngBounds | null;
      componentRestrictions?: { country: string | string[] };
      fields?: string[];
      types?: string[];
    }

    interface PlaceResult {
      address_components?: AddressComponent[];
      adr_address?: string;
      aspects?: PlaceAspectRating[];
      business_status?: string;
      formatted_address?: string;
      formatted_phone_number?: string;
      geometry?: {
        location?: LatLng;
        viewport?: LatLngBounds;
      };
      html_attributions?: string[];
      icon?: string;
      international_phone_number?: string;
      name?: string;
      opening_hours?: {
        open_now?: boolean;
        periods?: Array<{
          open?: {
            day?: number;
            time?: string;
            hours?: number;
            minutes?: number;
          };
          close?: {
            day?: number;
            time?: string;
            hours?: number;
            minutes?: number;
          };
        }>;
        weekday_text?: string[];
      };
      permanently_closed?: boolean;
      photos?: Array<{
        height?: number;
        html_attributions?: string[];
        width?: number;
        getUrl(photoOptions: PhotoOptions): string;
      }>;
      place_id?: string;
      plus_code?: {
        compound_code?: string;
        global_code?: string;
      };
      price_level?: number;
      rating?: number;
      reviews?: Array<{
        author_name?: string;
        author_url?: string;
        language?: string;
        profile_photo_url?: string;
        rating?: number;
        relative_time_description?: string;
        text?: string;
        time?: number;
      }>;
      types?: string[];
      url?: string;
      user_ratings_total?: number;
      utc_offset?: number;
      vicinity?: string;
      website?: string;
    }

    interface PhotoOptions {
      maxWidth?: number;
      maxHeight?: number;
    }

    interface AddressComponent {
      long_name?: string;
      short_name?: string;
      types?: string[];
    }

    interface PlaceAspectRating {
      rating?: number;
      type?: string;
    }
  }

  class LatLng {
    constructor(lat: number, lng: number, noWrap?: boolean);
    lat(): number;
    lng(): number;
  }

  class LatLngBounds {
    constructor(sw?: LatLng, ne?: LatLng);
    getNorthEast(): LatLng;
    getSouthWest(): LatLng;
  }

  namespace event {
    function clearInstanceListeners(instance: object): void;
  }
}
