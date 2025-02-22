import { Stack } from 'expo-router';
export default function IntracityTravelLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="step1.screen"
    >
      <Stack.Screen name="step1.screen" />
      <Stack.Screen name="step2.screen" />
    </Stack>
  );
}
