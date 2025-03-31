import { Stack } from 'expo-router';
import { IntracityProvider } from '@/utils/nav-utils';

export default function IntracityTravelLayout() {
  return (
    <IntracityProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="step1.screen"
      >
        <Stack.Screen name="step1.screen" />
        <Stack.Screen name="step2.screen" />
        <Stack.Screen name="step3.screen" />
        <Stack.Screen
          name="step4.screen"
          options={{
            presentation: 'modal',
          }}
        />
        <Stack.Screen name="step5.screen" />
      </Stack>
    </IntracityProvider>
  );
}
