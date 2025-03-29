import { View } from 'react-native';
import React, { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import {
  intracityStep2FormSchema,
  IntracityStep2FormType,
} from '@/lib/zod/intracity-travel.validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { router, useLocalSearchParams } from 'expo-router';
import { StopSelector } from '@/components/stop-selector';
import { useIntracityContext } from '@/utils/nav-utils';

export default function IntracityStep2Screen() {
  const params = useLocalSearchParams<{ dateTime: string; petId: string }>();
  const { setFormData } = useIntracityContext();
  const form = useForm<IntracityStep2FormType>({
    resolver: zodResolver(intracityStep2FormSchema),
    mode: 'onChange',
    defaultValues: {
      dateTime: new Date(params.dateTime),
      petId: params.petId,
      stops: [
        {
          place: null,
          pickupTime: new Date(params.dateTime),
        },
        {
          place: null,
          pickupTime: new Date(
            new Date(params.dateTime).getTime() + 3600 * 1000
          ),
        },
      ],
    },
  });
  useEffect(() => {
    console.log('Form errors:', JSON.stringify(form.formState.errors, null, 4));
  }, [form.formState.errors]);

  async function onSubmit() {
    const isValid = await form.trigger();
    const errors = form.formState.errors;
    if (!isValid) {
      console.log('Invalid form');
      console.log(errors, 'ERROR');
      return;
    }
    const data = form.getValues();
    setFormData(data);
    console.log('data', JSON.stringify(data, null, 4));
    router.push({
      pathname: './step3.screen',
    });
  }

  const fieldArray = useFieldArray({
    control: form.control,
    name: 'stops',
  });

  return (
    <View className="flex-1 p-5 mb-5">
      <View className="flex-1">
        {fieldArray.fields.map((field, index) => (
          <StopSelector
            key={field.id}
            index={index}
            form={form}
            field={field}
            isLast={index === fieldArray.fields.length - 1}
            insertStop={() => {
              if (fieldArray.fields[index].place === null) {
                return;
              }
              const currentTime = fieldArray.fields[index].pickupTime;
              const newTime = new Date(currentTime).setHours(
                currentTime.getHours() + 2
              );
              fieldArray.insert(index + 1, {
                pickupTime: new Date(newTime),
                place: null,
              });
            }}
            removeStop={() => {
              fieldArray.remove(index);
            }}
          />
        ))}
      </View>
      <MylopawsTextButton
        title={'Next'}
        onPress={onSubmit}
        isLoading={form.formState.isLoading}
      />
    </View>
  );
}
