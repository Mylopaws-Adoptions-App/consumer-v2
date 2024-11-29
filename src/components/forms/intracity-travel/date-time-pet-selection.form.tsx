import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import { IntracityTravelBookingType } from '@/lib/zod/intracity-travel.validations';
import { DatePicker } from '@/components/ui/date-picker';
import { TimePicker } from '@/components/ui/time-picker';
import { myPets } from '@/constants';
import { cn } from '@/lib/tw-utils';
import { Check } from 'lucide-react-native';

export function DateTimePetSelectionForm({
  form,
}: {
  form: UseFormReturn<IntracityTravelBookingType>;
}) {
  // Create a single constant for today's date that we'll use throughout
  const today = new Date();

  // This function combines the date and time selections into a single Date object
  const combineDateAndTime = (date: Date, time: Date): Date => {
    const combinedDate = new Date(date);
    combinedDate.setHours(time.getHours(), time.getMinutes(), 0, 0);
    return combinedDate;
  };

  return (
    <View className="flex-1 flex flex-col">
      <Controller
        name="dateTime"
        control={form.control}
        render={({ field: { value, onChange } }) => {
          // Create the start and end times for today
          const startTime = (() => {
            const date = new Date();
            date.setHours(9, 0, 0, 0); // 9 AM
            return date;
          })();

          const endTime = (() => {
            const date = new Date();
            date.setHours(17, 0, 0, 0); // 5 PM
            return date;
          })();

          return (
            <View className="mt-4 flex flex-col">
              <Text className="font-normal tracking-widest text-[20px] mb-4">
                Set Date:
              </Text>
              <DatePicker
                value={value}
                onChange={(date: Date) => {
                  // When date changes, preserve the time if it exists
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

              <Text className="font-normal tracking-widest text-[20px] mb-4 mt-6">
                Set Time:
              </Text>
              <TimePicker
                value={value}
                onChange={(time: Date) => {
                  // When time changes, preserve the date if it exists
                  if (value) {
                    onChange(combineDateAndTime(value, time));
                  } else {
                    // If no date was selected yet, use today's date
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
  );
}
