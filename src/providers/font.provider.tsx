import React, { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { fontFiles } from '@/utils/fonts';

const FontProvider = ({ children }: { children: React.ReactNode }) => {
  const [fontsLoaded] = useFonts(fontFiles);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return children;
};

export default FontProvider;
