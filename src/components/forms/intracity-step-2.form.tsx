import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';
import { TravelBooking } from '@/types';
import { ChevronDown, Clock } from 'lucide-react-native';
import { formatDate, formatTime } from '@/lib/date.utils';
import { Switch } from '@/components/ui/switch';
import { LocationInput } from '@/components/location/trip-location-inputs';

export default function IntracityStep1Form({
  form,
}: {
  form: UseFormReturn<TravelBooking, any, undefined>;
}) {
  const date = form.watch('date');
  const { fields, append } = useFieldArray({
    control: form.control,
    name: 'locations',
  });
  return (
    <View className="flex-1 flex flex-col">
      <View className="flex flex-row w-full justify-between items-end">
        <TouchableOpacity>
          <View className="border border-primary py-2 px-3 rounded-full bg-[#E1D1DA] first-letter:flex flex-row items-center gap-2">
            <View>
              <Clock width={16} color={'#681947'} />
            </View>
            <Text className="text-primary">
              {formatDate(date)} | {formatTime(date)}
            </Text>
            <View>
              <ChevronDown width={12} color={'#681947'} />
            </View>
          </View>
        </TouchableOpacity>
        <Controller
          name="roundTrip"
          control={form.control}
          render={({ field }) => (
            <View className="flex justify-center items-center">
              <Text className="text-[10px] tracking-widest">Round</Text>
              <Switch value={field.value} onChange={field.onChange} />
            </View>
          )}
        />
      </View>

      <View>
        {fields.map((field, index) => (
          <LocationInput
            key={field.id}
            control={form.control}
            index={index}
            canAppend={index === fields.length - 1}
            onAppend={() =>
              append({
                pickup: field.drop!,
                drop: undefined,
                pickupTime: undefined,
              })
            }
          />
        ))}
      </View>
    </View>
  );
}
