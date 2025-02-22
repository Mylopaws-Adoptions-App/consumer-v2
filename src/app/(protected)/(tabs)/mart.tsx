import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import { martTabCtas } from '@/constants';
import { cn } from '@/lib/tw-utils';
import { RelativePathString, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function mart() {
  return (
    <SafeAreaView>
      <View className="mx-3">
        <FlatList
          data={Object.values(martTabCtas)}
          ListHeaderComponent={
            <View className="flex justify-end mx-3 my-3">
              <Text className="text-[35px] font-semibold">Mart</Text>
            </View>
          }
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  if ('href' in item) {
                    router.push(item.href as RelativePathString);
                  }
                }}
              >
                <View
                  className={cn(
                    'flex flex-row h-[120px] rounded-lg px-2 my-2 overflow-hidden',
                    item.backgroundStyles
                  )}
                >
                  <View className="h-[120px] w-[150px]">
                    <Image
                      source={item.avatarImage}
                      resizeMethod="resize"
                      resizeMode="contain"
                      className="w-full h-[105%]"
                    />
                  </View>
                  <View className="flex flex-1 justify-start mt-4 w-full px-2">
                    <Text
                      className={cn(
                        'text-2xl font-semibold tracking-wider',
                        item.textStyle
                      )}
                    >
                      {item.title}
                    </Text>
                    <Text
                      className={cn(
                        'text-base text-wrap w-full line-clamp-2 tracking-widest',
                        item.textStyle
                      )}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}
