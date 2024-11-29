import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  intracityTravelBookingSchema,
  IntracityTravelBookingType,
} from '@/lib/zod/intracity-travel.validations';

export default function IntracityTravelPage() {
  const [formStep, setFormStep] = useState(0);
  const form = useForm<IntracityTravelBookingType>({
    resolver: zodResolver(intracityTravelBookingSchema),
  });

  function submitFormSection() {
    setFormStep((current) => current + 1);
  }

  function renderFormSection() {
    switch (formStep) {
      case 0:
        return <Text>Step 1</Text>;
      case 1:
        return <Text>Step 2</Text>;
      case 2:
        return <Text>Step 3</Text>;
      default:
        return <Text>Default</Text>;
    }
  }
  return (
    <View className="relative p-6 h-full w-full">
      {renderFormSection()}
      <MylopawsTextButton
        className="absolute bottom-0 mx-6 mb-6"
        title={'Next'}
        onPress={submitFormSection}
      />
    </View>
  );
}
