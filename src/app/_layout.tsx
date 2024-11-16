import '@/styles/global.css';

import { FontProvider } from '@/providers/font.provider';
import { Slot, SplashScreen, Stack } from 'expo-router';
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  return (
    <FontProvider>
      <Slot />
    </FontProvider>
  );
}
