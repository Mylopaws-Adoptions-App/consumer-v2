import { ScrollView, Text } from 'react-native';
import React from 'react';
import { useIntracityContext } from '@/utils/nav-utils';

export default function IntracityStep3Screen() {
  const { formData } = useIntracityContext();
  return (
    <ScrollView>
      <Text>{JSON.stringify(formData, null, 4)}</Text>
    </ScrollView>
  );
}
