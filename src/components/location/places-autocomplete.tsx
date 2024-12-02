/**
 * @file src/components/PlacesAutocomplete/index.tsx
 * @description Autocomplete component for Google Places with location restrictions
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { usePlacesStore } from '../../store/places.store';
import { getCurrentLocation } from '../../lib/places.utils';
import type {
  PlacePrediction,
  PlacesAutocompleteProps,
} from '../../types/places.types';
import { XIcon } from 'lucide-react-native';

export const PlacesAutocomplete: React.FC<PlacesAutocompleteProps> = ({
  onPlaceSelect,
  placeholder = 'Search places...',
  className,
  dropdownClassName,
  inputClassName,
  // defaultPlace,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const {
    predictions,
    isLoading,
    currentLocation,
    searchTerm,
    error,
    reset,
    setSearchTerm,
    selectPlace,
    setCurrentLocation,
    selectCurrentLocation,
    clearPredictions,
  } = usePlacesStore();

  useEffect(() => {
    const initLocation = async () => {
      const location = await getCurrentLocation();
      if (location) {
        setCurrentLocation(location);
      }
    };
    initLocation();
  }, []);

  useEffect(() => {
    const keyboardDidHide = Keyboard.addListener('keyboardDidHide', () => {
      setIsFocused(false);
      inputRef.current?.blur();
    });

    return () => {
      keyboardDidHide.remove();
    };
  }, []);

  const handlePlaceSelect = async ({
    placeId,
    currentLocation,
  }:
    | { placeId: string; currentLocation?: boolean }
    | { currentLocation: true; placeId?: never }) => {
    try {
      console.log('Hello');
      if (currentLocation === true) {
        await selectCurrentLocation();
      } else if (placeId) {
        await selectPlace(placeId);
      } else {
        return;
      }
      const place = usePlacesStore.getState().selectedPlace;
      if (place && onPlaceSelect) {
        onPlaceSelect(place);
      }
      clearPredictions();
      setIsFocused(false);
    } catch (error) {
      console.log(error);
    }
  };

  const renderPrediction = ({ item }: { item: PlacePrediction }) => (
    <TouchableOpacity
      key={item.place_id}
      onPress={() => handlePlaceSelect({ placeId: item.place_id })}
      className="w-full p-2"
    >
      <View className="flex flex-col w-full">
        <Text className="font-medium">
          {item.structured_formatting.main_text}
          {', '}
        </Text>
        <Text className="text-sm text-gray-500">
          {item.structured_formatting.secondary_text}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderCurrentLocation = () => {
    if (!currentLocation) return null;
    return (
      <TouchableOpacity
        onPress={() => handlePlaceSelect({ currentLocation: true })}
        className="w-full p-2 py-4"
      >
        <View className="flex flex-col w-full">
          <Text className="font-medium">📍 Use Current Location</Text>
        </View>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    setIsFocused(true);
  }, [searchTerm]);

  return (
    <View className={`relative flex justify-start items-start ${className}`}>
      <KeyboardAvoidingView
        className="w-full"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback className="w-full" onPress={Keyboard.dismiss}>
          <View className="w-full relative">
            <TextInput
              ref={inputRef}
              placeholder={placeholder}
              value={searchTerm}
              onChangeText={setSearchTerm}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={`max-h-[50px] w-full px-4 z-0 text-lg ${inputClassName}`}
            />
            {searchTerm.length > 0 && (
              <TouchableOpacity
                className="absolute right-2 h-full flex justify-center items-center"
                onPress={() => {
                  reset();
                  setIsFocused(false);
                }}
              >
                <Text className="text-gray-500 text-lg">
                  <XIcon color="gray" height={20} />
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </TouchableWithoutFeedback>

        {isLoading && (
          <View className="py-4 flex items-center justify-center">
            <ActivityIndicator size="small" color="#0000ff" />
          </View>
        )}
        {isFocused && (
          <View
            className={`max-h-[250px] absolute top-[45px] w-full bg-white z-[5000] 
            border border-primary rounded-lg shadow-lg ${dropdownClassName}`}
          >
            <FlatList
              data={predictions}
              renderItem={renderPrediction}
              keyExtractor={(item) => item.place_id}
              scrollEnabled={true}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              ListHeaderComponent={renderCurrentLocation}
              ListEmptyComponent={
                <>
                  {isLoading && (
                    <View className="py-4 flex items-center justify-center">
                      <ActivityIndicator size="small" color="#0000ff" />
                    </View>
                  )}

                  {error && (
                    <View className="py-2 px-4">
                      <Text className="text-red-500">
                        Error searching locations. Please try again. {error}
                      </Text>
                    </View>
                  )}

                  {searchTerm.length > 2 &&
                  !isLoading &&
                  predictions.length === 0 ? (
                    <View className="py-2 px-4">
                      <Text className="text-gray-500">No results found</Text>
                    </View>
                  ) : null}
                </>
              }
            />
          </View>
        )}
      </KeyboardAvoidingView>
    </View>
  );
};
