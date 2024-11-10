import '@/styles/global.css';

import FontProvider from '@/providers/font.provider';
import { SplashScreen, Stack } from 'expo-router';
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  return (
    <FontProvider>
      <Stack>
        <Stack.Screen name="index" />
      </Stack>
    </FontProvider>
  );
}
