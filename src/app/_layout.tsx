import '@/styles/global.css';

import { FontProvider } from '@/providers/font.provider';
import { Slot, SplashScreen } from 'expo-router';
import { AuthProvider } from '@/providers/auth.provider';
import { TanstackProvider } from '@/providers/tanstack.provider';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  return (
    <TanstackProvider>
      <AuthProvider>
        <FontProvider>
          <GestureHandlerRootView>
            <Slot />
          </GestureHandlerRootView>
        </FontProvider>
      </AuthProvider>
    </TanstackProvider>
  );
}
