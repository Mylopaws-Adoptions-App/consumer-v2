import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import { myPets } from '@/constants';
import { days } from '@/constants/labels';
import { cn } from '@/lib/tw-utils';
import { Check } from 'lucide-react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { MylopawsTextButton } from '../ui/text-button';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { TravelBooking } from '@/types';
import { formatTime } from '@/lib/date.utils';

export default function IntracityStep1Form({
  form,
}: {
  form: UseFormReturn<TravelBooking, any, undefined>;
}) {
  const today = new Date();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  return (
    <View className="flex-1 flex flex-col">
      <Controller
        name="date"
        control={form.control}
        render={({ field }) => (
          <View className="mt-4 flex flex-col">
            <View className="mb-4">
              <Text className="font-normal tracking-widest text-[20px]">
                Date:
              </Text>
            </View>

            <FlatList
              horizontal
              data={Array(4)}
              renderItem={({ index }) => {
                const date = new Date(today);
                date.setDate(date.getDate() + index);
                const isSelected = field.value?.getDate() === date.getDate();
                return (
                  <TouchableOpacity
                    onPress={() => {
                      if (!isSelected) {
                        const selectedDateTime = date;
                        if (field.value)
                          selectedDateTime.setDate(field.value.getTime());
                        field.onChange(selectedDateTime);
                      }
                    }}
                  >
                    <View
                      className={cn(
                        'flex flex-col w-[70px] h-[80px] justify-center items-center border rounded-2xl mr-2 gap-2',
                        isSelected
                          ? 'border-primary bg-[#E1D1DA]'
                          : 'border-[#E7E7E7]'
                      )}
                    >
                      <Text
                        className={cn(
                          'text-[12px]',
                          isSelected
                            ? 'text-primary font-bold'
                            : 'text-[#505050]'
                        )}
                      >
                        {days[date.getDay()].slice(0, 3).toLocaleUpperCase()}
                      </Text>
                      <Text
                        className={cn(
                          'text-[18px]',
                          isSelected
                            ? 'text-primary font-extrabold'
                            : 'text-[#505050]'
                        )}
                      >
                        {date.getDate()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
            {field.value && (
              <>
                <View className="flex flex-row w-screen items-center gap-4 pt-5">
                  <Text className="font-normal tracking-widest text-[20px]">
                    Time:
                  </Text>

                  <MylopawsTextButton
                    variant="permalink"
                    className="w-[180px] justify-start"
                    textClasses="text-[20px]"
                    title={
                      field.value.getTime() === today.getTime()
                        ? 'Select Time'
                        : formatTime(field.value)
                    }
                    onPress={showDatePicker}
                  />
                </View>
                <DateTimePickerModal
                  timePickerModeAndroid="clock"
                  isVisible={isDatePickerVisible}
                  mode="time"
                  date={field.value}
                  minimumDate={today}
                  onConfirm={(date: Date) => {
                    const selectedDateTime = field.value;
                    selectedDateTime.setTime(date.getTime());
                    field.onChange(selectedDateTime);
                  }}
                  onCancel={hideDatePicker}
                />
              </>
            )}

            {form.formState.errors.date && (
              <View className="mt-2 ml-1">
                <Text className="text-error">
                  {form.formState.errors.date.message}
                </Text>
              </View>
            )}
          </View>
        )}
      />
      <Controller
        control={form.control}
        name="pet"
        render={({ field: { value, onChange } }) => (
          <View className="my-10 flex flex-col">
            <View className="mb-4">
              <Text className="font-normal tracking-widest text-[20px]">
                Pet:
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

            {form.formState.errors.pet && (
              <View className="mt-2 ml-1">
                <Text className="text-error">
                  {form.formState.errors.pet.message}
                </Text>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}
