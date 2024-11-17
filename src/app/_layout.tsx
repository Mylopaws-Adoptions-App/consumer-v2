import '@/styles/global.css';

import { FontProvider } from '@/providers/font.provider';
import { Slot, SplashScreen, Stack } from 'expo-router';
import { AuthProvider } from '@/providers/auth.provider';
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  return (
    <AuthProvider>
      <FontProvider>
        <Slot />
      </FontProvider>
    </AuthProvider>
  );
}
