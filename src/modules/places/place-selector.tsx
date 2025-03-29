import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { useGooglePlacesAutocomplete } from './hook';
import type { PlaceDetails, PlaceAutocompleteResult } from './types';
import { XIcon } from 'lucide-react-native';
const apiKey = process.env.EXPO_PUBLIC_PLACES_API_KEY;
if (!apiKey) {
  throw new Error('No EXPO_PUBLIC_PLACES_API_KEY provided');
}
export type PlacesSelectorProps = {
  placeholder?: string;
  inputClasses?: string;
  inputStyles?: TextInputProps['style'];
  placeholderTextColor?: string;
} & (
  | {
      selectedPlace: PlaceDetails | null;
      setSelectedPlace: (place: PlaceDetails | null) => void;
    }
  | {
      selectedPlace?: never;
      setSelectedPlace?: never;
    }
);

const styles = StyleSheet.create({
  container: {},
  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    flex: 1,
    height: 50,
    paddingLeft: 12,
    paddingRight: 30,
    fontSize: 16,
    position: 'relative',
  },
  loader: {
    position: 'absolute',
    right: 15,
  },
  suggestionsList: {
    width: '100%',
    position: 'absolute',
    top: 50,
    zIndex: 200,
    maxHeight: 200,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: 'white',
  },
  suggestionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  mainText: {
    fontSize: 16,
    fontWeight: '500',
  },
  secondaryText: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  selectedPlaceContainer: {
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    marginTop: 20,
  },
  selectedPlaceName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  selectedPlaceAddress: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
});

export const PlacesSelector = ({
  placeholder = 'Search for a location',
  selectedPlace,
  setSelectedPlace,
  inputStyles,
  inputClasses,
}: PlacesSelectorProps) => {
  const [isSearching, setIsSearching] = useState(false);
  const [localSelectedPlace, setLocalSelectedPlace] =
    useState<PlaceDetails | null>(null);

  const [selected, setSelected] = (() => {
    if (selectedPlace !== undefined && setSelectedPlace !== undefined) {
      return [selectedPlace, setSelectedPlace];
    }
    return [localSelectedPlace, setLocalSelectedPlace];
  })();

  const { value, setValue, suggestions, isLoading, error, getPlaceDetails } =
    useGooglePlacesAutocomplete({
      apiKey,
      debounce: 300,
      minLength: 2,
    });

  const handleSelectPlace = async (suggestion: PlaceAutocompleteResult) => {
    const details = await getPlaceDetails(suggestion.place_id);
    if (details) {
      setSelected(details);
      setValue(details.formatted_address);
      setIsSearching(false);
    }
  };

  const handleSearch = async (text: string) => {
    setIsSearching(true);
    setValue(text);
  };
  const handleClearSearch = () => {
    setIsSearching(false);
    setValue('');
    setSelected(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          className={inputClasses}
          onChangeText={handleSearch}
          placeholder={placeholder}
          autoCorrect={false}
          style={[styles.input, inputStyles]}
          placeholderTextColor="#999"
        />

        {isLoading && (
          <ActivityIndicator
            style={styles.loader}
            color="#0000ff"
            size="small"
          />
        )}
        {selected && (
          <TouchableOpacity
            style={[styles.loader, { marginRight: 5 }]}
            onPress={handleClearSearch}
          >
            <Text>
              <XIcon size={16} />
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {isSearching && suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item) => item.place_id}
          style={styles.suggestionsList}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => handleSelectPlace(item)}
              style={styles.suggestionItem}
            >
              <Text style={styles.mainText}>
                {item.structured_formatting.main_text}
              </Text>
              {item.structured_formatting.secondary_text && (
                <Text style={styles.secondaryText}>
                  {item.structured_formatting.secondary_text}
                </Text>
              )}
            </TouchableOpacity>
          )}
        />
      )}

      {error && <Text style={styles.errorText}>Error: {error.message}</Text>}
    </View>
  );
};
