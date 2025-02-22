import { Stack } from 'expo-router';
import { TravelSectionHeader } from '@/components/travel.header';

export default function TravelLayout() {
  return (
    <Stack
      screenOptions={{
        header: () => <TravelSectionHeader />,
      }}
    >
      <Stack.Screen name="(intracity)" />
    </Stack>
  );
}
