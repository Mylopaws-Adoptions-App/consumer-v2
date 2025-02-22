import { Text, TouchableOpacity, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { travelCategories } from '@/constants';
import { router, useSegments } from 'expo-router';
import { cn } from '@/lib/tw-utils';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const TravelSectionHeader = () => {
  const { top } = useSafeAreaInsets();
  const segments = useSegments();
  const relativeRoute = segments[2];
  return (
    <View
      className="bg-secondary-blue flex flex-col justify-start"
      style={{ paddingTop: top }}
    >
      <View className="flex flex-row justify-start items-center px-3 gap-2">
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft width={18} color={'black'} />
        </TouchableOpacity>
        <Text className="text-2xl font-semibold tracking-wider">Travel</Text>
      </View>
      <View className="flex flex-row justify-start items-center px-3 py-5 gap-2">
        {Object.values(travelCategories).map((category) => (
          <TouchableOpacity
            key={category.value}
            onPress={() => router.replace(category.route)}
          >
            <View
              className={cn(
                'px-[15px] py-[10px] rounded-full',
                relativeRoute?.includes(category.value)
                  ? 'bg-black'
                  : 'border border-black'
              )}
            >
              <Text
                className={cn(
                  ' tracking-wider',
                  relativeRoute?.includes(category.value)
                    ? 'text-white font-light'
                    : 'text-black font-normal'
                )}
              >
                {category.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
