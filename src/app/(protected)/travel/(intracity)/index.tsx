import { View } from 'react-native';
import React from 'react';
import { MylopawsTextButton } from '@/components/ui/text-button';

export default function TravelStartPage() {
  return (
    <View className="relative p-6 h-full w-full">
      <MylopawsTextButton
        className="absolute bottom-0 mx-6 mb-6"
        title={'Next'}
      />
    </View>
  );
}
