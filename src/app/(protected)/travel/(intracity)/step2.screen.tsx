import { Text, View } from 'react-native';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  intracityStep2FormSchema,
  IntracityStep2FormType,
} from '@/lib/zod/intracity-travel.validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { useLocalSearchParams } from 'expo-router';

export default function IntracityStep2Screen() {
  const params = useLocalSearchParams<{ dateTime: string; petId: string }>();
  const form = useForm<IntracityStep2FormType>({
    resolver: zodResolver(intracityStep2FormSchema),
    mode: 'onChange', // This enables validation as the user types/changes values
  });

  function onSubmit() {}

  return (
    <View className="flex-1 p-5 mb-5">
      <Text className="flex-1">{JSON.stringify(params, null, 4)}</Text>
      <MylopawsTextButton
        title={'Next'}
        onPress={form.handleSubmit(onSubmit)}
        isLoading={form.formState.isLoading}
        disabled={!form.formState.isValid}
      />
    </View>
  );
}
