import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { DatePicker } from '@/components/ui/date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { myPets } from '@/constants';
import { cn } from '@/lib/tw-utils';
import { Check } from 'lucide-react-native';
import {
  intracityStep1FormSchema,
  IntracityStep1FormType,
} from '@/lib/zod/intracity-travel.validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { MylopawsTextButton } from '@/components/ui/text-button';
import { router } from 'expo-router';
import { useIntracityContext } from '@/utils/nav-utils';

export default function IntracityStep1Screen() {
  const { setPetId } = useIntracityContext();
  const form = useForm<IntracityStep1FormType>({
    resolver: zodResolver(intracityStep1FormSchema),
    mode: 'onChange',
  });

  const today = new Date();
  const todayDate = today.toDateString();

  const combineDateAndTime = (date: Date, time: Date): Date => {
    const combinedDate = new Date(date);
    combinedDate.setHours(time.getHours(), time.getMinutes(), 0, 0);
    return combinedDate;
  };

  function onSubmit(data: IntracityStep1FormType) {
    setPetId(data.petId);
    router.push({
      pathname: './step2.screen',
      params: {
        dateTime: data.dateTime.toISOString(),
      },
    });
  }

  return (
    <View className="flex-1 p-5 mb-5">
      <View className="flex-1 flex flex-col">
        <Controller
          name="dateTime"
          control={form.control}
          render={({ field: { value, onChange } }) => {
            const startTime = (() => {
              const date = new Date();
              const dateString = date.toDateString();
              if (dateString === todayDate) {
                date.setHours(date.getHours() + 2, 0, 0, 0);
              } else {
                date.setHours(9, 0, 0, 0);
              }
              return date;
            })();

            const endTime = (() => {
              const date = new Date();
              date.setHours(20, 0, 0, 0);
              return date;
            })();

            return (
              <View className="flex flex-col">
                <Text className="font-normal tracking-widest text-[20px] mb-4">
                  Set Date:
                </Text>
                <DatePicker
                  value={value}
                  onChange={(date: Date) => {
                    if (value) {
                      onChange(combineDateAndTime(date, value));
                    } else {
                      onChange(date);
                    }
                  }}
                  mode="datetime"
                  minDate={today}
                  className="w-full"
                />

                <Text className="font-normal tracking-widest text-[20px] mt-6">
                  Set Time:
                </Text>
                <TimePicker
                  value={value}
                  onChange={(time: Date) => {
                    if (value) {
                      onChange(combineDateAndTime(value, time));
                    } else {
                      onChange(combineDateAndTime(today, time));
                    }
                  }}
                  interval={30}
                  startTime={startTime}
                  endTime={endTime}
                />

                {form.formState.errors.dateTime && (
                  <View className="mt-2 ml-1">
                    <Text className="text-error">
                      {form.formState.errors.dateTime.message}
                    </Text>
                  </View>
                )}
              </View>
            );
          }}
        />
        <Controller
          control={form.control}
          name="petId"
          render={({ field: { value, onChange } }) => (
            <View className="flex flex-col">
              <View className="mb-4">
                <Text className="font-normal tracking-widest text-[20px]">
                  Select Pet:
                </Text>
              </View>

              <FlatList
                horizontal
                data={myPets}
                renderItem={({ item }) => {
                  const isSelected = value === item.id;
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        if (!isSelected) onChange(item.id);
                      }}
                    >
                      <View
                        className={cn(
                          'rounded-full relative flex flex-col w-[80px] h-[80px] justify-center border-2 items-center mr-2 gap-2',
                          isSelected ? 'border-primary' : 'border-0'
                        )}
                      >
                        {isSelected && (
                          <View className="absolute z-10 -top-0.5 -right-0.5 w-[24px] h-[24px] rounded-full bg-primary flex justify-center items-center">
                            <Check width={12} color={'white'} />
                          </View>
                        )}
                        <View className="rounded-full w-full h-full p-2">
                          <Image
                            className="bg-gray-400 w-full h-full rounded-full"
                            src={item.profileImageUrl}
                          />
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />

              {form.formState.errors.petId && (
                <View className="mt-2 ml-1">
                  <Text className="text-error">
                    {form.formState.errors.petId.message}
                  </Text>
                </View>
              )}
            </View>
          )}
        />
      </View>
      <MylopawsTextButton
        title={'Next'}
        onPress={form.handleSubmit(onSubmit)}
        isLoading={form.formState.isLoading}
        disabled={!form.formState.isValid}
      />
    </View>
  );
}
