import { Image, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '@/constants/images';
import MylopawsText from '@/components/ui/mylopaws-text';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  return (
    <SafeAreaView>
      <View className="w-screen h-screen flex justify-between items-center px-14 py-24">
        <View className="flex gap-9 items-center">
          <View className="w-[200px] h-[60px]">
            <Image
              source={images.logoMagnetaFull}
              resizeMethod="resize"
              resizeMode="contain"
              className="w-full h-full"
            />
          </View>
          <View className="w-[300px] h-[250px]">
            <Image
              source={images.welcomeHeroImage}
              resizeMethod="resize"
              resizeMode="contain"
              className="w-full h-full"
            />
          </View>
          <Text className="font-semibold text-5xl tracking-widest">
            Welcome!
          </Text>
          <Text className="font-normal tracking-widest text-center">
            Discover a world of convenience and care with our all-in-one
            solution app for pet management
          </Text>
        </View>
        <View className="flex flex-col items-center w-full">
          <MylopawsTextButton
            title="Get Started"
            className="mb-4"
            onPress={() => router.push('/(auth)/sign-up')}
          />
          <View className="flex flex-row gap-2 items-center">
            <Text className="font-normal tracking-widest text-center w-min">
              Already have an account?
            </Text>
            <MylopawsTextButton
              title="Sign In"
              variant="link"
              onPress={() => {
                router.replace('/(auth)/login');
              }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
