import { Text, TouchableWithoutFeedback, View } from 'react-native';
import React, { useState } from 'react';
import { ReactNativeModal } from 'react-native-modal';
import { MylopawsTextButton } from '../ui/text-button';
import { GooglePlacesInput } from './google-places-input';
import { PlaceDetails } from '@/types';
import { cn } from '@/lib/tw-utils';

export default function LocationSelector({
  children,
  containerClassName,
  placeholder,
  onLocationSelectConfirm,
  location,
}: {
  children?: React.ReactNode;
  placeholder?: string;
  containerClassName?: string;
  location?: PlaceDetails;
  onLocationSelectConfirm?: (location: PlaceDetails) => void;
}) {
  const [selectedPlaceDetails, setSelectedPlaceDetails] = useState<
    PlaceDetails | undefined
  >(location);
  const [dialogOpen, setDialogOpen] = useState(false);

  const showLocationSelector = () => {
    setDialogOpen(true);
  };

  const confirmLocationSelected = () => {
    if (selectedPlaceDetails) {
      if (onLocationSelectConfirm) {
        onLocationSelectConfirm(selectedPlaceDetails);
      }
      setDialogOpen(false);
    } else {
      alert('No Location Selected');
    }
  };

  return (
    <View className="relative">
      <View className={`flex justify-start items-start ${containerClassName}`}>
        <TouchableWithoutFeedback
          className="w-full"
          onPress={showLocationSelector}
        >
          {children ?? (
            <Text className={cn('w-full px-4 z-0 text-lg py-2 text-[#505050]')}>
              {selectedPlaceDetails?.formatted_address ??
                placeholder ??
                'Select a Place'}
            </Text>
          )}
        </TouchableWithoutFeedback>
      </View>

      <ReactNativeModal isVisible={dialogOpen}>
        <View className="bg-white px-7 py-9 rounded-2xl min-h-[400px] justify-between">
          <GooglePlacesInput
            placeholder={placeholder}
            inputClassName="border rounded-2xl"
            onLocationSelect={setSelectedPlaceDetails}
          />
          <View>
            <Text>MAP VIEW</Text>
          </View>
          <View className="flex flex-col gap-2">
            <MylopawsTextButton
              title={'Select Location'}
              onPress={confirmLocationSelected}
            />
          </View>
        </View>
      </ReactNativeModal>
    </View>
  );
}

const x = '320';
