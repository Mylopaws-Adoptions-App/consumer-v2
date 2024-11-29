import { View } from 'react-native';
import React, { useState } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { TravelBooking } from '@/types';
import IntracityStep1Form from '@/components/forms/intracity-step-1.form';
import IntracityStep2Form from '@/components/forms/intracity-step-2.form';

export default function TravelStartPage() {
  const form = useForm<TravelBooking>({
    defaultValues: {
      date: new Date(),
      locations: [
        {
          drop: undefined,
          pickup: undefined,
          pickupTime: undefined,
        },
      ],
    },
  });
  const [currentState, setCurrentState] = useState<number>(1);

  async function onNextPressed() {
    switch (currentState) {
      case 0:
        const result = await form.trigger(['date', 'pet']);
        if (result) {
          setCurrentState(1);
        }
    }
  }
  function renderForms(form: UseFormReturn<TravelBooking, any, undefined>) {
    switch (currentState) {
      case 0:
        return <IntracityStep1Form form={form} />;
      case 1:
        if (form.watch('date')) return <IntracityStep2Form form={form} />;
    }
  }
  return (
    <View className="relative p-6 h-full w-full">
      {renderForms(form)}
      <MylopawsTextButton
        className="absolute bottom-0 mx-6 mb-6"
        title={'Next'}
        onPress={onNextPressed}
      />
    </View>
  );
}
