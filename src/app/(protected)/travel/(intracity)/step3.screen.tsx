import { View } from 'react-native';
import React from 'react';
import { RideType, useIntracityContext } from '@/utils/nav-utils';
import CarSelectionMap from '@/components/forms/car-selection';
import RideSelectionForm from '@/components/ride-selection.form';
import { router } from 'expo-router';

export default function IntracityStep3Screen() {
  const { stops, setRideType } = useIntracityContext();

  const handleSelectOption = (option: RideType) => {
    setRideType(option);
    router.navigate('/(protected)/travel/(intracity)/step4.screen');
  };

  return (
    <View className="flex-1">
      <CarSelectionMap routeData={stops ?? []} />
      <RideSelectionForm
        options={[
          {
            optionValue: 'HATCHBACK',
            actualPrice: 500,
            discountedPrice: 450,
            discount: 10,
          },
          {
            optionValue: 'SUV',
            actualPrice: 600,
            discountedPrice: 540,
            discount: 10,
          },
          {
            optionValue: 'VAN',
            actualPrice: 800,
            discountedPrice: 640,
            discount: 20,
          },
        ]}
        selectOption={handleSelectOption}
      />
    </View>
  );
}
