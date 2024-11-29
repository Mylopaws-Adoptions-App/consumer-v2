import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  intracityTravelBookingSchema,
  IntracityTravelBookingType,
} from '@/lib/zod/intracity-travel.validations';
import { DateTimePetSelectionForm } from '@/components/forms/intracity-travel';

export default function IntracityTravelPage() {
  const [formStep, setFormStep] = useState(0);

  // Initialize the form with useForm hook
  const form = useForm<IntracityTravelBookingType>({
    resolver: zodResolver(intracityTravelBookingSchema),
    mode: 'onChange', // This enables validation as the user types/changes values
  });

  // This function handles the validation and progression of form steps
  async function submitFormSection() {
    // For step 0, we specifically validate dateTime and petId fields
    if (formStep === 0) {
      // Trigger validation only for the fields we care about in this step
      const result = await form.trigger(['dateTime', 'petId']);

      // Get the current values from the form
      const { dateTime, petId } = form.getValues();

      // Check if validation passed and both values exist
      if (result && dateTime && petId) {
        setFormStep((current) => current + 1);
      } else {
        // If either field is missing, show error messages
        if (!dateTime) {
          form.setError('dateTime', {
            message: 'Please select a date and time',
          });
        }
        if (!petId) {
          form.setError('petId', {
            message: 'Please select a pet',
          });
        }
      }
    } else {
      // For other steps, you can add different validation logic
      setFormStep((current) => current + 1);
    }
  }

  function renderFormSection() {
    switch (formStep) {
      case 0:
        return <DateTimePetSelectionForm form={form} />;
      case 1:
        return <Text>Step 2</Text>;
      case 2:
        return <Text>Step 3</Text>;
      default:
        return <Text>Default</Text>;
    }
  }

  // Get the current form state to handle button state
  const { dateTime, petId } = form.watch();
  const isStepValid = formStep === 0 ? Boolean(dateTime && petId) : true;

  return (
    <View className="relative p-6 h-full w-full">
      {renderFormSection()}
      <MylopawsTextButton
        className="absolute bottom-0 mx-6 mb-6"
        title={'Next'}
        onPress={submitFormSection}
        // Optionally disable the button if the current step isn't valid
        disabled={!isStepValid}
      />
    </View>
  );
}
