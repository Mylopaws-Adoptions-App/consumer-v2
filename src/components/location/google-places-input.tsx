import { GoogleLocationResult } from '@/data/places.service';
import { useGoogleAutocomplete } from '@/hooks/use-google-autocomplete.hook';
import { PlaceDetails } from '@/types';
import { XIcon } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

interface GooglePlacesInputProps {
  placeholder?: string;
  onLocationSelect?: (location: PlaceDetails) => void;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
}

export function GooglePlacesInput({
  placeholder,
  onLocationSelect,
  className = '',
  inputClassName = '',
  dropdownClassName = '',
}: GooglePlacesInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const {
    searchTerm,
    setSearchTerm,
    locationResults,
    isSearching,
    handleSelectPlace,
    clearSearch,
    searchError,
    selectedPlaceDetails,
  } = useGoogleAutocomplete({
    language: 'en',
    minLength: 3,
  });

  const handleSelectLocation = async (location: GoogleLocationResult) => {
    handleSelectPlace(location);
    setIsFocused(false);
    Keyboard.dismiss();
  };

  const handleClear = () => {
    clearSearch();
    setIsFocused(false);
  };

  useEffect(() => {
    if (onLocationSelect && selectedPlaceDetails) {
      onLocationSelect(selectedPlaceDetails);
    }
  }, [selectedPlaceDetails]);

  return (
    <View className={`relative flex justify-start items-start ${className}`}>
      <KeyboardAvoidingView
        className="w-full"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback className="w-full" onPress={Keyboard.dismiss}>
          <View className="w-full relative">
            <TextInput
              placeholder={placeholder ?? 'Search for a location'}
              onChangeText={setSearchTerm}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setTimeout(() => {
                  setIsFocused(false);
                }, 300);
              }}
              className={`max-h-[50px] w-full px-4 z-0 text-lg ${inputClassName}`}
              value={searchTerm}
            />
            {searchTerm.length > 0 && (
              <TouchableOpacity
                className="absolute right-2 h-full flex justify-center items-center"
                onPress={handleClear}
              >
                <Text className="text-gray-500 text-lg">
                  <XIcon color="gray" height={20} />
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </TouchableWithoutFeedback>
        {isFocused &&
          (searchTerm.length > 0 ||
            (locationResults && locationResults.length > 0)) && (
            <View
              className={`max-h-[250px] absolute top-[45px] w-full bg-white z-[5000] 
            border rounded-lg shadow-lg ${dropdownClassName}`}
            >
              <ScrollView
                className="p-2"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
              >
                {isSearching && (
                  <View className="py-4 flex items-center justify-center">
                    <ActivityIndicator size="small" color="#0000ff" />
                  </View>
                )}

                {searchError && (
                  <View className="py-2 px-4">
                    <Text className="text-red-500">
                      Error searching locations. Please try again.
                    </Text>
                  </View>
                )}

                {!isSearching &&
                  (!locationResults || locationResults.length === 0) &&
                  searchTerm.length > 2 && (
                    <View className="py-2 px-4">
                      <Text className="text-gray-500">No results found</Text>
                    </View>
                  )}

                {locationResults?.map((location) => (
                  <TouchableOpacity
                    key={location.place_id}
                    onPress={() => handleSelectLocation(location)}
                    style={{
                      width: '100%', // Ensure full width
                      paddingVertical: 8,
                      paddingHorizontal: 8,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'column',
                        width: '100%', // Ensure full width of the inner view
                      }}
                    >
                      <Text className="font-medium">
                        {location.structured_formatting.main_text}
                      </Text>
                      <Text className="text-sm text-gray-500">
                        {location.structured_formatting.secondary_text}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
      </KeyboardAvoidingView>
    </View>
  );
}
