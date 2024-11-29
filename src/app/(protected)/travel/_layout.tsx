import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { ChevronLeft } from 'lucide-react-native';
import { router, Slot, useSegments } from 'expo-router';
import { travelCategories } from '@/constants';
import { cn } from '@/lib/tw-utils';

export default function TravelLayout() {
  const segments = useSegments();
  const relativeRoute = segments[2];
  return (
    <View className="w-full h-full bg-secondary-blue flex flex-col justify-between">
      <View className="flex flex-col justify-start">
        <View className="flex flex-row justify-start items-center px-3 pt-5 gap-2">
          <ChevronLeft width={18} color={'black'} />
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
      <View className="flex-1 bg-white rounded-t-[40px] shadow">
        <Slot />
      </View>
    </View>
  );
}
